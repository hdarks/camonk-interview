import { useParams } from 'react-router-dom'
import { useBlog } from '../hooks/useBlogs'
import { format } from 'date-fns'
import { Button } from './ui/button'

export default function BlogDetails() {
    const { id } = useParams()
    const { data, isLoading, isError } = useBlog(id!)

    if (isLoading) return <div className='p-4'>Loading blog...</div>
    if (isError) return <div className='p-4 text-red-500'>Error loading blog.</div>

    const formattedDate = format(new Date(data.date), 'PPP')
    const primaryCategory = Array.isArray(data.category) ? data.category[0] : data.category

    return (
        <div className='space-y-6'>
            {data.coverImage && (
                <img src={data.coverImage} alt='Blog Cover' className='w-full h-64 object-cover rounded-md shadow' />
            )}
            <div className='flex flex-col items-start gap-2 mt-4'>
                <div className='text-sm text-gray-500 font-medium'>
                    <span className='text-blue-500'>{primaryCategory}</span> • {data.readTime}
                </div>
                <h1 className='text-3xl font-bold text-black-700'>{data.title}</h1>
                <Button variant="outline" className='text-sm'>Share Article</Button>
            </div>

            <div className='flex flex-wrap gap-3 items-center mt-4'>
                {Array.isArray(data.category) ? (
                    data.category.map((cat: string, idx: number) => (
                        <div key={idx} className='px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium'>{cat}</div>
                    ))
                ) : (
                    <div className='px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium'>{data.category}</div>
                )}
                {data.readTime && (
                    <div className='px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium'>Read Time: {data.readTime}</div>
                )}
                <div className='px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium'>Date: {formattedDate}</div>
            </div>
            <div className='prose prose-green max-w-none'>{data.content}</div>

            {data.author && (
                <div className='mt-6 text-sm text-gray-500'>
                    Written by <span className='font-medium'>{data.author}</span>
                </div>
            )}
        </div>
    )
}