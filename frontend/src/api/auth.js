import api from './client'

export const signIn = (body) => api.post('/auth/sign-in', body).then((r) => r.data.data)
export const signUp = (body) => api.post('/auth/sign-up', body).then((r) => r.data)
export const getCurrentUser = () => api.get('/auth/current-user').then((r) => r.data)
