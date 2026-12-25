import { useLanguage } from '../context/LanguageContext'
import ImageWithFallback from './ImageWithFallback'

export default function MealCard({ meal }) {
  const { lang, t, formatNumber } = useLanguage()
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft transition duration-200 hover:-translate-y-0.5 hover:shadow-lift">
      <ImageWithFallback src={meal.image} alt={meal.name[lang]} className="h-40 w-full" />
      <div className="p-4">
        <h4 className="font-semibold text-ink">{meal.name[lang]}</h4>
        <p className="mt-1 text-sm text-muted">{meal.desc[lang]}</p>
        <p className="mt-3 inline-block rounded-full bg-mint px-3 py-1 text-xs font-medium text-primary-dark">
          {t('nutrition.approx', { kcal: formatNumber(meal.kcal) })}
        </p>
      </div>
    </article>
  )
}
