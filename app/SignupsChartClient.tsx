"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface SignupsChartClientProps {
  data: { week: string; signups: number }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rally-card px-4 py-3 shadow-xl">
        <p className="text-text-secondary text-xs mb-1">Week of {label}</p>
        <p className="text-accent font-bold text-lg">{payload[0].value}</p>
        <p className="text-text-muted text-xs">signups</p>
      </div>
    );
  }
  return null;
};

export function SignupsChartClient({ data }: SignupsChartClientProps) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} barCategoryGap="30%" barGap={4}>
        <defs>
          <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14D9A0" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#14D9A0" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(255,255,255,0.04)"
          vertical={false}
        />
        <XAxis
          dataKey="week"
          tick={{ fill: "#8BA89A", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#8BA89A", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
          width={28}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(20,217,160,0.05)" }} />
        <Bar
          dataKey="signups"
          fill="url(#tealGradient)"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
