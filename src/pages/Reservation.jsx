// Danly Dela Cruz, danlydelacruz@gmail.com
// Reservation page (step 9): the form fields only. The form state (guests, date, time) lives here
// and is passed down to ReservationForm through props.
import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ReservationForm from '../components/ReservationForm.jsx'
import { timeSlots } from '../data/reservation.js'
import { todayString } from '../utils/format.js'

const crumbs = [
  { label: 'Home', to: '/' },
  { label: 'Reservations', to: '/reservation' },
]

export default function Reservation() {
  const today = todayString()
  const [guests, setGuests] = useState(2)
  const [date, setDate] = useState(today)
  const [time, setTime] = useState(timeSlots[0])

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
          onGuestsChange={setGuests}
          onDateChange={setDate}
          onTimeChange={setTime}
        />
      </div>
    </div>
  )
}
