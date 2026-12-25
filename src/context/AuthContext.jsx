import { createContext, useContext, useMemo } from 'react'
import bcrypt from 'bcryptjs'
import useLocalStorage from '../hooks/useLocalStorage'
import { generateId } from '../utils/id'

/*
 * EDUCATIONAL AUTHENTICATION ONLY.
 * Accounts live in LocalStorage and passwords are hashed in the browser with
 * bcrypt. Client-side hashing does NOT make this secure: anyone with access to
 * the browser can read or edit the stored data. A real app needs a server.
 */
const AuthContext = createContext(null)

const USERS_KEY = 'sh_users'
const SESSION_KEY = 'sh_session'

const isUserList = (v) => Array.isArray(v) && v.every((u) => u && typeof u.id === 'string' && typeof u.email === 'string' && typeof u.passwordHash === 'string')
const isSession = (v) => v === null || typeof v === 'string'

export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage(USERS_KEY, [], isUserList)
  const [sessionId, setSessionId] = useLocalStorage(SESSION_KEY, null, isSession)

  const user = useMemo(() => users.find((u) => u.id === sessionId) || null, [users, sessionId])
  const normalize = (email) => email.trim().toLowerCase()

  const register = async ({ name, email, password }) => {
    const cleanEmail = normalize(email)
    if (users.some((u) => u.email === cleanEmail)) return { ok: false, error: 'errors.emailExists' }
    const passwordHash = await bcrypt.hash(password, 10)
    const newUser = { id: generateId(), name: name.trim(), email: cleanEmail, passwordHash, createdAt: new Date().toISOString() }
    setUsers((prev) => [...prev, newUser])
    setSessionId(newUser.id)
    return { ok: true }
  }

  const login = async ({ email, password }) => {
    const found = users.find((u) => u.email === normalize(email))
    const match = found ? await bcrypt.compare(password, found.passwordHash) : false
    if (!match) return { ok: false, error: 'errors.invalidCredentials' }
    setSessionId(found.id)
    return { ok: true }
  }

  const logout = () => setSessionId(null)

  // Updates name/email, rejecting emails used by another account.
  const updateAccount = ({ name, email }) => {
    const cleanEmail = normalize(email)
    if (users.some((u) => u.email === cleanEmail && u.id !== user.id)) return { ok: false, error: 'errors.emailExists' }
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, name: name.trim(), email: cleanEmail } : u)))
    return { ok: true }
  }

  const changePassword = async ({ current, next }) => {
    const match = await bcrypt.compare(current, user.passwordHash)
    if (!match) return { ok: false, error: 'errors.currentPassword' }
    const passwordHash = await bcrypt.hash(next, 10)
    setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, passwordHash } : u)))
    return { ok: true }
  }

  // Removes every Smart Health key (except language) and reloads the app.
  const resetAllData = () => {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('sh_') && k !== 'sh_lang')
      .forEach((k) => localStorage.removeItem(k))
    window.location.assign('/')
  }

  const value = { user, register, login, logout, updateAccount, changePassword, resetAllData }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
