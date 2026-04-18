import api from '../lib/api'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

export const getReplies = async (threadId: number) => {
    const res = await api.get(`/reply?thread_id=${threadId}`, { headers: authHeader() });
    return res.data.data.replies
}

export const createReply = async (threadId: number, content: string, image?: File) => {
    const formData = new FormData();
    formData.append('content', content);
    if (image) formData.append('image', image);
    const res = await api.post(`/reply?thread_id=${threadId}`, formData, { headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' } });
    return res.data.data.reply
}