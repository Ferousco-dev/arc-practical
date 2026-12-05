import { useState } from 'react'
import { useAccount, useDeployContract } from 'wagmi'
import { ConnectKitButton } from 'connectkit'
import { isAddress, type Address } from 'viem'
import { LinkSquare02Icon, Loading03Icon, SecurityCheckIcon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'
import { savingJarBytecode } from '@/contracts/savingJar'
import { CHAIN_ID, USDC_ADDRESS, jarAbi } from '@/lib/jar'
import { useTx } from '@/hooks/useTx'
import { buildTxExplorerUrl } from '@/onchain-facts'

export function CreateJar({ onReady }: { onReady: (jar: Address) => void }) {
  const { address, isConnected } = useAccount()
  const { deployContractAsync } = useDeployContract()
  const { run, phase, hash, error, busy } = useTx()
  const [existing, setExisting] = useState('')

  const create = async () => {
    if (!address) return
    const receipt = await run(() =>
      deployContractAsync({
        abi: jarAbi,
        bytecode: savingJarBytecode,
        args: [USDC_ADDRESS, address],
        chainId: CHAIN_ID,
      }),
    )
    if (receipt?.contractAddress) onReady(receipt.contractAddress)
  }

  const existingValid = isAddress(existing.trim())

  return (
    <div className="space-y-3">
      <section className="glass-card rounded-3xl p-5">
        <div className="mb-4 flex size-10 items-center justify-center rounded-2xl" style={{ background: 'rgba(26,128,71,0.12)' }}>
          <Icon icon={SecurityCheckIcon} size={20} color="var(--success)" />
        </div>
        <h1 className="display text-balance text-2xl font-bold" style={{ color: 'var(--ink)' }}>
          A USDC jar for an approved list
        </h1>
        <p className="mt-2 text-pretty text-sm" style={{ color: 'var(--muted)' }}>
          Create a jar from your wallet and you become its admin. Only addresses you approve can deposit, every saver's
          balance is public, and savers can always withdraw their own funds.
        </p>

        <div className="mt-5">
          {isConnected ? (
            <button
              onClick={() => void create()}
              disabled={busy}
              className="min-h-12 w-full rounded-2xl py-3.5 text-sm font-semibold text-white transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: 'var(--accent)' }}
            >
              {phase === 'wallet' ? (
                <span className="flex items-center justify-center gap-2">
                  <Icon icon={Loading03Icon} className="animate-spin" /> Confirm in wallet...
                </span>
              ) : phase === 'confirming' ? (
                <span className="flex items-center justify-center gap-2">
                  <Icon icon={Loading03Icon} className="animate-spin" /> Creating jar...
                </span>
              ) : (
                'Create my jar'
              )}
            </button>
          ) : (
            <ConnectKitButton.Custom>
              {({ show }) => (
                <button
                  onClick={show}
                  className="min-h-12 w-full rounded-2xl py-3.5 text-sm font-semibold text-white"
                  style={{ background: 'var(--accent)' }}
                >
                  Connect wallet to create
                </button>
              )}
            </ConnectKitButton.Custom>
          )}
          {error && (
            <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
              {error}
            </p>
          )}
          {hash && (
            <a
              href={buildTxExplorerUrl(CHAIN_ID, hash)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
              style={{ color: 'var(--accent-hover)' }}
            >
              View transaction <Icon icon={LinkSquare02Icon} size={12} />
            </a>
          )}
          <div className="mt-3 space-y-0.5 text-xs" style={{ color: 'var(--subtle)' }}>
            <p className="one-line">Needs a little Arc Testnet USDC for gas.</p>
            <p className="one-line">Use Get test USDC in the sidebar.</p>
          </div>
        </div>
      </section>

      <section className="glass-card rounded-3xl p-5">
        <label htmlFor="existing-jar" className="one-line text-xs font-semibold" style={{ color: 'var(--muted)' }}>
          Already have a jar? Paste its address
        </label>
        <div className="mt-2 flex gap-2">
          <div className="field glass-inner min-w-0 flex-1 rounded-2xl px-3">
            <input
              id="existing-jar"
              value={existing}
              onChange={(e) => setExisting(e.target.value)}
              placeholder="0x..."
              spellCheck={false}
              className="mono min-h-11 w-full bg-transparent text-xs outline-none"
              style={{ color: 'var(--ink)' }}
            />
          </div>
          <button
            disabled={!existingValid}
            onClick={() => onReady(existing.trim() as Address)}
            className="min-h-11 rounded-2xl px-4 text-xs font-semibold disabled:opacity-40"
            style={{ background: 'rgba(255,255,255,0.58)', border: '1px solid var(--border)', color: 'var(--ink)' }}
          >
            Open
          </button>
        </div>
      </section>
    </div>
  )
}
