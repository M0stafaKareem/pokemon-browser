import { useEffect, useState } from 'react'
import styles from './ScrollToTopButton.module.css'

const SHOW_AFTER_PX = 480

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER_PX)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      aria-label="Scroll to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      <span className={styles.ring} aria-hidden />
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        width="26"
        height="26"
        aria-hidden
      >
        <path
          d="M12 6 5.8 12.2M12 6l6.2 6.2M12 6v12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
