import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Header from "./components/Header";
import KpiCards from "./components/KpiCards";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import { initialStudents } from "./data/students";

export default function App() {
  const [students] = useState(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const filteredStudents = useMemo(() => students.filter(student => {
    const query = search.trim().toLowerCase();
    const matchesSearch = student.name.toLowerCase().includes(query) || student.registerNumber.toLowerCase().includes(query);
    const matchesDepartment = department === "All" || student.department === department;
    return matchesSearch && matchesDepartment;
  }), [students, search, department]);

  useEffect(() => {
    if (!selectedStudent) return undefined;
    const handleKeyDown = event => {
      if (event.key === "Escape") setSelectedStudent(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [selectedStudent]);

  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <section className="welcome-row">
          <div><p className="eyebrow">FACULTY WORKSPACE</p><h1>Student overview</h1><p>Manage student information and monitor academic progress.</p></div>
          <div className="welcome-badge"><span className="online-dot" /> Academic session active <ArrowUpRight size={15} /></div>
        </section>
        <KpiCards />
        <StudentList students={filteredStudents} search={search} onSearchChange={setSearch} department={department} onDepartmentChange={setDepartment} onViewDetails={setSelectedStudent} />
      </main>
      <footer>© 2026 CampusHub · Student Academic Management System</footer>
      <StudentDetails student={selectedStudent} onClose={() => setSelectedStudent(null)} />
    </div>
  );
}