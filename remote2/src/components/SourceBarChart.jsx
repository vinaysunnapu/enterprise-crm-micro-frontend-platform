import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function SourceBarChart({ data }) {
  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 16, right: 24, left: 0, bottom: 0 }}>
          <XAxis dataKey="name" tick={{ fill: "#b8c5eb" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#b8c5eb" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ background: "#0b1b2f", border: "1px solid rgba(255,255,255,0.12)", color: "#edf2ff" }} />
          <Bar dataKey="value" fill="#4f86ff" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
