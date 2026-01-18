import { useCreateBlog } from "../hooks/useBlogs"
import { useState } from "react"
import { Input } from '@/components/ui/input'
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from 'sonner'

export default function BlogForm() {
    const { mutate, isPending } = useCreateBlog()
    const [form, setForm] = useState({
        title: '',
        category: '',
        description: '',
        coverImage: '',
        content: ''
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const payload = {
            ...form,
            category: form.category.split(',').map((c) => c.trim()),
            date: new Date().toISOString()
        }

        mutate(payload, {
            onSuccess: () => {
                toast.success("Blog created successfully!")
                setForm({
                    title: '',
                    category: '',
                    description: '',
                    coverImage: '',
                    content: ''
                })
            },
            onError: () => {
                toast.error("Failed to create Blog")
            }
        })
    }
    return (
        <div className="max-w-3xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4">Create New Blog</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Blog Title"
                    required
                />
                <Input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Categories (comma seperated, e.g. FINANCE, TECH)"
                    required
                />
                <Input
                    name="coverImage"
                    value={form.coverImage}
                    onChange={handleChange}
                    placeholder="Cover Image"
                />
                <Textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Description"
                    required
                />
                <Textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    placeholder="Full Blog Content"
                    required
                    className="min-h-[200px]"
                />
                <Button type="submit" disabled={isPending}>
                    {isPending ? 'Creating...' : 'Create Blog'}
                </Button>
            </form>
        </div>
    )
}