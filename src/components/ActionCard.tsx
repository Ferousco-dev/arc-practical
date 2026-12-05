import { useMemo, useState } from 'react'
import { useWriteContract } from 'wagmi'
import { ConnectKitButton } from 'connectkit'
import { erc20Abi, type Address } from 'viem'
import { LinkSquare02Icon, Loading03Icon, LockIcon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'
import { toast } from 'sonner'
import { Amount, AmountError, usdcDecimalsFor } from '@/onchain-money'
import { buildTxExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID, USDC_ADDRESS, jarAbi } from '@/lib/jar'
import { useTx } from '@/hooks/useTx'
import type { useJar } from '@/hooks/useJar'

type JarData = ReturnType<typeof useJar>
type Mode = 'deposit' | 'withdraw'

export function ActionCard({ jar, data }: { jar: Address; data: JarData }) {
  const { address, amApproved, myBalance, walletUsdc, allowance } = data
  const { writeContractAsync } = useWriteContract()
  const { run, phase, hash, error, busy } = useTx()
  const [mode, setMode] = useState<Mode>('deposit')
  const [text, setText] = useState('')
  const [stage, setStage] = useState<'approve' | 'deposit'>()

  const decimals = usdcDecimalsFor(CHAIN_ID)
  const parsed = useMemo(() => {
    if (!text) return undefined
    try {
      return Amount.parse(text, decimals)
    } catch (e) {
      if (e instanceof AmountError) return undefined
      throw e
    }
  }, [text, decimals])

  const available = mode === 'deposit' ? walletUsdc.data : myBalance.data
  const availableText = available === undefined ? undefined : Amount.fromRaw(available, decimals).toString()
  const positive = !!parsed && parsed.isPositive()
  const overLimit = positive && available !== undefined && parsed.raw > available
  const blockedDeposit = mode === 'deposit' && amApproved.data === false
  const ready = positive && !overLimit && !blockedDeposit && !busy

  const submit = async () => {
    if (!parsed || !ready) return
    const value = parsed.raw
    if (mode === 'deposit') {
      if ((allowance.data ?? 0n) < value) {
        setStage('approve')
        const approval = await run(() =>
          writeContractAsync({ address: USDC_ADDRESS, abi: erc20Abi, functionName: 'approve', args: [jar, value], chainId: CHAIN_ID }),
        )
        if (!approval) {
          setStage(undefined)
          return
        }
      }
      setStage('deposit')
      const receipt = await run(() =>
        writeContractAsync({ address: jar, abi: jarAbi, functionName: 'deposit', args: [value], chainId: CHAIN_ID }),
      )
      setStage(undefined)
      if (receipt) {
        toast.success(`Deposited ${parsed.toString()} USDC`)
        setText('')
      }
    } else {
      const receipt = await run(() =>
        writeContractAsync({ address: jar, abi: jarAbi, functionName: 'withdraw', args: [value], chainId: CHAIN_ID }),
      )
      if (receipt) {
        toast.success(`Withdrew ${parsed.toString()} USDC`)
        setText('')
      }
    }
  }

  const label =
    phase === 'wallet'
      ? stage === 'approve'
        ? 'Approve USDC in wallet...'
        : 'Confirm in wallet...'
      : phase === 'confirming'
        ? stage === 'approve'
          ? 'Confirming approval...'
          : 'Confirming...'
        : mode === 'deposit'
          ? 'Deposit USDC'
          : 'Withdraw USDC'

  return (
    <section className="glass-card rounded-3xl p-5">
      <div className="glass-inner mb-4 grid grid-cols-2 rounded-2xl p-1" role="tablist">
        {(['deposit', 'withdraw'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m)
              setText('')
            }}
            className="min-h-10 rounded-xl text-sm font-semibold capitalize transition-colors"
            style={mode === m ? { background: 'var(--accent)', color: 'white' } : { color: 'var(--muted)' }}
          >
            {m}
          </button>
        ))}
      </div>

      {blockedDeposit && (
        <div className="mb-3 flex items-start gap-2 rounded-2xl p-3 text-xs" style={{ background: 'rgba(186,43,76,0.08)', color: 'var(--danger)' }}>
          <Icon icon={LockIcon} size={14} className="mt-0.5 shrink-0" />
          <div className="space-y-0.5">
            <p className="one-line">This wallet is not on the approved list.</p>
            <p className="one-line">Ask the jar admin to add it.</p>
          </div>
        </div>
      )}

      <div className="field glass-inner rounded-2xl p-4">
        <input
          inputMode="decimal"
          aria-label={`${mode} amount in USDC`}
          value={text}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9.]/g, '')
            if (v === '' || /^\d*\.?\d{0,6}$/.test(v)) setText(v)
          }}
          placeholder="0.00"
          className="display w-full bg-transparent text-4xl font-bold tabular-nums outline-none placeholder:text-slate-300"
          style={{ color: 'var(--ink)' }}
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs" style={{ color: 'var(--subtle)' }}>
            USDC
          </span>
          <button
            disabled={!availableText || available === 0n}
            onClick={() => availableText && setText(availableText)}
            className="min-h-9 text-xs font-semibold disabled:opacity-40"
            style={{ color: 'var(--accent-hover)' }}
          >
            {availableText
              ? `${mode === 'deposit' ? 'Wallet' : 'Saved'}: ${Amount.fromRaw(available!, decimals).toFixed(2)} · Max`
              : address
                ? 'Loading balance...'
                : 'Connect to see balance'}
          </button>
        </div>
      </div>

      {overLimit && (
        <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
          {mode === 'deposit' ? 'Not enough USDC in your wallet.' : 'That is more than your saved balance.'}
        </p>
      )}

      <div className="mt-4">
        {address ? (
          <button
            onClick={() => void submit()}
            disabled={!ready}
            className="min-h-12 w-full rounded-2xl py-3.5 text-sm font-semibold text-white transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            style={{ background: 'var(--accent)' }}
          >
            {busy ? (
              <span className="flex items-center justify-center gap-2">
                <Icon icon={Loading03Icon} className="animate-spin" /> {label}
              </span>
            ) : (
              label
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
                Connect wallet
              </button>
            )}
          </ConnectKitButton.Custom>
        )}
        {mode === 'deposit' && address && !blockedDeposit && (
          <div className="mt-2 space-y-0.5 text-xs" style={{ color: 'var(--subtle)' }}>
            <p className="one-line">The first deposit asks for two confirmations.</p>
            <p className="one-line">Allow USDC, then deposit.</p>
          </div>
        )}
        {error && (
          <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
            {error}
          </p>
        )}
        {hash && !busy && !error && (
          <a
            href={buildTxExplorerUrl(CHAIN_ID, hash)}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
            style={{ color: 'var(--accent-hover)' }}
          >
            View last transaction <Icon icon={LinkSquare02Icon} size={12} />
          </a>
        )}
      </div>
    </section>
  )
}
