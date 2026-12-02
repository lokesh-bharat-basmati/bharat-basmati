function ArrowIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon ${className}`.trim()}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m0 0-5-5m5 5-5 5" />
    </svg>
  )
}

export default ArrowIcon
