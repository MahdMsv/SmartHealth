import { useState } from 'react'
import { Leaf } from 'lucide-react'

// Shows a mint placeholder if the remote image cannot load (offline, blocked, etc.).
export default function ImageWithFallback({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed || !src) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-mint text-primary ${className}`}>
        <Leaf className="h-10 w-10 opacity-60" />
      </div>
    )
  }
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />
}
