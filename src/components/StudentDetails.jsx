import { Mail, GraduationCap, Hash, Building2, X } from "lucide-react";

export default function StudentDetails({ student, onClose }) {
  if (!student) return null;
  return (
    <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-description">
        <button className="modal-close" onClick={onClose} aria-label="Close student details"><X size={19} /></button>
        <div className="modal-profile">
          <div className="student-avatar large">{student.name.split(" ").map(p => p[0]).slice(0, 2).join("")}</div>
          <p className="eyebrow">STUDENT PROFILE</p>
          <h2 id="modal-title">{student.name}</h2>
          <span className={`status-pill ${student.status.toLowerCase().replaceAll(" ", "-")}`}>{student.status}</span>
        </div>
        <p id="modal-description" className="modal-description">Academic and registration information for this student.</p>
        <div className="detail-list">
          <div><Hash /><span>Register number</span><strong>{student.registerNumber}</strong></div>
          <div><Building2 /><span>Department</span><strong>{student.department}</strong></div>
          <div><GraduationCap /><span>Year of study</span><strong>{student.year}</strong></div>
          <div><Mail /><span>Email</span><strong>{student.email}</strong></div>
        </div>
        <div className="modal-cgpa"><span>Academic performance</span><strong>{student.cgpa.toFixed(1)} <small>/ 10 CGPA</small></strong></div>
        <button className="primary-button full-width" onClick={onClose}>Close profile</button>
      </section>
    </div>
  );
}