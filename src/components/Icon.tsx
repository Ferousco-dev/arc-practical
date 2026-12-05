import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'

interface IconProps {
  icon: IconSvgElement
  size?: number
  className?: string
  color?: string
}

/** The one place icons are rendered. Icons come from Hugeicons only (see rule.md). */
export function Icon({ icon, size = 16, className, color = 'currentColor' }: IconProps) {
  return <HugeiconsIcon icon={icon} size={size} color={color} className={className} aria-hidden />
}
