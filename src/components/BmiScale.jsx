import { BMI_COLORS, BMI_SCALE, bmiToPercent } from '../utils/bmi'
import { useLanguage } from '../context/LanguageContext'

// Colour bar (BMI 15 to 40) with a marker at the user's value. Always LTR.
export default function BmiScale({ bmi, category }) {
  const { t, formatNumber } = useLanguage()
  const span = BMI_SCALE.max - BMI_SCALE.min
  const pct = (v) => ((v - BMI_SCALE.min) / span) * 100
  const segments = [
    { key: 'underweight', from: 15, to: 18.5 },
    { key: 'normal', from: 18.5, to: 25 },
    { key: 'overweight', from: 25, to: 30 },
    { key: 'obesity', from: 30, to: 40 },
  ]
  return (
    <div dir="ltr" className="pb-7" role="img" aria-label={`${t('bmi.scale')}: ${bmi}`}>
      <div className="relative">
        <div className="flex h-3 overflow-hidden rounded-full">
          {segments.map((s) => (
            <div key={s.key} style={{ width: `${pct(s.to) - pct(s.from)}%`, backgroundColor: BMI_COLORS[s.key], opacity: category && category !== s.key ? 0.35 : 1 }} />
          ))}
        </div>
        <span className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-ink shadow-md" style={{ left: `${bmiToPercent(bmi)}%` }} />
        {[18.5, 25, 30].map((v) => (
          <span key={v} className="absolute top-5 -translate-x-1/2 text-xs text-muted" style={{ left: `${pct(v)}%` }}>{formatNumber(v)}</span>
        ))}
      </div>
    </div>
  )
}
