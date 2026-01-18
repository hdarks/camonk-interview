import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import BlogForm from './components/BlogForm'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/blogs/:id' element={<Blog />} />
      <Route path='/create' element={<BlogForm />} />
    </Routes>
  )
}

export default App
