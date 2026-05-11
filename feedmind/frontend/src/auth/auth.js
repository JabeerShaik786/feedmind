export function getStoredRole() {
  return localStorage.getItem('role')
}

export function setRole(role, data = {}) {
  localStorage.setItem('role', role)
  // if data is passed (student login), persist it under user
  if (data && typeof data === 'object' && Object.keys(data).length > 0) {
    localStorage.setItem('user', JSON.stringify(data))
  }
}


export function clearAuth() {
  localStorage.removeItem('role')
  localStorage.removeItem('user')
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('user'))
  } catch {
    return null
  }
}

