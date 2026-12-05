import { ConnectKitButton } from 'connectkit'
import { PiggyBankIcon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/Icon'

export function Header() {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-xl" style={{ background: 'var(--accent)' }}>
          <Icon icon={PiggyBankIcon} size={20} className="text-white" />
        </div>
        <span className="display text-lg font-bold" style={{ color: 'var(--ink)' }}>
          My Savings
        </span>
      </div>
      <ConnectKitButton.Custom>
        {({ isConnected, show, truncatedAddress }) => (
          <button
            onClick={show}
            className="min-h-11 rounded-full px-4 text-xs font-semibold text-white transition-transform active:scale-95"
            style={{ background: 'var(--accent)' }}
          >
            {isConnected ? truncatedAddress : 'Connect wallet'}
          </button>
        )}
      </ConnectKitButton.Custom>
    </header>
  )
}
