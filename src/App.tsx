import { lazy, Suspense, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LoadingScreen } from './components/LoadingScreen'
import { MainLayout } from './layouts/MainLayout'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const SkillsPage = lazy(() => import('./pages/SkillsPage'))
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectCaseStudyPage = lazy(() => import('./pages/ProjectCaseStudyPage'))
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'))
const ResumePage = lazy(() => import('./pages/ResumePage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function App() {
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    const timerId = window.setTimeout(() => setIsBooting(false), 1200)

    return () => window.clearTimeout(timerId)
  }, [])

  if (isBooting) {
    return <LoadingScreen />
  }

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<LoadingScreen compact />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="experience" element={<ExperiencePage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/netpulse-nms" element={<ProjectCaseStudyPage />} />
            <Route path="certifications" element={<CertificationsPage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  )
}

export default App
