// Danly Dela Cruz, danlydelacruz@gmail.com
// "Read More / Read Less" toggle. useState (open) decides if the extra paragraph is expanded.
import { useState } from 'react'

export default function ReadMore({ intro, more }) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <p>{intro}</p>
      <hr className="my-4 border-brown" />
      <button
        type="button"
        className="cursor-pointer text-brown underline"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? 'Read Less' : 'Read More'}
      </button>

      {/* grid-rows 0fr -> 1fr animates the height without measuring it */}
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="mt-4 mb-0">{more}</p>
        </div>
      </div>
    </div>
  )
}
