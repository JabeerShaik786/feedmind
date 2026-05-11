# TODO

- [ ] Remove frontend authentication flow (LoginPage, role shell, protected routes, auth state, localStorage token logic) from routing
- [ ] Replace App.jsx to directly render app flow without login
- [ ] Implement internal page navigation using setPage('home'|'feedback'|'dashboard'|'alerts')
- [ ] Update Navbar to premium glassmorphism SaaS style and correct navigation
- [ ] Redesign pages: HomePage hero + sentiment summary + metric cards + CTA buttons + glowing background
- [ ] Ensure FeedbackPage uses futuristic glass form and faculty dropdown is dynamic (department→year→section)
- [ ] Ensure DashboardPage shows existing charts + websocket live feed (no auth gating)
- [ ] Ensure AlertsPage shows timeline/cards (no auth gating)
- [ ] Rewrite styles in App.css (or styles.css if required) and remove/avoid any login UI CSS usage
- [ ] Run frontend build/dev test commands to confirm no login route appears and navigation works

