// Danly Dela Cruz, danlydelacruz@gmail.com
// Options for the Reservation form.
// CHANGED FROM BOOTSTRAP: the old script.js built the <option> tags with a for loop and innerHTML.
// Now these arrays are rendered with .map() inside ReservationForm and TimeSlots.

// Used by BOTH the Time dropdown and the time-slot buttons, so the two always list the same times.
export const timeSlots = [
  '1:45 PM', '2:00 PM', '2:15 PM', '2:30 PM', '2:45 PM',
  '3:00 PM', '3:15 PM', '3:30 PM', '3:45 PM', '4:00 PM',
  '4:15 PM', '4:30 PM', '4:45 PM', '5:00 PM', '5:15 PM',
]

// [1, 2, ... 10]
// Array.from creates an array of length 10; (_, i) => i + 1 fills it with 1 to 10. ("_" means "value not used")
export const partySizes = Array.from({ length: 10 }, (_, i) => i + 1)
