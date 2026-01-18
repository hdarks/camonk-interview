import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card'
import { formatDistanceToNow } from 'date-fns'

interface BlogCardProps {
    blog: {
        id: string
        title: string
        category: string[]
        description: string
        date: string
        coverImage?: string
        tag?: string
    }
}

export default function BlogCard({ blog }: BlogCardProps) {
    return (
        <Card className="hover:shadow-md transition">
            {blog.coverImage && (
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-48 object-cover rounded-t-md"
                />
            )}

            <CardHeader className="flex justify-between items-center">
                <div className="flex gap-2 flex-wrap">
                    {blog.category.map((cat, idx) => (
                        <Badge key={idx} className="bg-orange-500 text-white capitalize">{cat}</Badge>
                    ))}
                    {blog.tag && (
                        <Badge className="bg-blue-100 text-blue-600 capitalize">{blog.tag}</Badge>
                    )}
                </div>
                <span className="text-xs text-gray-500">
                    {formatDistanceToNow(new Date(blog.date), { addSuffix: true })}
                </span>
            </CardHeader>

            <CardContent>
                <Link to={`/blogs/${blog.id}`}>
                    <h3 className="text-xl font-bold text-blue-700 hover:underline">{blog.title}</h3>
                </Link>
                <p className="text-sm text-gray-600 mt-2">{blog.description}</p>
            </CardContent>

            <CardFooter>
                <Link to={`/blogs/${blog.id}`} className="text-sm text-blue-500 hover:underline">
                    Read More →
                </Link>
            </CardFooter>
        </Card>
    )
}