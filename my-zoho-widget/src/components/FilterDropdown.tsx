/* Generic filter dropdown reused by category and status filters. */
interface FilterDropdownProps {
  value: string
  options: string[]
  onChange: (value: string) => void
  ariaLabel: string
}

export default function FilterDropdown({ value, options, onChange, ariaLabel }: FilterDropdownProps) {
  return (
    <select className="filter-select" value={value} onChange={(event) => onChange(event.target.value)} aria-label={ariaLabel}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
