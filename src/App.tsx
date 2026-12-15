import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import NotFoundPage from './components/NotFoundPage'
import CourseListPage from './features/courses/CourseListPage'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import GuestRoute from './features/auth/GuestRoute'
import ProtectedRoute from './features/auth/ProtectedRoute'
import MyCoursesPage from './features/learning/MyCoursesPage'
import TeacherDashboard from './features/teacher/TeacherDashboard'
import AdminDashboard from './features/admin/AdminDashboard'

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {/* Hamı üçün açıq */}
                <Route index element={<CourseListPage />} />

                {/* Yalnız qonaqlar (login olmayanlar) */}
                <Route element={<GuestRoute />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                </Route>

                {/* Yalnız STUDENT */}
                <Route element={<ProtectedRoute roles={['STUDENT']} />}>
                    <Route path="my-courses" element={<MyCoursesPage />} />
                </Route>

                {/* Yalnız TEACHER */}
                <Route element={<ProtectedRoute roles={['TEACHER']} />}>
                    <Route path="teacher" element={<TeacherDashboard />} />
                </Route>

                {/* Yalnız ADMIN */}
                <Route element={<ProtectedRoute roles={['ADMIN']} />}>
                    <Route path="admin" element={<AdminDashboard />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default App