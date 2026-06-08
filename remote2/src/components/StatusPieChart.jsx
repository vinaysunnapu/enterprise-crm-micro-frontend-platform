import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#4f86ff", "#34d399", "#fbbf24", "#f97316", "#ef4444", "#c084fc"];

export default function StatusPieChart({ data }) {
  return (
    <div className="chart-card">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={4}>
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={{ background: "#0b1b2f", border: "1px solid rgba(255,255,255,0.12)", color: "#edf2ff" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
