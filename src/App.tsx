import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import NotFoundPage from './components/NotFoundPage'
import CourseListPage from './features/courses/CourseListPage'
import CourseDetailPage from './features/courses/CourseDetailPage'
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import GuestRoute from './features/auth/GuestRoute'
import ProtectedRoute from './features/auth/ProtectedRoute'
import MyCoursesPage from './features/learning/MyCoursesPage'
import LearnPage from './features/learning/LearnPage'
import TeacherDashboard from './features/teacher/TeacherDashboard'
import CreateCoursePage from './features/teacher/CreateCoursePage'
import ManageCoursePage from './features/teacher/ManageCoursePage'
import AdminDashboard from './features/admin/AdminDashboard'

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<CourseListPage />} />
                <Route path="courses/:id" element={<CourseDetailPage />} />

                <Route element={<GuestRoute />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                </Route>

                <Route element={<ProtectedRoute />}>
                    <Route path="learn/:courseId" element={<LearnPage />} />
                </Route>

                <Route element={<ProtectedRoute roles={['STUDENT']} />}>
                    <Route path="my-courses" element={<MyCoursesPage />} />
                </Route>

                <Route element={<ProtectedRoute roles={['TEACHER']} />}>
                    <Route path="teacher" element={<TeacherDashboard />} />
                    <Route path="teacher/courses/new" element={<CreateCoursePage />} />
                    <Route path="teacher/courses/:id" element={<ManageCoursePage />} />
                </Route>

                <Route element={<ProtectedRoute roles={['ADMIN']} />}>
                    <Route path="admin" element={<AdminDashboard />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default App