import { Link } from "react-router-dom"

export default function Footer() {
    return (
        <footer className="bg-gray-100 border-t text-sm text-gray-700">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h2 className="text-xl font-bold text-blue-700 mb-2">CA MONK</h2>
                    <p>
                        Empowering the next generation of financial leaders with tools, community and knowledge.
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Resources</h3>
                    <ul className="space-y-1">
                        <li><Link to="/blog" className="hover:underline">Blog</Link></li>
                        <li><Link to="/webinars" className="hover:underline">Webinars</Link></li>
                        <li><Link to="/case-studies" className="hover:underline">Case Studies</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Platform</h3>
                    <ul className="space-y-1">
                        <li><Link to="/jobs" className="hover:underline">Job Board</Link></li>
                        <li><Link to="/practice" className="hover:underline">Practice</Link></li>
                        <li><Link to="/mentorship" className="hover:underline">Mentorship</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Connect</h3>
                    <ul className="space-y-1">
                        <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a></li>
                        <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Twitter</a></li>
                        <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t py-4 text-center text-xs text-gray-500 justify-between">
                <p>© 2024 CA Monk. All rights reserved.</p>
                <div className="space-x-4 mb-2">
                    <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                    <Link to="/terms-of-service" className="hover:underline">Terms of Service</Link>
                </div>
            </div>
        </footer>
    )
}