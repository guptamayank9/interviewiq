import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;

  return (
    <div className="rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm">
      <p className="font-medium">{p.role}</p>
      <p className="text-white/50">{p.date}</p>
      <p className="mt-1 text-brand-light">Score: {p.score}/100</p>
    </div>
  );
};

const ScoreChart = ({ data }) => {
  const chartData = data.map((d, i) => ({
    name: `#${i + 1}`,
    score: d.score,
    role: d.role,
    date: new Date(d.date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
    }),
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 16, bottom: 0, left: -20 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis
            dataKey="name"
            stroke="rgba(255,255,255,0.4)"
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            stroke="rgba(255,255,255,0.4)"
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: "rgba(255,255,255,0.15)" }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#9b82ff"
            strokeWidth={3}
            dot={{ r: 5, fill: "#9b82ff", strokeWidth: 0 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;