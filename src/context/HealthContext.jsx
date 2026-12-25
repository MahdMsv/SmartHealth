import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import { useAuth } from './AuthContext'
import { generateId } from '../utils/id'

const HealthContext = createContext(null)

const EMPTY_DATA = {
  profile: { age: '', gender: '', height: '', goal: '' },
  bmiRecords: [],
  calorieRecords: [],
  weights: [],
  activity: [],
}

// Accepts stored data only if it has the expected shape.
const isValidData = (v) =>
  v && typeof v === 'object' && v.profile && typeof v.profile === 'object' &&
  ['bmiRecords', 'calorieRecords', 'weights', 'activity'].every((k) => Array.isArray(v[k]))

const now = () => new Date().toISOString()
const addActivity = (prev, type, meta = {}) => [{ id: generateId(), type, meta, at: now() }, ...prev.activity].slice(0, 20)

/*
 * Each user has their own storage key (sh_data_<userId>).
 * The provider is mounted with key={user.id} so it reloads when users switch.
 */
export function HealthProvider({ children }) {
  const { user } = useAuth()
  const storageKey = `sh_data_${user ? user.id : 'guest'}`
  const [data, setData] = useLocalStorage(storageKey, EMPTY_DATA, isValidData)

  const updateProfile = (changes, silent = false) =>
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...changes },
      activity: silent ? prev.activity : addActivity(prev, 'profile'),
    }))

  const setGoal = (goal) =>
    setData((prev) => ({ ...prev, profile: { ...prev.profile, goal }, activity: addActivity(prev, 'goal', { goal }) }))

  const addWeight = ({ weight, date }) =>
    setData((prev) => ({
      ...prev,
      weights: [...prev.weights, { id: generateId(), weight: Number(weight), date, createdAt: now() }],
      activity: addActivity(prev, 'weight', { value: Number(weight) }),
    }))

  const deleteWeight = (id) => setData((prev) => ({ ...prev, weights: prev.weights.filter((w) => w.id !== id) }))

  // Saving a BMI result also updates the profile basics and logs the weight.
  const saveBmi = ({ age, gender, height, weight, bmi, category }) =>
    setData((prev) => {
      const date = new Date().toISOString().slice(0, 10)
      return {
        ...prev,
        profile: { ...prev.profile, age, gender, height },
        bmiRecords: [{ id: generateId(), date, age, gender, height, weight, bmi, category }, ...prev.bmiRecords],
        weights: [...prev.weights, { id: generateId(), weight, date, createdAt: now() }],
        activity: addActivity(prev, 'bmi', { value: bmi }),
      }
    })

  const saveCalories = ({ age, gender, height, weight, activityLevel, bmr, tdee }) =>
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, age, gender, height },
      calorieRecords: [{ id: generateId(), date: new Date().toISOString().slice(0, 10), age, gender, height, weight, activityLevel, bmr, tdee }, ...prev.calorieRecords],
      activity: addActivity(prev, 'calorie', { value: tdee }),
    }))

  const clearHealthData = () => setData(EMPTY_DATA)

  // Derived values (sorted by date, oldest first, for charts).
  const derived = useMemo(() => {
    const weights = [...data.weights].sort((a, b) => (a.date === b.date ? a.createdAt.localeCompare(b.createdAt) : a.date.localeCompare(b.date)))
    const first = weights[0]
    const latest = weights[weights.length - 1]
    return {
      weights,
      latestWeight: latest || null,
      firstWeight: first || null,
      weightChange: first && latest ? Math.round((latest.weight - first.weight) * 10) / 10 : null,
      latestBmi: data.bmiRecords[0] || null,
      latestCalories: data.calorieRecords[0] || null,
    }
  }, [data])

  const value = {
    profile: data.profile,
    bmiRecords: data.bmiRecords,
    calorieRecords: data.calorieRecords,
    activity: data.activity,
    ...derived,
    updateProfile, setGoal, addWeight, deleteWeight, saveBmi, saveCalories, clearHealthData,
  }
  return <HealthContext.Provider value={value}>{children}</HealthContext.Provider>
}

export const useHealth = () => useContext(HealthContext)
