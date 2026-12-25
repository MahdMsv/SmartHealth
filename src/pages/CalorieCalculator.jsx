import { useState } from 'react'
import { Check, Flame, Info } from 'lucide-react'
import Button from '../components/Button'
import Disclaimer from '../components/Disclaimer'
import HealthCard from '../components/HealthCard'
import MeasurementFields from '../components/MeasurementFields'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { useHealth } from '../context/HealthContext'
import { useLanguage } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'
import { ADULT_AGE } from '../utils/bmi'
import { ACTIVITY_LEVELS, calculateBMR, calculateTDEE, getGoalCalories } from '../utils/calories'
import { compact, validateChoice, validateNumber } from '../utils/validation'

export default function CalorieCalculator() {
  const { t, formatNumber, formatDate } = useLanguage()
  const { profile, latestWeight, saveCalories, calorieRecords } = useHealth()
  const { notify } = useToast()

  const [form, setForm] = useState({
    age: String(profile.age ?? ''), gender: profile.gender || '', height: String(profile.height ?? ''),
    weight: latestWeight ? String(latestWeight.weight) : '', activity: '',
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
      activity: validateChoice(form.activity),
    })
    setErrors(found)
    if (Object.keys(found).length) return
    const data = { age: Number(form.age), gender: form.gender, height: Number(form.height), weight: Number(form.weight) }
    setSaved(false)
    if (data.age < ADULT_AGE) return setResult({ youth: true })
    const level = ACTIVITY_LEVELS.find((l) => l.key === form.activity)
    const bmr = calculateBMR(data)
    setResult({ ...data, activityLevel: level.key, bmr, tdee: calculateTDEE(bmr, level.multiplier) })
  }

  const onSave = () => {
    saveCalories(result)
    setSaved(true)
    notify(t('calorie.saved'))
  }

  const goals = result && !result.youth ? getGoalCalories(result.tdee, result.gender) : null

  return (
    <>
      <PageHeader title={t('calorie.title')} subtitle={t('calorie.subtitle')} />
      <div className="grid gap-6 xl:grid-cols-5">
        <HealthCard className="xl:col-span-2" icon={Flame} title={t('calorie.title')}>
          <form onSubmit={onCalculate} noValidate className="space-y-5">
            <MeasurementFields form={form} errors={errors} onChange={onChange} />
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{t('calorie.activity')}</legend>
              <div className="space-y-2">
                {ACTIVITY_LEVELS.map((l) => (
                  <label key={l.key} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${form.activity === l.key ? 'border-primary bg-mint' : 'border-slate-200 hover:border-primary/40'}`}>
                    <input type="radio" name="activity" value={l.key} checked={form.activity === l.key} onChange={onChange} className="mt-1 accent-[#2E9D69]" />
                    <span>
                      <span className="block text-sm font-semibold">{t(`activityLevels.${l.key}.name`)} <span className="font-normal text-muted">×{formatNumber(l.multiplier)}</span></span>
                      <span className="block text-xs text-muted">{t(`activityLevels.${l.key}.desc`)}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.activity && <p className="mt-1.5 text-xs text-red-600">{t(errors.activity)}</p>}
            </fieldset>
            <Button type="submit" className="w-full">{t('common.calculate')}</Button>
          </form>
        </HealthCard>

        <div className="space-y-6 xl:col-span-3">
          {!result && <HealthCard title={t('common.result')}><p className="py-10 text-center text-sm text-muted">{t('calorie.calculateFirst')}</p></HealthCard>}

          {result?.youth && (
            <div className="flex gap-3 rounded-2xl bg-amber-50 p-5 text-sm text-amber-900">
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div><p className="font-semibold">{t('calorie.youth.title')}</p><p className="mt-1">{t('calorie.youth.text')}</p></div>
            </div>
          )}

          {goals && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard label={t('calorie.bmr')} value={`${formatNumber(result.bmr)} ${t('common.kcal')}`} sub={t('calorie.bmrNote')} />
                <StatCard label={t('calorie.tdee')} value={`${formatNumber(result.tdee)} ${t('common.kcal')}`} sub={t('calorie.dailyEstimate')} accent="#217A50" />
                <StatCard label={t('calorie.activityLevel')} value={t(`activityLevels.${result.activityLevel}.name`)} sub={`×${formatNumber(ACTIVITY_LEVELS.find((l) => l.key === result.activityLevel).multiplier)}`} />
              </div>

              <HealthCard>
                <p className="text-sm text-muted">{t('calorie.explanation')}</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button onClick={onSave} disabled={saved} icon={saved ? Check : undefined}>{saved ? t('calorie.saved') : t('calorie.save')}</Button>
                  <span className="rounded-full bg-mint px-3 py-1 text-xs font-medium text-primary-dark">{t('common.estimate')}</span>
                </div>
              </HealthCard>

              <HealthCard title={t('calorie.goalTitle')}>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {['lose', 'maintain', 'gain'].map((g) => (
                    <li key={g} className={`rounded-xl border p-4 ${profile.goal === g ? 'border-primary bg-mint' : 'border-slate-100'}`}>
                      <p className="text-xs text-muted">{t(`goals.${g}`)}</p>
                      <p className="mt-1 text-lg font-bold">{formatNumber(goals[g])} <span className="text-xs font-normal text-muted">{t('common.kcal')}</span></p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted">{t('calorie.goalNote')}</p>
              </HealthCard>
            </>
          )}

          <Disclaimer>{t('calorie.estimateLabel')}</Disclaimer>

          <HealthCard title={t('calorie.history')}>
            {calorieRecords.length === 0 ? (
              <p className="text-sm text-muted">{t('calorie.noHistory')}</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {calorieRecords.slice(0, 5).map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <span className="text-muted">{formatDate(r.date)}</span>
                    <span className="font-semibold">{formatNumber(r.tdee)} {t('common.kcal')}</span>
                    <span className="hidden text-muted sm:inline">{t(`activityLevels.${r.activityLevel}.name`)}</span>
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
