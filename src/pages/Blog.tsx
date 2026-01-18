import BlogDetails from "@/components/BlogDetails";
import BlogList from "@/components/BlogList";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function Blog() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <h1 className="text-5xl font-bold text-black-700">CA Monk Blog</h1>
            <div className="bg-gray-50 border-t text-center py-2 text-sm text-gray-500">
                <p>Stay updated with the latest trends in finance, accounting, and career growth.</p>
            </div>
            <main className="flex-grow">
                <section className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-6 gap-6">
                    <aside
                        className="md:col-span-2 overflow-y-auto max-h-[calc(120vh-50px)] pr-2"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        <div className="hide-scrollbar">
                            <BlogList />
                        </div>
                    </aside>
                    <article className="md:col-span-4">
                        <BlogDetails />
                    </article>
                </section>
            </main>

            <Footer />
        </div>
    )
}