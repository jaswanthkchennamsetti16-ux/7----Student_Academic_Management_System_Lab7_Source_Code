import { GraduationCap, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-icon"><GraduationCap size={22} /></div>
        <div>
          <strong>Campus<span>Hub</span></strong>
          <small>ACADEMIC PORTAL</small>
        </div>
      </div>
      <div className="topbar-right">
        <span className="semester">2026–27 · EVEN SEMESTER</span>
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button>
        <div className="avatar" aria-label="Faculty profile">F</div>
      </div>
    </header>
  );
}