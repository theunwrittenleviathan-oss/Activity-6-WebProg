// Danly Dela Cruz, danlydelacruz@gmail.com
// Controlled form fields: party size, date, time. Every input's value comes from props (state is in the
// Reservation page, so the time slots below can share the same "time" value).
import { partySizes, timeSlots } from '../data/reservation.js'

// Shared classes for all 3 fields (replaces the .field class in the old style.css)
const baseField =
  'w-full rounded-md border bg-transparent px-3 py-1.5 text-cream [color-scheme:dark] focus:ring-[0.2rem] focus:ring-cream/30 focus:outline-none'

// This component has NO state of its own. It only shows the values it gets as props and calls
// the on...Change functions to tell the parent (Reservation.jsx) when the user changes something.
export default function ReservationForm({ guests, date, time, minDate, dateError, onGuestsChange, onDateChange, onTimeChange }) {
  return (
    <div className="grid gap-4 text-left md:grid-cols-3">
      <div>
        <label htmlFor="guests" className="mb-2 inline-block">
          Party size
        </label>
        {/* Controlled input: value comes from state, onChange sends the new value back up.
            Number() is needed because a <select> always gives back text ("2"), and we want the number 2. */}
        <select
          id="guests"
          value={guests}
          onChange={(e) => onGuestsChange(Number(e.target.value))}
          className={`${baseField} border-cream [&>option]:bg-brown`}
        >
          {/* CHANGED FROM BOOTSTRAP: the old for loop added options with innerHTML; now .map() creates them */}
          {partySizes.map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? 'guest' : 'guests'}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className="mb-2 inline-block">
          Date
        </label>
        <input
          id="date"
          type="date"
          value={date}
          min={minDate}
          onChange={(e) => onDateChange(e.target.value)}
          // Validation styling: red border when dateError is true (replaces Bootstrap's .is-invalid class)
          aria-invalid={dateError}
          className={`${baseField} ${dateError ? 'border-[#ea868f]' : 'border-cream'}`}
        />
        {/* && = conditional rendering: the message is only shown when dateError is true */}
        {dateError && <div className="mt-1 text-sm leading-normal text-[#ea868f]">Please choose today or a later date.</div>}
      </div>

      <div>
        <label htmlFor="time" className="mb-2 inline-block">
          Time
        </label>
        {/* Same "time" state as the TimeSlots buttons, so changing one updates the other automatically */}
        <select
          id="time"
          value={time}
          onChange={(e) => onTimeChange(e.target.value)}
          className={`${baseField} border-cream [&>option]:bg-brown`}
        >
          {timeSlots.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
