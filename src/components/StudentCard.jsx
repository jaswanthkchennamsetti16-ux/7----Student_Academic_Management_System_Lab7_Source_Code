import { Eye, Mail } from "lucide-react";

export default function StudentCard({ student, onViewDetails }) {
  const initials = student.name.split(" ").map(part => part[0]).slice(0, 2).join("");
  const statusClass = student.status.toLowerCase().replaceAll(" ", "-");
  return (
    <article className="student-card">
      <div className="student-card-top">
        <div className="student-avatar">{initials}</div>
        <span className={`status-pill ${statusClass}`}>{student.status}</span>
      </div>
      <h3>{student.name}</h3>
      <p className="reg-number">REG. NO. {student.registerNumber}</p>
      <div className="student-meta">
        <span>{student.department}</span><span>{student.year}</span>
      </div>
      <div className="cgpa-row"><span>Current CGPA</span><strong>{student.cgpa.toFixed(1)}<small>/10</small></strong></div>
      <div className="progress-track"><span style={{ width: `${student.cgpa * 10}%` }} /></div>
      <div className="card-actions">
        <a href={`mailto:${student.email}`} aria-label={`Email ${student.name}`}><Mail size={16} /> Email</a>
        <button onClick={() => onViewDetails(student)}><Eye size={16} /> View profile</button>
      </div>
    </article>
  );
}