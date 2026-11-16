import { Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { HomePage, MaterialsPage, MaterialPage, InvestigationPage, AboutPage, NotFoundPage } from './pages/Pages'

export function App() {
  return <Routes><Route element={<Shell />}><Route index element={<HomePage />} /><Route path="materi" element={<MaterialsPage />} /><Route path="materi/:slug" element={<MaterialPage />} /><Route path="penyelidikan" element={<InvestigationPage />} /><Route path="tentang" element={<AboutPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes>
}
