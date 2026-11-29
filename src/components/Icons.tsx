export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none" className={className}>
      <path
        d="M0.200012 5.19939C0.200012 5.53684 0.483459 5.81071 0.832705 5.81071H9.17666L5.71456 9.15586C5.46655 9.3955 5.46655 9.78185 5.71456 10.0215C5.83857 10.1413 6.00054 10.2 6.16251 10.2C6.32448 10.2 6.48645 10.1413 6.61046 10.0215L11.014 5.76669C11.262 5.52705 11.262 5.1407 11.014 4.90106L6.33207 0.379726C6.08406 0.140087 5.6842 0.140087 5.43618 0.379726C5.18816 0.619364 5.18816 1.00572 5.43618 1.24536L8.89827 4.59051H0.835236C0.485989 4.58806 0.200012 4.86438 0.200012 5.19939Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.4"
      />
    </svg>
  )
}

export function ExternalArrow({ size = 9 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="none" viewBox="0 0 9 9">
      <path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0.2"
        d="M8.047.513A.68.68 0 0 0 7.434.1H.773A.67.67 0 0 0 .1.767c0 .366.3.666.666.666h5.056L.3 6.96a.664.664 0 1 0 .94.94l5.528-5.527v5.06c0 .367.3.667.666.667s.666-.3.666-.667V.767a.7.7 0 0 0-.053-.254Z"
      />
    </svg>
  )
}

export function MenuDots({ open = false }: { open?: boolean }) {
  if (open) {
    return (
      <svg width="12" height="12" fill="none" viewBox="0 0 12 12" className="dots-svg" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <line x1="2" y1="2" x2="10" y2="10" />
          <line x1="10" y1="2" x2="2" y2="10" />
        </g>
      </svg>
    )
  }
  return (
    <svg width="12" height="12" fill="none" viewBox="0 0 12 12" className="dots-svg" aria-hidden="true">
      <g className="circles circles--top">
        <circle cx="2" cy="2" r="2" fill="currentColor" className="circle circle-top-left" />
        <circle cx="10" cy="2" r="2" fill="currentColor" className="circle circle-top-right" />
      </g>
      <g className="circles circles--bottom">
        <circle cx="2" cy="10" r="2" fill="currentColor" className="circle circle-bottom-left" />
        <circle cx="10" cy="10" r="2" fill="currentColor" className="circle circle-bottom-right" />
      </g>
    </svg>
  )
}

export function MouseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="20" fill="none" viewBox="0 0 14 20">
      <path
        fill="#FFFFF9"
        fillRule="evenodd"
        d="M7 0c3.866 0 7 2.984 7 6.667v6.666C14 17.016 10.866 20 7 20s-7-2.984-7-6.667V6.667C0 2.984 3.134 0 7 0m0 1.778c-2.835 0-5.133 2.189-5.133 4.889v6.666c0 2.7 2.298 4.89 5.133 4.89s5.133-2.19 5.133-4.89V6.667c0-2.7-2.298-4.89-5.133-4.89"
        clipRule="evenodd"
      />
      <g className="mouse-wheel-clip">
        <rect width="2" height="8" x="6" y="6" fill="#FFFFF9" opacity="0.24" rx="1" />
        <rect width="2" height="3" x="6" y="6" fill="#FFFFF9" rx="1" className="mouse-wheel" />
      </g>
    </svg>
  )
}

export function Logo({ variant = 'wordmark', className = '' }: { variant?: 'wordmark' | 'mark'; className?: string }) {
  return (
    <img
      src={variant === 'mark' ? '/logo-mark.svg' : '/logo-wordmark.svg'}
      alt="Mandelo"
      className={`logo logo--${variant} ${className}`}
      draggable={false}
    />
  )
}
