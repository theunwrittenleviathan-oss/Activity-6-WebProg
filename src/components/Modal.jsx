// Danly Dela Cruz, danlydelacruz@gmail.com
// Reusable pop-up window (replaces the Bootstrap modal). Shown only when "open" is true.
import { useEffect } from 'react'
import { HiX } from 'react-icons/hi'
import Button from './Button.jsx'

// "children" is a special prop: whatever is written between <Modal> and </Modal> is shown in the body.
// That makes this pop-up reusable for any content, not only the reservation message.
export default function Modal({ open, title, onClose, children }) {
  // While the modal is open, listen for the Escape key. The cleanup removes the listener when it closes.
  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  // Conditional rendering: when open is false, the component renders nothing at all.
  // CHANGED FROM BOOTSTRAP: the old modal was always in the HTML and bootstrap.Modal...show() revealed it.
  if (!open) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[1055] flex animate-fade-in items-center justify-center bg-black/50 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        // Clicking the dark background closes the modal, but stopPropagation() stops clicks INSIDE the box from closing it
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[500px] rounded-lg border border-black/20 bg-cream text-brown"
      >
        <div className="flex items-center justify-between border-b border-[#dee2e6] p-4">
          <h2 id="modal-title" className="mb-0 text-h3">
            {title}
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className="cursor-pointer opacity-50 hover:opacity-75">
            <HiX size={20} />
          </button>
        </div>
        <div className="p-4">{children}</div>
        <div className="flex justify-end border-t border-[#dee2e6] p-3">
          <Button variant="brown" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
