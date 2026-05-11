export default function NavBar({ page, setPage }) {
  const items = [
    ['home', 'Home'],
    ['feedback', 'Student Feedback'],
    ['dashboard', 'Live Dashboard'],
    ['alerts', 'Alerts'],
  ]

  const onNav = (key) => {
    setPage(key)
  }



  return (
    <header
      className="topbar glass"
      style={{
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <div className="brand">FeedMind</div>

          <div className="subtitle">
            AI Powered Real-Time College Feedback Intelligence Platform
          </div>
        </div>
      </div>

      <nav className="nav-pills">
        {items.map(([key, label]) => (
          <button
            key={key}
            className={page === key ? 'pill active' : 'pill'}
            onClick={() => onNav(key)}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  )
}