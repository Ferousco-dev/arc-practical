import { useState } from 'react'
import { Loading03Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'
import type { Address } from 'viem'
import { Amount, usdcDecimalsFor } from '@/onchain-money'
import { CHAIN_ID, jarAbi, shortAddress } from '@/lib/jar'
import { PAGE_SIZE, type useJar } from '@/hooks/useJar'
import { useTx } from '@/hooks/useTx'
import { useWriteContract } from 'wagmi'

type JarData = ReturnType<typeof useJar>

export function SaverList({
  data,
  jar,
  page,
  onPage,
}: {
  data: JarData
  jar: Address
  page: number
  onPage: (page: number) => void
}) {
  const { savers, saverCount, totalSaved, address, isAdmin } = data
  const { writeContractAsync } = useWriteContract()
  const { run, error } = useTx()
  const [pending, setPending] = useState<string>()

  const [addrs, approvedFlags, balances] = savers.data ?? [[], [], []]
  const total = Number(saverCount.data ?? 0n)
  const lastPage = Math.max(0, Math.ceil(total / PAGE_SIZE) - 1)
  const decimals = usdcDecimalsFor(CHAIN_ID)

  const revoke = async (saver: Address) => {
    setPending(saver)
    await run(() => writeContractAsync({ address: jar, abi: jarAbi, functionName: 'revoke', args: [saver], chainId: CHAIN_ID }))
    setPending(undefined)
  }

  return (
    <section className="glass-card rounded-3xl p-5">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="display text-base font-bold" style={{ color: 'var(--ink)' }}>
          Savers
        </h2>
        <span className="text-xs" style={{ color: 'var(--subtle)' }}>
          {total} total
        </span>
      </div>

      {savers.isLoading ? (
        <div className="flex items-center gap-2 py-6 text-xs" style={{ color: 'var(--subtle)' }}>
          <Icon icon={Loading03Icon} className="animate-spin" /> Loading savers...
        </div>
      ) : addrs.length === 0 ? (
        <div className="flex flex-col items-center gap-2 py-6 text-center">
          <Icon icon={UserGroupIcon} size={24} color="var(--subtle)" />
          <div className="space-y-0.5 text-sm" style={{ color: 'var(--muted)' }}>
            <p className="one-line">No savers yet.</p>
            <p className="one-line">{isAdmin ? 'Approve an address below to get started.' : 'The admin has not approved anyone.'}</p>
          </div>
        </div>
      ) : (
        <ul className="space-y-2">
          {addrs.map((saver, i) => {
            const raw = balances[i]
            const share =
              totalSaved.data && totalSaved.data > 0n ? Number((raw * 10000n) / totalSaved.data) / 100 : 0
            const isMe = !!address && saver.toLowerCase() === address.toLowerCase()
            return (
              <li key={saver} className="glass-inner rounded-2xl px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="mono truncate text-xs" style={{ color: 'var(--ink-2)' }}>
                        {shortAddress(saver)}
                      </span>
                      {isMe && (
                        <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: 'var(--accent)', color: 'white' }}>
                          You
                        </span>
                      )}
                    </div>
                    <span
                      className="text-[11px] font-semibold"
                      style={{ color: approvedFlags[i] ? 'var(--success)' : 'var(--subtle)' }}
                    >
                      {approvedFlags[i] ? 'Approved' : 'Removed from list'}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="display text-lg font-bold tabular-nums" style={{ color: 'var(--ink)' }}>
                      {Amount.fromRaw(raw, decimals).toFixed(2)}
                    </div>
                    <span className="text-[11px]" style={{ color: 'var(--subtle)' }}>
                      USDC
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full" style={{ background: 'rgba(18,45,69,0.08)' }}>
                  <div className="h-full rounded-full" style={{ width: `${share}%`, background: 'var(--accent)' }} />
                </div>
                {isAdmin && approvedFlags[i] && (
                  <button
                    onClick={() => void revoke(saver)}
                    disabled={pending !== undefined}
                    className="mt-2 min-h-9 text-xs font-semibold disabled:opacity-40"
                    style={{ color: 'var(--danger)' }}
                  >
                    {pending === saver ? 'Removing...' : 'Remove from list'}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}

      {error && (
        <p role="alert" className="one-line mt-2 text-xs" style={{ color: 'var(--danger)' }}>
          {error}
        </p>
      )}

      {total > PAGE_SIZE && (
        <div className="mt-3 flex items-center justify-between text-xs font-semibold">
          <button disabled={page === 0} onClick={() => onPage(page - 1)} className="min-h-11 px-2 disabled:opacity-30">
            Previous
          </button>
          <span style={{ color: 'var(--subtle)' }}>
            Page {page + 1} of {lastPage + 1}
          </span>
          <button disabled={page >= lastPage} onClick={() => onPage(page + 1)} className="min-h-11 px-2 disabled:opacity-30">
            Next
          </button>
        </div>
      )}
    </section>
  )
}
