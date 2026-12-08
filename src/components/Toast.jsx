// Danly Dela Cruz, danlydelacruz@gmail.com
// The small message in the corner. Goes away after 5 seconds.
import { useEffect } from 'react'

const styles = {
  warning: 'bg-[#ffc107] text-black',
  success: 'bg-[#198754] text-white',
}

export default function Toast({ type, message, onClose, duration = 5000 }) {
  // Starts the 5-second timer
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
