import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { initials } from '@/lib/format'

export function Wordmark({ className, inverted = false }) {
  return (
    <span className={cn('inline-flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight', className)}>
      <span
        aria-hidden
        className={cn(
          'grid size-7 place-items-center rounded-[9px] text-[13px] font-black',
          inverted ? 'bg-primary-foreground text-primary' : 'bg-foreground text-background'
        )}
      >
        H9
      </span>
      <span>
        HW9 <span className={inverted ? 'opacity-85' : 'text-muted-foreground'}>Posts</span>
      </span>
    </span>
  )
}

// soft low-chroma tint per person, so authors read apart without competing with the action color
const AVATAR_HUES = [200, 155, 95, 55, 20, 330, 295]
function avatarTint(key = '') {
  let h = 0
  for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const hue = AVATAR_HUES[h % AVATAR_HUES.length]
  return { backgroundColor: `oklch(0.93 0.045 ${hue})`, color: `oklch(0.35 0.08 ${hue})` }
}

export function UserAvatar({ name, seed, size = 'default', className }) {
  return (
    <Avatar size={size} className={className}>
      <AvatarFallback style={avatarTint(seed ?? name)} className="font-heading font-bold">
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  )
}
