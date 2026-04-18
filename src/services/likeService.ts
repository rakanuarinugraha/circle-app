import api from '../lib/api'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

export const toggleLike = async (threadId: number) => {
    const res = await api.post('/like', { thread_id: threadId }, { headers: authHeader() });
    return res.data
}