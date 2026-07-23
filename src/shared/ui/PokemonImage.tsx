import { useEffect, useState } from 'react'
import styles from './PokemonImage.module.css'

type PokemonImageProps = {
  src: string | null | undefined
  alt: string
  className?: string
  width?: number
  height?: number
  loading?: 'eager' | 'lazy'
}

function PlaceholderMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      role="img"
      aria-label="Missing Pokemon image"
    >
      <rect width="96" height="96" rx="16" fill="#EEF5FB" />
      <circle cx="48" cy="48" r="28" fill="#0B1D36" opacity="0.12" />
      <path
        d="M48 20a28 28 0 0 1 28 28H20A28 28 0 0 1 48 20Z"
        fill="#E53935"
        opacity="0.45"
      />
      <path
        d="M48 76a28 28 0 0 1-28-28h56A28 28 0 0 1 48 76Z"
        fill="#FFFFFF"
        opacity="0.85"
      />
      <rect x="20" y="45" width="56" height="6" fill="#0B1D36" opacity="0.35" />
      <circle cx="48" cy="48" r="10" fill="#0B1D36" opacity="0.35" />
      <circle cx="48" cy="48" r="5.5" fill="#FFFFFF" opacity="0.9" />
      <text
        x="48"
        y="88"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="10"
        fontWeight="700"
        fill="#3A4F6A"
        opacity="0.75"
      >
        ?
      </text>
    </svg>
  )
}

export function PokemonImage({
  src,
  alt,
  className,
  width = 96,
  height = 96,
  loading = 'lazy',
}: PokemonImageProps) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (!src || failed) {
    return (
      <PlaceholderMark
        className={`${styles.placeholder}${className ? ` ${className}` : ''}`}
      />
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
