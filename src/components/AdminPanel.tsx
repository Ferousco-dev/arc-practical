import { useMemo, useState } from 'react'
import { useWriteContract } from 'wagmi'
import { isAddress, getAddress, type Address } from 'viem'
import { Loading03Icon, UserAdd01Icon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'
import { toast } from 'sonner'
import { CHAIN_ID, jarAbi } from '@/lib/jar'
import { useTx } from '@/hooks/useTx'

const MAX_BATCH = 50

export function AdminPanel({ jar }: { jar: Address }) {
  const { writeContractAsync } = useWriteContract()
  const { run, phase, error, busy } = useTx()
  const [text, setText] = useState('')

  const { valid, invalid } = useMemo(() => {
    const tokens = text.split(/[\s,;]+/).filter(Boolean)
    const good = new Set<Address>()
    const bad: string[] = []
    for (const t of tokens) {
      if (isAddress(t)) good.add(getAddress(t))
      else bad.push(t)
    }
    return { valid: [...good], invalid: bad }
  }, [text])

  const tooMany = valid.length > MAX_BATCH
  const ready = valid.length > 0 && invalid.length === 0 && !tooMany && !busy

  const add = async () => {
    const receipt = await run(() =>
      valid.length === 1
        ? writeContractAsync({ address: jar, abi: jarAbi, functionName: 'approve', args: [valid[0]], chainId: CHAIN_ID })
        : writeContractAsync({ address: jar, abi: jarAbi, functionName: 'approveMany', args: [valid], chainId: CHAIN_ID }),
    )
    if (receipt) {
      toast.success(valid.length === 1 ? 'Address approved' : `${valid.length} addresses approved`)
      setText('')
    }
  }

  return (
    <section className="glass-card rounded-3xl p-5">
      <div className="mb-1 flex items-center gap-2">
        <Icon icon={UserAdd01Icon} size={16} color="var(--accent-hover)" />
        <h2 className="display text-base font-bold" style={{ color: 'var(--ink)' }}>
          Approve savers
        </h2>
      </div>
      <p className="mb-3 text-xs" style={{ color: 'var(--muted)' }}>
        Only addresses on this list can deposit. Paste one or several addresses (up to {MAX_BATCH}), separated by spaces,
        commas or new lines.
      </p>
      <div className="field glass-inner rounded-2xl p-3">
        <textarea
          aria-label="Addresses to approve"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="0x..."
          spellCheck={false}
          className="mono w-full resize-none bg-transparent text-xs outline-none"
          style={{ color: 'var(--ink)' }}
        />
      </div>
      {invalid.length > 0 && (
        <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
          Not a valid address: {invalid[0].slice(0, 14)}
          {invalid[0].length > 14 ? '...' : ''}
        </p>
      )}
      {tooMany && (
        <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
          Add at most {MAX_BATCH} addresses at a time.
        </p>
      )}
      <button
        onClick={() => void add()}
        disabled={!ready}
        className="mt-3 min-h-12 w-full rounded-2xl py-3.5 text-sm font-semibold text-white transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
        style={{ background: 'var(--accent)' }}
      >
        {phase === 'wallet' ? (
          <span className="flex items-center justify-center gap-2">
            <Icon icon={Loading03Icon} className="animate-spin" /> Confirm in wallet...
          </span>
        ) : phase === 'confirming' ? (
          <span className="flex items-center justify-center gap-2">
            <Icon icon={Loading03Icon} className="animate-spin" /> Confirming...
          </span>
        ) : valid.length > 1 ? (
          `Approve ${valid.length} addresses`
        ) : (
          'Approve address'
        )}
      </button>
      {error && (
        <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
          {error}
        </p>
      )}
    </section>
  )
}
