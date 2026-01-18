import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export default function Navbar() {
    return (
        <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 py3 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <h1 className="text-2xl font-bold text-blue-700">CA Monk Blog</h1>
                    <nav className="hidden md:flex gap-6 text-am text-gray-600">
                        <Link to="/tools" className="hover:text-blue-600">Tools</Link>
                        <Link to="/practice" className="hover:text-blue-600">Practice</Link>
                        <Link to="/events" className="hover:text-blue-600">Events</Link>
                        <Link to="/jobs" className="hover:text-blue-600">Jobs</Link>
                        <Link to="/points" className="hover:text-blue-600">Points</Link>
                    </nav>
                </div>

                <Button variant="outline">Profile</Button>
            </div>
        </header>
    )
}