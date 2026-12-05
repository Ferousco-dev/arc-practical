import { useEffect, useState } from 'react'
import type { Address } from 'viem'
import { ArrowLeft01Icon, Link01Icon, LinkSquare02Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'
import { useJar } from '@/hooks/useJar'
import { CHAIN_ID, shortAddress } from '@/lib/jar'
import { buildShareLink } from '@/lib/share'
import { buildAddressExplorerUrl } from '@/onchain-facts'
import { JarHero } from '@/components/JarHero'
import { ActionCard } from '@/components/ActionCard'
import { SaverList } from '@/components/SaverList'
import { AdminPanel } from '@/components/AdminPanel'

export function JarView({ jar, onLeave }: { jar: Address; onLeave: () => void }) {
  const [page, setPage] = useState(0)
  const data = useJar(jar, page)
  const [shareLink, setShareLink] = useState<string>()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let cancelled = false
    void buildShareLink(`/?jar=${jar}`).then((link) => {
      if (!cancelled) setShareLink(link)
    })
    return () => {
      cancelled = true
    }
  }, [jar])

  const copy = async () => {
    if (!shareLink) return
    await navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  if (data.admin.isError) {
    return (
      <section className="glass-card rounded-3xl p-5">
        <h1 className="display text-xl font-bold" style={{ color: 'var(--ink)' }}>
          No jar found
        </h1>
        <p className="mt-2 text-sm" style={{ color: 'var(--muted)' }}>
          There is no saving jar at <span className="mono text-xs">{shortAddress(jar)}</span> on Arc Testnet.
        </p>
        <button
          onClick={onLeave}
          className="mt-4 min-h-11 rounded-2xl px-4 text-sm font-semibold text-white"
          style={{ background: 'var(--accent)' }}
        >
          Back
        </button>
      </section>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onLeave}
          className="flex min-h-11 items-center gap-1 text-xs font-semibold"
          style={{ color: 'var(--muted)' }}
        >
          <Icon icon={ArrowLeft01Icon} size={14} /> Switch jar
        </button>
        <a
          href={buildAddressExplorerUrl(CHAIN_ID, jar)}
          target="_blank"
          rel="noreferrer"
          className="mono flex min-h-11 items-center gap-1 text-xs"
          style={{ color: 'var(--subtle)' }}
        >
          {shortAddress(jar)} <Icon icon={LinkSquare02Icon} size={12} />
        </a>
      </div>

      <JarHero data={data} />
      <ActionCard jar={jar} data={data} />
      <SaverList data={data} jar={jar} page={page} onPage={setPage} />
      {data.isAdmin && <AdminPanel jar={jar} />}

      <button
        onClick={() => void copy()}
        disabled={!shareLink}
        className="flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl text-xs font-semibold disabled:opacity-40"
        style={{ background: 'rgba(255,255,255,0.58)', border: '1px solid var(--border)', color: 'var(--ink)' }}
      >
        <Icon icon={copied ? Tick02Icon : Link01Icon} size={16} />
        {copied ? 'Link copied' : 'Copy link to this jar'}
      </button>
    </div>
  )
}
