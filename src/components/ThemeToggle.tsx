import { useTheme, Theme } from '../context/ThemeContext'
import '../styles/ThemeToggle.css'

const themes: { value: Theme; label: string }[] = [
  { value: 'light',     label: '☀️ Light'     },
  { value: 'midnight',  label: '🌙 Midnight'  },
  { value: 'emerald',   label: '🌿 Emerald'   },
  { value: 'solarized', label: '🌅 Solarized' },
]

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="theme-toggle">
      <select
        className="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value as Theme)}
        aria-label="Select theme"
      >
        {themes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
    </div>
  )
}
