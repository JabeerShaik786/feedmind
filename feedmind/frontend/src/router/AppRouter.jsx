import { useMemo } from 'react'
import NavBar from '../components/NavBar'
import HomePage from '../pages/HomePage'
import FeedbackPage from '../pages/FeedbackPage'
import DashboardPage from '../pages/DashboardPage'
import AlertsPage from '../pages/AlertsPage'

export default function AppRouter({ adminConnected, healthStatus, summary, dataHandlers }) {
  const [page, setPage] = dataHandlers?.pageState ?? [undefined, () => {}]

  const pages = useMemo(
    () => ({
      home: <HomePage summary={summary} />,
      feedback: <FeedbackPage onSubmit={dataHandlers.onSubmitFeedback} />,
      dashboard: <DashboardPage {...dataHandlers.adminPayload} />,
      alerts: <AlertsPage alerts={dataHandlers.adminPayload.alerts} />,

    }),
    [summary, dataHandlers, setPage]
  )

  // default to home if not set
  const active = page ?? 'home'

  return (
    <div className="app-shell">
      <div className="ambient-glow" aria-hidden="true">
        <div className="blob blue" />
        <div className="blob pink" />
        <div className="blob purple" />
      </div>

      <div className="app-layout">
        <NavBar page={active} setPage={setPage} />
        <div className="content-area">{pages[active]}</div>
      </div>
    </div>
  )
}



