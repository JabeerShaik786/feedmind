import { useEffect, useState } from 'react'

export default function NotificationsPage({ alerts }) {
  const [unreadOnly, setUnreadOnly] = useState(false)
  const normalized = alerts ?? []

  useEffect(() => {
    // placeholder for real-time notifications later
  }, [])

  const items = normalized
    .filter((a) => !unreadOnly || a?.unread)
    .slice(0, 30)

  return (
    <section className="panel glass neon">
      <div className="section-head">
        <h3>Notifications</h3>
        <p>Real-time critical sentiment warnings and AI recommendations.</p>
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
        <label style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input type="checkbox" checked={unreadOnly} onChange={(e) => setUnreadOnly(e.target.checked)} />
          Unread only
        </label>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">No notifications yet.</div>
      ) : (
        <div className="alerts-list">
          {items.map((a, idx) => (
            <article key={a?.id ?? idx} className="alert-item glass">
              <div className="feed-row">
                <strong>{a?.alert_type ?? 'Alert'}</strong>
                <span className={`sentiment ${String(a?.alert_type ?? '').toLowerCase().includes('negative') ? 'negative' : 'neutral'}`}>
                  {a?.severity ?? 'info'}
                </span>
              </div>
              <p>{a?.details ? JSON.stringify(a.details) : JSON.stringify(a)}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

