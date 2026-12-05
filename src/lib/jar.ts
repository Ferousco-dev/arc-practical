import { useCallback, useEffect, useState } from 'react'
import { isAddress, type Address } from 'viem'
import { arcTestnet } from 'viem/chains'
import { getUsdc } from '@/onchain-facts'
import { savingJarAbi } from '@/contracts/savingJar'

export const CHAIN_ID = arcTestnet.id
export const jarAbi = savingJarAbi

const usdcFact = getUsdc(CHAIN_ID)
if (!usdcFact) throw new Error('USDC is not registered for Arc Testnet')
export const USDC_ADDRESS = usdcFact.address as Address

const STORAGE_KEY = 'saving-jar:address'
const ENV_JAR = import.meta.env.VITE_JAR_ADDRESS as string | undefined

function readInitial(): Address | undefined {
  const fromUrl = new URLSearchParams(window.location.search).get('jar')
  if (fromUrl && isAddress(fromUrl)) return fromUrl
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored && isAddress(stored)) return stored
  if (ENV_JAR && isAddress(ENV_JAR)) return ENV_JAR
  return undefined
}

/** The jar being viewed: ?jar=0x... in the URL, else the last one this browser opened or created. */
export function useJarAddress() {
  const [jar, setJarState] = useState<Address | undefined>(readInitial)

  const setJar = useCallback((next: Address | undefined) => {
    setJarState(next)
    const url = new URL(window.location.href)
    if (next) {
      window.localStorage.setItem(STORAGE_KEY, next)
      url.searchParams.set('jar', next)
    } else {
      window.localStorage.removeItem(STORAGE_KEY)
      url.searchParams.delete('jar')
    }
    window.history.replaceState(null, '', url)
  }, [])

  useEffect(() => {
    if (jar && !new URLSearchParams(window.location.search).get('jar')) {
      const url = new URL(window.location.href)
      url.searchParams.set('jar', jar)
      window.history.replaceState(null, '', url)
    }
  }, [jar])

  return { jar, setJar }
}

export function shortAddress(addr: string) {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`
}

export function parseTxError(error: unknown): string | undefined {
  const err = error as { code?: number; message?: string; shortMessage?: string } | undefined
  const message = (err?.shortMessage ?? err?.message ?? '').toLowerCase()
  if (!message) return undefined
  if (err?.code === 4001 || message.includes('user rejected') || message.includes('user denied')) return undefined
  if (message.includes('savernotapproved')) return 'This wallet is not on the approved list.'
  if (message.includes('insufficient funds') || message.includes('exceeds balance')) return 'Not enough USDC in your wallet.'
  if (message.includes('notadmin')) return 'Only the jar admin can do that.'
  if (message.includes('insufficientbalance')) return 'That is more than your saved balance.'
  if (message.includes('network') || message.includes('timeout')) return 'Network issue. Check your connection and retry.'
  return 'Transaction failed. Please try again.'
}
