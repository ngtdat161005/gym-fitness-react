import { Routes, Route } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import PublicLayout from './layouts/PublicLayout.jsx'
import Home from './pages/Home/index.jsx'
import Contact from './pages/Contact/index.jsx'
import Login from './pages/Login/index.jsx'
import Register from './pages/Register/index.jsx'
import Classes from './pages/Classes/index.jsx'
import ClassDetails from './pages/ClassDetails/index.jsx'
import AdminSessions from './pages/Admin/Sessions/index.jsx'
import Membership from './pages/Membership/index.jsx'
import MyMembership from './pages/MyMembership/index.jsx'
import MyBookings from './pages/MyBookings/index.jsx'
import Profile from './pages/Profile/index.jsx'
import RequireAuth from './components/RequireAuth/RequireAuth.jsx'
import ScheduleProvider from './context/ScheduleProvider.jsx'
function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes/:id" element={<ClassDetails />} />
        <Route element={<RequireAuth role="admin" />}>
          <Route path="/admin/sessions" element={
            <ScheduleProvider>
              <AdminSessions />
            </ScheduleProvider>
          } />
        </Route>
        <Route element={<RequireAuth />}>
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route element={<RequireAuth role="member" />}>
          <Route path="/my-membership" element={<MyMembership />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Route>
        <Route path="/membership" element={<Membership />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <Typography component="h1" sx={{ p: 4 }}>
              Page not found
            </Typography>
          }
        />
      </Route>
    </Routes>
  )
}

export default App