// Danly Dela Cruz, danlydelacruz@gmail.com
// Small message in the top-right corner. It closes itself after "duration" milliseconds.
import { useEffect } from 'react'

// Colors for each toast type (the same yellow and green as Bootstrap's text-bg-warning / text-bg-success)
const styles = {
  warning: 'bg-[#ffc107] text-black',
  success: 'bg-[#198754] text-white',
}

export default function Toast({ type, message, onClose, duration = 5000 }) {
  // When the toast appears, start a timer that calls onClose after 5 seconds.
  // The cleanup cancels the timer if the toast disappears early.
  // CHANGED FROM BOOTSTRAP: bootstrap.Toast.getOrCreateInstance(...).show() handled this before.
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [onClose, duration])

  return (
    <div className="fixed top-0 right-0 z-[1090] p-4">
      <div role="alert" className={`w-[350px] max-w-full animate-fade-in rounded-md p-3 shadow-lg ${styles[type]}`}>
        {message}
      </div>
    </div>
  )
}
