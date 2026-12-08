// Danly Dela Cruz, danlydelacruz@gmail.com
// A pop-up box we can reuse. Used to be Bootstrap's modal.
import { useEffect } from 'react'
import { HiX } from 'react-icons/hi'
import Button from './Button.jsx'

export default function Modal({ open, title, onClose, children }) {
  // Escape key closes it
  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  // Hidden when it's not open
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
