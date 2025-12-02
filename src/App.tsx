import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Story from './pages/Story'
import Explorer from './pages/Explorer'
import Gallery from './pages/Gallery'
import Home from './pages/Home'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/story" element={<Story />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </Layout>
  )
}

export default App
