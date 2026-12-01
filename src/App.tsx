import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './components/Shell'
import { GamePage } from './features/investigation/GamePage'
import { GameProvider } from './features/investigation/GameProvider'
import { GameReviewPage } from './features/investigation/GameHistory'
import { LearningProvider } from './features/investigation/LearningProvider'
import { HistoryPage, HistoryReviewPage } from './features/investigation/HistoryPage'
import { CreditsPage } from './pages/CreditsPage'
import { LandingPage } from './pages/LandingPage'
import { HomePage, MaterialsPage, MaterialPage, AboutPage, NotFoundPage } from './pages/Pages'

export function App() {
  return <LearningProvider><GameProvider><Routes><Route path="/" element={<LandingPage />} /><Route element={<Shell />}><Route path="beranda" element={<HomePage />} /><Route path="materi" element={<MaterialsPage />} /><Route path="materi/:slug" element={<MaterialPage />} /><Route path="penyelidikan" element={<GamePage />} />{['latihan','sesi','pesisir'].map(path => <Route key={path} path={`penyelidikan/${path}`} element={<Navigate to="/penyelidikan" replace />} />)}<Route path="progres" element={<HistoryPage />} /><Route path="progres/permainan/:id" element={<GameReviewPage />} /><Route path="progres/permainan/:id/tantangan/:challenge" element={<GameReviewPage />} /><Route path="progres/:id" element={<HistoryReviewPage />} /><Route path="progres/:id/kasus/:caseId" element={<HistoryReviewPage />} /><Route path="tentang" element={<AboutPage />} /><Route path="kredit" element={<CreditsPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></GameProvider></LearningProvider>
}
