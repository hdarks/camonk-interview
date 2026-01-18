import BlogForm from "@/components/BlogForm";
import BlogList from "@/components/BlogList";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <main className="flex-grow">
                <div className="bg-gray-50 border-t text-center py-2 text-sm text-gray-500">
                    <h1 className="text-5xl font-bold text-black-700">CA Monk Blog</h1>
                    Stay updated with the latest trends in finance, accounting, and career growth.
                </div>
                <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-7 gap-6">
                    <aside className="md:col-span-2 overflow-y-auto max-h-[calc(120vh-50px)] pr-2">
                        <BlogList />
                    </aside>
                    <article className="md:col-span-5">
                        <BlogForm />
                    </article>
                </section>
            </main>

            <Footer />
        </div>
    )
}