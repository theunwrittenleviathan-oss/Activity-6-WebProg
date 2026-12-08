// Danly Dela Cruz, danlydelacruz@gmail.com
// The grid of time-slot buttons (real radio inputs, styled as buttons). Selected slot comes from props.
// CHANGED FROM BOOTSTRAP: the old script needed two event listeners to keep the slot buttons and the
// Time dropdown in sync. Here both read the same "time" state from Reservation.jsx, so they always match.
export default function TimeSlots({ slots, selected, onSelect }) {
  return (
    <div>
      <p className="text-left" id="slots-label">
        Choose an available time slot:
      </p>
      <div role="radiogroup" aria-labelledby="slots-label" className="grid grid-cols-3 gap-2 md:grid-cols-5">
        {slots.map((slot, i) => (
          <div key={slot}>
            {/* The real radio button is hidden visually (sr-only) but still works with the keyboard and screen readers.
                "peer" lets the <label> below change its look when this radio is checked (peer-checked:...). */}
            <input
              type="radio"
              name="slot"
              id={`slot-${i}`}
              value={slot}
              // Only the slot that equals the selected time is checked
              checked={selected === slot}
              onChange={() => onSelect(slot)}
              className="peer sr-only"
            />
            <label
              htmlFor={`slot-${i}`}
              className="block cursor-pointer rounded-md border border-cream py-1.5 text-center text-cream transition-colors hover:bg-cream hover:text-brown peer-checked:bg-cream peer-checked:text-brown peer-focus-visible:ring-2 peer-focus-visible:ring-white"
            >
              {slot}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}
