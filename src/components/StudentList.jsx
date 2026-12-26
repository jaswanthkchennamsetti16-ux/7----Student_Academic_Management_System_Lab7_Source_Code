import StudentCard from "./StudentCard";
import { Search } from "lucide-react";

export default function StudentList({ students, search, onSearchChange, department, onDepartmentChange, onViewDetails }) {
  return (
    <section className="list-section">
      <div className="section-heading">
        <div><p className="eyebrow">DIRECTORY</p><h2>Student records</h2><p className="section-subtitle">Browse student profiles and academic performance.</p></div>
        <span className="record-count">{students.length} records</span>
      </div>
      <div className="filters">
        <label className="search-box"><Search size={17} /><input value={search} onChange={e => onSearchChange(e.target.value)} placeholder="Search by name or register number" aria-label="Search students" /></label>
        <select value={department} onChange={e => onDepartmentChange(e.target.value)} aria-label="Filter by department">
          <option value="All">All departments</option><option value="CSE">CSE</option><option value="ECE">ECE</option><option value="IT">IT</option><option value="EEE">EEE</option>
        </select>
      </div>
      {students.length ? <div className="students-grid">
        {students.map(student => <StudentCard key={student.id} student={student} onViewDetails={onViewDetails} />)}
      </div> : <div className="empty-state">No students match your search. Try another name or department.</div>}
    </section>
  );
}