import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

const data = [
  { name: "Mon", sessions: 0 },
  { name: "Tue", sessions: 0 },
  { name: "Wed", sessions: 0 },
  { name: "Thu", sessions: 0 },
  { name: "Fri", sessions: 0 },
  { name: "Sat", sessions: 0 },
  { name: "Sun", sessions: 0 },
]

export default function ChatbotChart() {
  return (
    <div className="chart-box">
      <h3>Sessions Overview</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sessions"
            stroke="#22c55e"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
