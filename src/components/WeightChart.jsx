import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useLanguage } from '../context/LanguageContext'

// Line chart of weight records (sorted oldest to newest). Kept LTR so time runs left to right.
export default function WeightChart({ weights, height = 280 }) {
  const { t, formatDate, formatNumber } = useLanguage()
  const data = weights.map((w) => ({ id: w.id, weight: w.weight, date: w.date }))

  return (
    <div dir="ltr" style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="date" tickFormatter={(d) => formatDate(d, { month: 'short', day: 'numeric' })} tick={{ fontSize: 12, fill: '#718096' }} tickLine={false} axisLine={false} minTickGap={24} />
          <YAxis domain={['dataMin - 2', 'dataMax + 2']} tickFormatter={(v) => formatNumber(Math.round(v))} tick={{ fontSize: 12, fill: '#718096' }} tickLine={false} axisLine={false} width={44} />
          <Tooltip
            formatter={(value) => [`${formatNumber(value)} ${t('common.kg')}`, t('common.weight')]}
            labelFormatter={(d) => formatDate(d)}
            contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', boxShadow: '0 8px 30px rgba(38,50,56,0.08)' }}
          />
          <Line type="monotone" dataKey="weight" stroke="#2E9D69" strokeWidth={3} dot={{ r: 4, fill: '#2E9D69', strokeWidth: 0 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
