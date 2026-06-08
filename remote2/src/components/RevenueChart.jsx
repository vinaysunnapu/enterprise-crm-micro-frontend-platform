import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function RevenueChart({ data }) {
  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 16, right: 18, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "#a8b7e0" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#a8b7e0" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#0b1b2f", border: "1px solid rgba(255,255,255,0.12)", color: "#edf2ff" }} />
          <Line type="monotone" dataKey="revenue" stroke="#4f86ff" strokeWidth={3} dot={{ fill: "#4f86ff" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
