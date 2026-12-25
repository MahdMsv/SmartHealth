import InputField from './InputField'
import { useLanguage } from '../context/LanguageContext'

// Age / gender / height / weight inputs shared by the BMI and calorie calculators.
export default function MeasurementFields({ form, errors, onChange }) {
  const { t } = useLanguage()
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <InputField label={t('common.age')} name="age" type="number" inputMode="numeric" min="2" max="120" value={form.age} onChange={onChange} error={errors.age} />
      <InputField label={t('common.gender')} name="gender" as="select" value={form.gender} onChange={onChange} error={errors.gender}>
        <option value="">{t('common.select')}</option>
        <option value="male">{t('common.male')}</option>
        <option value="female">{t('common.female')}</option>
      </InputField>
      <InputField label={t('common.height')} name="height" type="number" inputMode="decimal" step="0.1" value={form.height} onChange={onChange} error={errors.height} />
      <InputField label={t('common.weight')} name="weight" type="number" inputMode="decimal" step="0.1" value={form.weight} onChange={onChange} error={errors.weight} />
    </div>
  )
}
