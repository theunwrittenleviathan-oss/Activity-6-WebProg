// Danly Dela Cruz, danlydelacruz@gmail.com
// Reusable button. Props: variant, size, active, pill, square, "as" (use Link instead of <button>).
// Replaces Bootstrap's .btn, .btn-cream, .btn-cream-fill, .btn-brown.
const variants = {
  cream: 'border-cream bg-transparent text-cream hover:bg-cream hover:text-brown',
  creamFill: 'border-cream bg-cream text-brown hover:border-white hover:bg-white',
  brown: 'border-brown bg-brown text-cream hover:border-brown-dark hover:bg-brown-dark',
}

// Look of the "cream" outline button while it is selected / open
const activeVariants = {
  cream: 'border-cream bg-cream text-brown',
}

const sizes = {
  sm: { box: 'py-1 text-sm', px: 'px-2', radius: 'rounded-sm' },
  md: { box: 'py-1.5 text-base', px: 'px-3', radius: 'rounded-md' },
  lg: { box: 'py-2 text-xl', px: 'px-4', radius: 'rounded-lg' },
}

export default function Button({
  as: Tag = 'button',
  variant = 'cream',
  size = 'md',
  active = false,
  pill = false,
  square = false,
  className = '',
  ...props
}) {
  const s = sizes[size]
  const radius = pill ? 'rounded-full' : square ? 'rounded-none' : s.radius
  const px = pill ? 'px-6' : s.px
  const look = active && activeVariants[variant] ? activeVariants[variant] : variants[variant]
  const typeProp = Tag === 'button' ? { type: 'button' } : {}

  return (
    <Tag
      {...typeProp}
      className={`inline-block cursor-pointer border text-center align-middle leading-normal transition-colors duration-150 select-none focus-visible:ring-2 focus-visible:ring-cream/50 focus-visible:outline-none ${look} ${s.box} ${px} ${radius} ${className}`}
      {...props}
    />
  )
}
