import { Routes, Route } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import PublicLayout from './layouts/PublicLayout.jsx'
import Home from './pages/Home/index.jsx'
function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Typography component="h1" sx={{ p: 4 }}>Page not found</Typography>} />
      </Route>
    </Routes>
  )
}

export default App
