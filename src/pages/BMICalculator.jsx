import { useState } from 'react'
import { Check, Info, Scale } from 'lucide-react'
import Button from '../components/Button'
import BmiScale from '../components/BmiScale'
import Disclaimer from '../components/Disclaimer'
import HealthCard from '../components/HealthCard'
import MeasurementFields from '../components/MeasurementFields'
import PageHeader from '../components/PageHeader'
import { useHealth } from '../context/HealthContext'
import { useLanguage } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'
import { BMI_COLORS, calculateBMI, getBMICategory } from '../utils/bmi'
import { compact, validateChoice, validateNumber } from '../utils/validation'

export default function BMICalculator() {
  const { t, formatNumber, formatDate } = useLanguage()
  const { profile, latestWeight, saveBmi, bmiRecords } = useHealth()
  const { notify } = useToast()

  // Pre-fill with what the user already saved.
  const [form, setForm] = useState({
    age: String(profile.age ?? ''), gender: profile.gender || '', height: String(profile.height ?? ''),
    weight: latestWeight ? String(latestWeight.weight) : '',
  })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [saved, setSaved] = useState(false)

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: null })
  }

  const onCalculate = (e) => {
    e.preventDefault()
    const found = compact({
      age: validateNumber(form.age, 2, 120), gender: validateChoice(form.gender),
      height: validateNumber(form.height, 50, 250), weight: validateNumber(form.weight, 10, 400),
    })
    setErrors(found)
    if (Object.keys(found).length) return
    const data = { age: Number(form.age), gender: form.gender, height: Number(form.height), weight: Number(form.weight) }
    const bmi = calculateBMI(data.weight, data.height)
    setResult({ ...data, bmi, category: getBMICategory(bmi, data.age) })
    setSaved(false)
  }

  const onSave = () => {
    saveBmi(result)
    setSaved(true)
    notify(t('bmi.saved'))
  }

  const fmt1 = (n) => formatNumber(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

  return (
    <>
      <PageHeader title={t('bmi.title')} subtitle={t('bmi.subtitle')} />
      <div className="grid gap-6 xl:grid-cols-5">
        <HealthCard className="xl:col-span-2" icon={Scale} title={t('bmi.formula')}>
          <form onSubmit={onCalculate} noValidate className="space-y-5">
            <MeasurementFields form={form} errors={errors} onChange={onChange} />
            <Button type="submit" className="w-full">{t('common.calculate')}</Button>
          </form>
        </HealthCard>

        <div className="space-y-6 xl:col-span-3">
          <HealthCard title={t('common.result')} className="min-h-[18rem]">
            {!result ? (
              <p className="py-10 text-center text-sm text-muted">{t('bmi.calculateFirst')}</p>
            ) : (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted">{t('bmi.yourBmi')}</p>
                    <p className="text-5xl font-extrabold" style={{ color: result.category ? BMI_COLORS[result.category] : undefined }}>{fmt1(result.bmi)}</p>
                  </div>
                  {result.category && (
                    <span className="rounded-full px-4 py-1.5 text-sm font-semibold text-white" style={{ backgroundColor: BMI_COLORS[result.category] }}>
                      {t(`bmi.categories.${result.category}`)}
                    </span>
                  )}
                </div>

                {result.category ? (
                  <>
                    <div className="mt-6"><BmiScale bmi={result.bmi} category={result.category} /></div>
                    <p className="text-sm text-muted">{t(`bmi.interpretation.${result.category}`)}</p>
                  </>
                ) : (
                  <div className="mt-5 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                    <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div><p className="font-semibold">{t('bmi.youth.title')}</p><p className="mt-1">{t('bmi.youth.text')}</p></div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button onClick={onSave} disabled={saved} icon={saved ? Check : undefined}>{saved ? t('bmi.saved') : t('bmi.save')}</Button>
                  <span className="text-xs text-muted">{t('bmi.savedLogsWeight')}</span>
                </div>
              </div>
            )}
          </HealthCard>

          <Disclaimer>{t('bmi.disclaimer')}</Disclaimer>

          <HealthCard title={t('bmi.history')}>
            {bmiRecords.length === 0 ? (
              <p className="text-sm text-muted">{t('bmi.noHistory')}</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {bmiRecords.slice(0, 5).map((r) => (
                  <li key={r.id} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-muted">{formatDate(r.date)}</span>
                    <span className="font-semibold">{fmt1(r.bmi)}</span>
                    <span className="text-muted">{r.category ? t(`bmi.categories.${r.category}`) : '—'}</span>
                  </li>
                ))}
              </ul>
            )}
          </HealthCard>
        </div>
      </div>
    </>
  )
}
