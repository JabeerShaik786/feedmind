import DistributionChart from '../components/DistributionChart'
import TrendChart from '../components/TrendChart'

export default function AnalyticsPage({ distribution, aggregate }) {
  return (
    <div className="dashboard-grid">
      <div className="dashboard-stage">
        <div className="dashboard-stage-main glass">
          <DistributionChart distribution={distribution} />
        </div>
        <div className="dashboard-stage-side">
          <TrendChart aggregate={aggregate} />
        </div>
      </div>

      <div className="two-col">
        <div className="panel glass neon">
          <div className="section-head">
            <h3>AI Insights</h3>
            <p>Premium placeholder for future AI analytics.</p>
          </div>
          <div className="empty-state">Connect to real insights once backend provides analytics endpoints.</div>
        </div>
        <div className="panel glass neon">
          <div className="section-head">
            <h3>Department Heatmap</h3>
            <p>UI placeholder — will render once department breakdown endpoint is available.</p>
          </div>
          <div className="empty-state">No department breakdown data yet.</div>
        </div>
      </div>
    </div>
  )
}

