import { useCallback, useState } from 'react'
import { useAccount, usePublicClient, useSwitchChain } from 'wagmi'
import { useQueryClient } from '@tanstack/react-query'
import type { Hash, TransactionReceipt } from 'viem'
import { CHAIN_ID, parseTxError } from '@/lib/jar'

export type TxPhase = 'idle' | 'wallet' | 'confirming'

/** Runs one wallet write, waits for its receipt, then refreshes every onchain read. */
export function useTx() {
  const { chainId } = useAccount()
  const { switchChainAsync } = useSwitchChain()
  const publicClient = usePublicClient({ chainId: CHAIN_ID })
  const queryClient = useQueryClient()
  const [phase, setPhase] = useState<TxPhase>('idle')
  const [hash, setHash] = useState<Hash>()
  const [error, setError] = useState<string>()

  const run = useCallback(
    async (send: () => Promise<Hash>): Promise<TransactionReceipt | undefined> => {
      setError(undefined)
      setHash(undefined)
      try {
        if (chainId !== CHAIN_ID) await switchChainAsync({ chainId: CHAIN_ID })
        setPhase('wallet')
        const txHash = await send()
        setHash(txHash)
        setPhase('confirming')
        const receipt = await publicClient?.waitForTransactionReceipt({ hash: txHash })
        if (receipt && receipt.status !== 'success') {
          setError('Transaction failed onchain. Please try again.')
          return undefined
        }
        await queryClient.invalidateQueries()
        return receipt
      } catch (e) {
        setError(parseTxError(e))
        return undefined
      } finally {
        setPhase('idle')
      }
    },
    [chainId, switchChainAsync, publicClient, queryClient],
  )

  return { run, phase, hash, error, busy: phase !== 'idle' }
}
