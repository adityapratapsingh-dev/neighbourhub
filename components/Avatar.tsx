import { initials } from '@/lib/format';

const SIZES = {
  sm: 'h-9 w-9 rounded-xl text-xs',
  md: 'h-14 w-14 rounded-2xl text-lg',
  lg: 'h-20 w-20 rounded-2xl text-2xl',
} as const;

export function Avatar({
  name,
  colors,
  size = 'md',
}: {
  name: string;
  colors: [string, string];
  size?: keyof typeof SIZES;
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center font-semibold text-white shadow-sm ring-1 ring-black/5 ${SIZES[size]}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      aria-hidden="true"
    >
      {initials(name)}
    </div>
  );
}
