import axios from 'axios'

const API_URL = 'http://localhost:3001'

export const fetchBlogs = async () => {
    const res = await axios.get(`${API_URL}/blogs`)
    return res.data
}

export const fetchBlogById = async (id: string) => {
    const res = await axios.get(`${API_URL}/blogs/${id}`)
    return res.data
}

export const createBlog = async (newBlog: any) => {
    const res = await axios.post(`${API_URL}/blogs`, newBlog)
    return res.data
}