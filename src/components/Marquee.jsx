// Danly Dela Cruz, danlydelacruz@gmail.com
// The scrolling green strip. The text + icon is repeated "repeat" times and the CSS animation moves it left.
import { Fragment } from 'react'

// CHANGED FROM BOOTSTRAP: script.js did track.innerHTML = item.repeat(16) (building HTML as a string).
// Now we make an array [0, 1, ... 15] and .map() it to JSX, so React builds the elements safely.
export default function Marquee({ text, iconSrc, repeat = 16 }) {
  const copies = Array.from({ length: repeat }, (_, i) => i)

  return (
    <div className="overflow-hidden bg-sage whitespace-nowrap">
      {/* animate-marquee comes from the @keyframes in index.css. The strip moves left by half its width,
          then loops, so it looks endless. motion-reduce turns it off for users who prefer less motion. */}
      <div className="flex w-max animate-marquee items-center py-4 motion-reduce:animate-none">
        {/* <Fragment> groups the text + icon without adding an extra <div>. It still needs a key inside .map() */}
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
