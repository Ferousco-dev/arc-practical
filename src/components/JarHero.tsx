import { Amount, usdcDecimalsFor } from '@/onchain-money'
import { CHAIN_ID } from '@/lib/jar'
import type { useJar } from '@/hooks/useJar'

type JarData = ReturnType<typeof useJar>

const fmt = (raw: bigint | undefined) =>
  raw === undefined ? '...' : Amount.fromRaw(raw, usdcDecimalsFor(CHAIN_ID)).toFixed(2)

export function JarHero({ data }: { data: JarData }) {
  const { address, totalSaved, saverCount, myBalance, amApproved, isAdmin } = data

  const status = !address
    ? { label: 'Connect to see your access', tone: 'var(--subtle)' }
    : amApproved.data === undefined
      ? { label: 'Checking access...', tone: 'var(--subtle)' }
      : amApproved.data
        ? { label: 'Approved to deposit', tone: 'var(--success)' }
        : { label: 'Not on the approved list', tone: 'var(--danger)' }

  return (
    <section className="glass-card rounded-3xl p-5">
      <span className="text-xs font-semibold uppercase" style={{ color: 'var(--muted)', letterSpacing: '0.08em' }}>
        Total in the jar
      </span>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="display text-5xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
          {fmt(totalSaved.data)}
        </span>
        <span className="text-lg font-medium" style={{ color: 'var(--subtle)' }}>
          USDC
        </span>
      </div>
      <p className="mt-1.5 text-xs" style={{ color: 'var(--muted)' }}>
        {saverCount.data === undefined ? 'Loading savers...' : `${saverCount.data.toString()} approved so far`} · Arc Testnet
      </p>

      <div className="glass-inner mt-4 flex items-center justify-between rounded-2xl px-4 py-3">
        <div>
          <div className="text-xs" style={{ color: 'var(--subtle)' }}>
            Your savings
          </div>
          <div className="display text-xl font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
            {address ? fmt(myBalance.data) : '0.00'} <span className="text-xs font-medium">USDC</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs font-semibold" style={{ color: status.tone }}>
            {status.label}
          </div>
          {isAdmin && (
            <div className="mt-0.5 text-xs font-semibold" style={{ color: 'var(--accent-hover)' }}>
              You are the admin
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
