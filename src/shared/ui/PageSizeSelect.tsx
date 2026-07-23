import {
  PAGE_SIZE_OPTIONS,
  type PageSizeOption,
} from '@/shared/lib/pageSize'
import styles from './PageSizeSelect.module.css'

type PageSizeSelectProps = {
  value: number
  onChange: (pageSize: PageSizeOption) => void
}

export function PageSizeSelect({ value, onChange }: PageSizeSelectProps) {
  return (
    <label className={styles.control}>
      <span className={styles.label}>Per page</span>
      <select
        className={styles.select}
        value={value}
        aria-label="Pokémon per page"
        onChange={(event) => {
          onChange(Number(event.target.value) as PageSizeOption)
        }}
      >
        {PAGE_SIZE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}
