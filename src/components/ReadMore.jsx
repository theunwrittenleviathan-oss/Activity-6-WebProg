// Danly Dela Cruz, danlydelacruz@gmail.com
// Shows or hides the extra About text.
import { useState } from 'react'

export default function ReadMore({ intro, more }) {
  // Remembers if the extra text is open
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

      {/* Makes it slide open smoothly */}
      <div className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="mt-4 mb-0">{more}</p>
        </div>
      </div>
    </div>
  )
}
