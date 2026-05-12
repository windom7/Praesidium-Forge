export const PFMonogram = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 90 120" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10 8v104" />
      <path d="M22 8v104" />
      <path d="M22 8h35c13 0 20 8 20 20s-7 20-20 20H22" />
      <path d="M42 30v78" />
      <path d="M42 30h35" />
      <path d="M42 54h28" />
    </g>
  </svg>
)

export const TrinityMark = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 90" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="50" cy="20" r="18" />
      <circle cx="33" cy="50" r="18" />
      <circle cx="67" cy="50" r="18" />
      <circle cx="50" cy="82" r="2" />
    </g>
  </svg>
)

export const StructureBars = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 70 80" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M10 6v68" /><path d="M26 6v68" /><path d="M42 6v68" /><path d="M58 6v68" />
      <path d="M34 30l4 4-4 4-4-4z" />
    </g>
  </svg>
)
