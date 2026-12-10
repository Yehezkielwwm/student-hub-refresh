import type { AvatarId } from '@/types/models'
const SPRITES: Record<AvatarId, string[]> = {
  'scholar-cat': ['..22....22..','..23222232..','..23333332..','..23233232..','..23322332..','...222222...','..44444444..','..45544554..','...444444...','...22..22...'],
  'code-knight': ['...222222...','..23333332..','..23222232..','..23333332..','...222222...','..44444444..','..42244224..','..44444444..','...22..22...','..222..222..'],
  'pixel-mage': ['.....44.....','....4444....','...444444...','..44444444..','...333333...','...323323...','....3333....','...444444...','..44455444..','..44444444..'],
  'study-bot': ['.....22.....','......2.....','..22222222..','..23333332..','..23233232..','..23322332..','...222222...','..44444444..','..42555524..','...22..22...'],
}
const COLORS: Record<string,string> = { '2': 'var(--ink)', '3': 'var(--warning-soft)', '4': 'var(--accent)', '5': 'var(--warning)' }
export const AVATARS: { id: AvatarId; name: string }[] = [{ id:'scholar-cat', name:'Scholar Cat' }, { id:'code-knight', name:'Code Knight' }, { id:'pixel-mage', name:'Pixel Mage' }, { id:'study-bot', name:'Study Bot' }]
export function PixelSprite({ avatarId = 'scholar-cat', className = '' }: { avatarId?: AvatarId | undefined; className?: (string) | undefined }) {
  return <svg viewBox="0 0 12 12" role="img" aria-label={AVATARS.find(a => a.id === avatarId)?.name ?? 'Scholar Cat'} className={`pixel-art ${className}`} shapeRendering="crispEdges">
    {(SPRITES[avatarId] ?? SPRITES['scholar-cat']).flatMap((row,y) => [...row].map((pixel,x) => pixel === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y+1} width="1" height="1" fill={COLORS[pixel]} />))}
  </svg>
}
