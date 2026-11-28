import { Routes, Route } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import PublicLayout from './layouts/PublicLayout.jsx'
import Home from './pages/Home/index.jsx'
import Membership from './pages/Membership/index.jsx'
import Classes from './pages/Classes/index.jsx'
import ClassDetails from './pages/ClassDetails/index.jsx'
import Login from './pages/Login/index.jsx'
import Register from './pages/Register/index.jsx'
import Contact from './pages/Contact/index.jsx'
function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes/:id" element={<ClassDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Typography component="h1" sx={{ p: 4 }}>Page not found</Typography>} />
      </Route>
    </Routes>
  )
}

export default App
