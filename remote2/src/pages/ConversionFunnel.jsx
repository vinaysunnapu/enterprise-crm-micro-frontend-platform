import ConversionFunnelView from "../components/ConversionFunnelView.jsx";
import { getLeadsData, getFunnelStages } from "../utils/analyticsCalculations.js";

export default function ConversionFunnel() {
  const leads = getLeadsData();
  const stages = getFunnelStages(leads);

  return (
    <div className="page-card">
      <div className="page-header">
        <div>
          <span className="eyebrow">Conversion funnel</span>
          <h1>Lead stage performance</h1>
          <p className="muted">See how leads flow from initial contact to won deals.</p>
        </div>
      </div>

      <ConversionFunnelView stages={stages} />
    </div>
  );
}
