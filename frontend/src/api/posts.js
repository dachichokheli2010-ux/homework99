import api from './client'

export const getPosts = () => api.get('/posts').then((r) => r.data)
export const createPost = (body) => api.post('/posts', body).then((r) => r.data)
export const updatePost = (id, body) => api.put(`/posts/${id}`, body).then((r) => r.data)
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data)
