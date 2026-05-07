/* Search input used by the data tables for client-side text filtering. */
import { Search } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
}

export default function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <label className="search-wrapper">
      <Search className="search-icon" size={16} />
      <span className="sr-only">Recherche</span>
      <input
        className="search-input"
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
