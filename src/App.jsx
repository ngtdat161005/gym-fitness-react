import { Routes, Route, Navigate } from 'react-router-dom'
import Typography from '@mui/material/Typography'
import PublicLayout from './layouts/PublicLayout.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import AdminMembers from './pages/Admin/Members/index.jsx'
import AdminTrainers from './pages/Admin/Trainers/index.jsx'
import Home from './pages/Home/index.jsx'
import Contact from './pages/Contact/index.jsx'
import Login from './pages/Login/index.jsx'
import Register from './pages/Register/index.jsx'
import Classes from './pages/Classes/index.jsx'
import ClassDetails from './pages/ClassDetails/index.jsx'
import AdminClasses from './pages/Admin/Classes/index.jsx'
import Membership from './pages/Membership/index.jsx'
import MyMembership from './pages/MyMembership/index.jsx'
import MyBookings from './pages/MyBookings/index.jsx'
import Profile from './pages/Profile/index.jsx'
import RequireAuth from './components/RequireAuth/RequireAuth.jsx'
import ScheduleProvider from './context/ScheduleProvider.jsx'
function App() {
  return (
    <Routes>
      <Route element={<RequireAuth role="admin" />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<Navigate to="/admin/classes" replace />} />
          <Route path="/admin/classes" element={<ScheduleProvider><AdminClasses /></ScheduleProvider>} />
          <Route path="/admin/members" element={<AdminMembers />} />
          <Route path="/admin/trainers" element={<AdminTrainers />} />
          <Route path="/admin/sessions" element={<Navigate to="/admin/classes?tab=schedule" replace />} />
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes/:id" element={<ClassDetails />} />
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