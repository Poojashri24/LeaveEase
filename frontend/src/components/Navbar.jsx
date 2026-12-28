
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Users,
  Settings,
  ShieldCheck,
  ChevronDown,
  LogOut
} from "lucide-react";

function Navbar({ role, setRole }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <CalendarDays size={23} />
        </div>

        <div>
          <h2>LeaveEase</h2>
          <span>HR MANAGEMENT</span>
        </div>
      </div>

      <div className="sidebar-workspace">
        <div className="workspace-avatar">L</div>

        <div className="workspace-info">
          <strong>LeaveEase Workspace</strong>
          <span>Management Portal</span>
        </div>

        <ChevronDown size={16} />
      </div>

      <div className="sidebar-label">MAIN MENU</div>

      <nav className="sidebar-navigation">
        <div className="sidebar-item active">
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </div>

        {role === "Employee" ? (
          <>
            <div className="sidebar-item">
              <CalendarDays size={19} />
              <span>Apply for Leave</span>
            </div>

            <div className="sidebar-item">
              <ClipboardList size={19} />
              <span>My Leave Requests</span>
            </div>
          </>
        ) : (
          <>
            <div className="sidebar-item">
              <Users size={19} />
              <span>Employee Requests</span>
            </div>

            <div className="sidebar-item">
              <ClipboardList size={19} />
              <span>Leave Applications</span>
            </div>
          </>
        )}
      </nav>

      <div className="sidebar-label role-heading">
        ACCOUNT MODE
      </div>

      <div className="role-switcher">
        <label>Switch dashboard role</label>

        <select
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option value="Employee">Employee</option>
          <option value="Admin">Administrator</option>
        </select>

        <span className="role-description">
          {role === "Admin"
            ? "Administrator dashboard"
            : "Employee dashboard"}
        </span>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <div className="help-icon">
            <ShieldCheck size={21} />
          </div>

          <strong>LeaveEase Portal</strong>
          <p>Manage your leave activities in one place.</p>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {role === "Admin" ? "A" : "E"}
          </div>

          <div className="user-details">
            <strong>{role === "Admin" ? "Administrator" : "Employee"}</strong>
            <span>{role} account</span>
          </div>

          <LogOut size={17} />
        </div>
      </div>

    </aside>
  );
}

export default Navbar;
