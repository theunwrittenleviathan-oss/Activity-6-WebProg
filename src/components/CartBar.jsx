// Danly Dela Cruz, danlydelacruz@gmail.com
// Bar fixed to the bottom of the Order page: item count and total. (The "Order Now" button is added in step 15.)
import { formatPeso } from '../utils/format.js'

export default function CartBar({ count, total }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[1030] mx-auto flex max-w-[480px] items-center justify-between gap-4 rounded-t-2xl bg-cream px-6 py-2 text-brown shadow-lg">
      <span>
        <span className="rounded-full bg-brown px-[0.65em] py-[0.35em] text-xs leading-none font-bold text-white">{count}</span>{' '}
        {count === 1 ? 'item' : 'items'}
      </span>
      <strong>{formatPeso(total)}</strong>
    </div>
  )
}
