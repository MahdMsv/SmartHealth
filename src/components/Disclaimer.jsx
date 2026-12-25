import { Info } from 'lucide-react'

export default function Disclaimer({ children }) {
  return (
    <p className="flex items-start gap-2.5 rounded-xl bg-mint px-4 py-3 text-xs leading-relaxed text-primary-dark">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
