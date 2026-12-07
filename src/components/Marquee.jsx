// Danly Dela Cruz, danlydelacruz@gmail.com
// The scrolling green strip. The text + icon is repeated "repeat" times and the CSS animation moves it left.
import { Fragment } from 'react'

export default function Marquee({ text, iconSrc, repeat = 16 }) {
  const copies = Array.from({ length: repeat }, (_, i) => i)

  return (
    <div className="overflow-hidden bg-sage whitespace-nowrap">
      <div className="flex w-max animate-marquee items-center py-4 motion-reduce:animate-none">
        {copies.map((n) => (
          <Fragment key={n}>
            <span className="mr-8 shrink-0 font-garamond text-[1.6rem]">{text}</span>
            <img src={iconSrc} alt="" className="mr-8 h-7 shrink-0" />
          </Fragment>
        ))}
      </div>
    </div>
  )
}
