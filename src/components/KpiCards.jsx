import { Users, Award, TrendingUp, BookOpen } from "lucide-react";

const items = [
  { label: "Total students", value: "06", note: "Registered records", icon: Users, tone: "blue" },
  { label: "Average CGPA", value: "8.22", note: "Across all students", icon: TrendingUp, tone: "green" },
  { label: "Top performer", value: "9.6", note: "Highest CGPA", icon: Award, tone: "purple" },
  { label: "Departments", value: "04", note: "Academic departments", icon: BookOpen, tone: "orange" }
];

export default function KpiCards() {
  return <section className="kpi-grid" aria-label="Academic summary">
    {items.map(({ label, value, note, icon: Icon, tone }) => (
      <article className="kpi-card" key={label}>
        <div className={`kpi-icon ${tone}`}><Icon size={19} /></div>
        <p>{label}</p><strong>{value}</strong><small>{note}</small>
      </article>
    ))}
  </section>;
}