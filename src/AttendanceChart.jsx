import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { useTranslation } from "./i18n";
import chartText from "./locales/attendanceChart";
import "./AttendanceChart.css";

function getLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getWeeklyAttendance(dateLocale) {
  const data = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const dateKey = getLocalDate(date);

    let attendance;

    try {
      attendance = JSON.parse(
        localStorage.getItem(`schoolos_attendance_${dateKey}`) || "{}",
      );
    } catch {
      attendance = {};
    }

    const statuses = Object.values(attendance);

    const present = statuses.filter((status) => status === "present").length;

    const absent = statuses.filter((status) => status === "absent").length;

    data.push({
      day: new Intl.DateTimeFormat(dateLocale, {
        weekday: "short",
      }).format(date),
      present,
      absent,
    });
  }

  return data;
}

function AttendanceChart() {
  const { t, dir } = useTranslation(chartText);
  const data = getWeeklyAttendance(t.dateLocale);

  return (
    <div className="attendance-chart-card" dir={dir}>
      <div className="attendance-chart-header">
        <div>
          <h3>{t.title}</h3>
          <p>{t.subtitle}</p>
        </div>

        <span className="chart-period">{t.period}</span>
      </div>

      <div className="attendance-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 15,
              right: 10,
              left: -15,
              bottom: 5,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "#f1f5f9" }}
              contentStyle={{
                borderRadius: "10px",
                border: "1px solid #e2e8f0",
                fontFamily: "Cairo",
              }}
            />

            <Legend
              wrapperStyle={{
                fontSize: "13px",
                paddingTop: "12px",
              }}
            />

            <Bar
              dataKey="present"
              name={t.present}
              fill="#2563eb"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="absent"
              name={t.absent}
              fill="#f59e0b"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AttendanceChart;
