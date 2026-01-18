import { useBlogs } from '../hooks/useBlogs'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'

export default function BlogList() {
    const { data, isLoading, isError } = useBlogs()

    if (isLoading) return <div className='p-4'>Loading blogs...</div>
    if (isError) return <div className='p-4 text-red-500'>Error loading blogs.</div>

    return (
        <div className='flex flex-col gap-6 p-6 max-w-3xl mx-auto'>
            {data?.map((blog: any) => (
                <div key={blog.id} className='bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition'>
                    <div className='flex justify-between items-center mb-2'>
                        <Badge className='bg-orange-500 text-white capitalize'>{blog.category[0]}</Badge>
                        <span className='text-xs text-gray-500'>
                            {formatDistanceToNow(new Date(blog.date), { addSuffix: true })}
                        </span>
                    </div>
                    <Link to={`/blogs/${blog.id}`}>
                        <h3 className='text-xl font-bold text-blue-700 hover:underline'>{blog.title}</h3>
                    </Link>
                    <p className='text-sm text-gray-600 mt-2'>{blog.description}</p>
                </div>
            ))}
        </div>
    )
}