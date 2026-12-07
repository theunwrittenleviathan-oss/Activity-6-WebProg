// Danly Dela Cruz, danlydelacruz@gmail.com
// Reservation page (step 10): adds the time-slot buttons, date validation and a confirmation text.
// The form state (guests, date, time) lives here so the form fields and the time-slot buttons stay in sync
// ("lifting state up").
import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb.jsx'
import Button from '../components/Button.jsx'
import ReservationForm from '../components/ReservationForm.jsx'
import TimeSlots from '../components/TimeSlots.jsx'
import { timeSlots } from '../data/reservation.js'
import { formatLongDate, todayString } from '../utils/format.js'

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Reservations', to: '/reservation' },
]

export default function Reservation() {
  const today = todayString()
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState(today)
  const [time, setTime] = useState(timeSlots[0])
  const [dateError, setDateError] = useState(false)
  const [confirmation, setConfirmation] = useState('') // empty string = nothing to show

  function handleDateChange(value) {
    setDate(value)
    setDateError(false) // clear the error as soon as the user edits the date
  }

  function handleReserve() {
    // Basic validation: a date is required and it cannot be in the past
    if (date === '' || date < today) {
      setDateError(true)
      return
    }
    setConfirmation(`${guests} ${guests === 1 ? 'guest' : 'guests'} on ${formatLongDate(date)} at ${time}`)
  }

  return (
    <div className="container-bs py-6">
      <Breadcrumb items={crumbs} />

      <div className="mx-auto px-3 py-6 text-center lg:w-3/4">
        <h1 className="text-display-4 font-normal">Make a reservation</h1>
        <p className="mb-6">Select your details and we&apos;ll try to get the best seats for you.</p>

        <ReservationForm
          guests={guests}
          date={date}
          time={time}
          minDate={today}
          dateError={dateError}
          onGuestsChange={setGuests}
          onDateChange={handleDateChange}
          onTimeChange={setTime}
        />

        <hr className="my-6 border-cream" />

        <TimeSlots slots={timeSlots} selected={time} onSelect={setTime} />

        <Button variant="creamFill" size="lg" className="mt-6 w-full" onClick={handleReserve}>
          Reserve now
        </Button>

        {/* Temporary confirmation text. Step 11 replaces it with a Modal. */}
        {confirmation !== '' && <p className="mt-6 mb-0">{confirmation}</p>}
      </div>
    </div>
  )
}
