import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SettingsPage from './pages/SettingsPage'
import Guide from './pages/Guide'
import NotFound from './pages/NotFound'
import { lazy, Suspense } from 'react'
import { hasAiKey, useSettings } from './lib/settings'
import { useT } from './i18n'
import Icon from './components/Icon'
import Logo from './components/Logo'
import LangToggle from './components/LangToggle'

// Each game is its own file, downloaded only when that game is opened.
const IslandHopping = lazy(() => import('./games/island-hopping/IslandHopping'))
const ChangeCourse = lazy(() => import('./games/change-course/ChangeCourse'))
const Dermaga = lazy(() => import('./games/dermaga/Dermaga'))
const HotSeat = lazy(() => import('./games/hot-seat/HotSeat'))
const TruthDare = lazy(() => import('./games/truth-dare/TruthDare'))
const Stowaway = lazy(() => import('./games/stowaway/Stowaway'))
const StowawayHost = lazy(() => import('./games/stowaway/Host'))
const StowawayPlayer = lazy(() => import('./games/stowaway/Player'))
const Werewolf = lazy(() => import('./games/werewolf/Werewolf'))
const WerewolfHost = lazy(() => import('./games/werewolf/Host'))
const WerewolfPlayer = lazy(() => import('./games/werewolf/Player'))
const WerewolfDisplay = lazy(() => import('./games/werewolf/Display'))

function PageLoading() {
  return (
    <div className="page center-page">
      <div className="spinner" />
    </div>
  )
}

export default function App() {
  const settings = useSettings()
  const t = useT()
  const keyMissing = !hasAiKey(settings)

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="VOYA">
          <Logo />
        </NavLink>
        <nav className="nav">
          <NavLink to="/" end aria-label={t.nav.game}>
            <Icon name="gamepad" /> <span className="nav-label">{t.nav.game}</span>
          </NavLink>
          <NavLink to="/pengaturan" aria-label={t.nav.settings}>
            <Icon name="settings" /> <span className="nav-label">{t.nav.settings}</span>
            {keyMissing && <span className="dot" title={t.nav.keyMissing} />}
          </NavLink>
          <NavLink to="/panduan" aria-label={t.nav.guide}>
            <Icon name="book" /> <span className="nav-label">{t.nav.guide}</span>
          </NavLink>
          <LangToggle />
        </nav>
      </header>

      <main className="main">
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pengaturan" element={<SettingsPage />} />
            <Route path="/panduan" element={<Guide />} />
            <Route path="/game/island-hopping" element={<IslandHopping />} />
            <Route path="/game/change-course" element={<ChangeCourse />} />
            <Route path="/game/dermaga" element={<Dermaga />} />
            <Route path="/game/hot-seat" element={<HotSeat />} />
            <Route path="/game/truth-or-dare" element={<TruthDare />} />
            <Route path="/game/penumpang-gelap" element={<Stowaway />} />
            <Route path="/game/penumpang-gelap/host" element={<StowawayHost />} />
            <Route path="/game/penumpang-gelap/main" element={<StowawayPlayer />} />
            <Route path="/game/werewolf" element={<Werewolf />} />
            <Route path="/game/werewolf/host" element={<WerewolfHost />} />
            <Route path="/game/werewolf/main" element={<WerewolfPlayer />} />
            <Route path="/game/werewolf/layar" element={<WerewolfDisplay />} />
            <Route path="/game/chain-story" element={<Navigate to="/game/island-hopping" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="footer">
        Brewed with <span className="heart">💖</span> by{' '}
        <a href="https://aruna-project.vercel.app/" target="_blank" rel="noreferrer">
          aruna-project
        </a>
      </footer>
    </div>
  )
}
