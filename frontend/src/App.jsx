
import { useEffect, useState } from "react";
import axios from "axios";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  Users,
  CalendarCheck,
  Bell,
  Search,
  RefreshCw
} from "lucide-react";

import Navbar from "./components/Navbar";
import LeaveForm from "./components/LeaveForm";
import LeaveTable from "./components/LeaveTable";

const API = `${import.meta.env.VITE_API_URL}/api/leaves`;

function App() {
  const [role, setRole] = useState("Employee");
  const [leaves, setLeaves] = useState([]);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const fetchLeaves = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API, {
        params:
          role === "Employee" && email
            ? { email }
            : {}
      });

      setLeaves(response.data);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to fetch leave requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, [role, email]);

  const handleSubmit = async (form) => {
    try {
      const response = await axios.post(API, form);

      setMessage(response.data.message);
      setEmail(form.employeeEmail.toLowerCase());

      await fetchAfterSubmit(form.employeeEmail);

      return true;
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Failed to submit request."
      );
      return false;
    }
  };

  const fetchAfterSubmit = async (employeeEmail) => {
    try {
      const response = await axios.get(API, {
        params: { email: employeeEmail }
      });

      setLeaves(response.data);
    } catch {
      setMessage(
        "Request submitted, but refreshing the list failed."
      );
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await axios.patch(
        `${API}/${id}/status`,
        { status }
      );

      setMessage(response.data.message);
      await fetchLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to update request."
      );
    }
  };

  const deleteLeave = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this request?")) {
      return;
    }

    try {
      const response = await axios.delete(`${API}/${id}`);

      setMessage(response.data.message);
      await fetchLeaves();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to cancel request."
      );
    }
  };

  const stats = [
    {
      label: "Total Requests",
      value: leaves.length,
      icon: CalendarDays,
      color: "purple",
      note: "All leave applications"
    },
    {
      label: "Pending Requests",
      value: leaves.filter(l => l.status === "Pending").length,
      icon: Clock3,
      color: "orange",
      note: "Awaiting decision"
    },
    {
      label: "Approved Leaves",
      value: leaves.filter(l => l.status === "Approved").length,
      icon: CheckCircle2,
      color: "green",
      note: "Successfully approved"
    },
    {
      label: "Rejected Requests",
      value: leaves.filter(l => l.status === "Rejected").length,
      icon: XCircle,
      color: "red",
      note: "Not approved"
    }
  ];

  const filteredLeaves = leaves.filter(leave => {
    const value = search.toLowerCase();

    return (
      leave.employeeName.toLowerCase().includes(value) ||
      leave.employeeEmail.toLowerCase().includes(value) ||
      leave.leaveType.toLowerCase().includes(value) ||
      leave.status.toLowerCase().includes(value)
    );
  });

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="app-shell">

      <Navbar role={role} setRole={setRole} />

      <div className="main-area">

        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Leave Management</strong>
          </div>

          <div className="topbar-right">
            <div className="today-date">
              <CalendarDays size={16} />
              <span>{today}</span>
            </div>

            <button
              className="icon-button"
              title="Refresh requests"
              onClick={fetchLeaves}
            >
              <RefreshCw size={18} />
            </button>

            <div className="notification-icon">
              <Bell size={19} />
              {leaves.some(l => l.status === "Pending") && (
                <span className="notification-dot" />
              )}
            </div>

            <div className="profile-avatar">
              {role === "Admin" ? "A" : "E"}
            </div>
          </div>
        </header>

        <main className="dashboard-content">

          <section className="welcome-banner">
            <div className="welcome-content">
              <span className="welcome-tag">
                <span className="live-dot" />
                LEAVEEASE WORKSPACE
              </span>

              <h1>
                {role === "Admin"
                  ? "Welcome, Administrator!"
                  : "Welcome to LeaveEase!"}
              </h1>

              <p>
                {role === "Admin"
                  ? "Manage employee leave applications and keep everything running smoothly."
                  : "Manage your time off, submit leave applications and track their status."}
              </p>

              <div className="welcome-date">
                <CalendarCheck size={16} />
                {today}
              </div>
            </div>

            <div className="banner-decoration">
              <div className="decoration-circle circle-one" />
              <div className="decoration-circle circle-two" />
              <div className="banner-icon">
                <CalendarDays size={65} strokeWidth={1.3} />
              </div>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <span className="section-eyebrow">OVERVIEW</span>
              <h2>Dashboard Overview</h2>
              <p>Here's a summary of your leave activity.</p>
            </div>
          </section>

          <section className="stats-grid">
            {stats.map(stat => {
              const Icon = stat.icon;

              return (
                <div className="stat-card" key={stat.label}>
                  <div className={`stat-icon ${stat.color}`}>
                    <Icon size={23} />
                  </div>

                  <div className="stat-information">
                    <p>{stat.label}</p>
                    <h3>{stat.value}</h3>
                    <span>{stat.note}</span>
                  </div>

                  <div className={`stat-accent ${stat.color}`} />
                </div>
              );
            })}
          </section>

          {message && (
            <div className="message">
              <span>{message}</span>
              <button onClick={() => setMessage("")}>×</button>
            </div>
          )}

          {role === "Employee" && (
            <section className="employee-section">
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">EMPLOYEE PORTAL</span>
                  <h2>Apply for Leave</h2>
                  <p>Fill in the details to submit a new leave request.</p>
                </div>
              </div>

              <div className="form-layout">
                <LeaveForm onSubmit={handleSubmit} />

                <div className="info-panel">
                  <div className="info-panel-icon">
                    <CalendarCheck size={27} />
                  </div>

                  <h3>Plan your time off</h3>
                  <p>
                    Submit your leave request with the correct dates
                    and reason. You can track its progress below.
                  </p>

                  <div className="info-divider" />

                  <div className="info-step">
                    <span>01</span>
                    <div>
                      <strong>Submit request</strong>
                      <small>Enter your leave details.</small>
                    </div>
                  </div>

                  <div className="info-step">
                    <span>02</span>
                    <div>
                      <strong>Await review</strong>
                      <small>Your request starts as Pending.</small>
                    </div>
                  </div>

                  <div className="info-step">
                    <span>03</span>
                    <div>
                      <strong>Check your status</strong>
                      <small>View the final decision below.</small>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="requests-section">
            <div className="requests-heading">
              <div>
                <span className="section-eyebrow">
                  {role === "Admin" ? "ADMINISTRATION" : "YOUR ACTIVITY"}
                </span>

                <h2>
                  {role === "Admin"
                    ? "Employee Leave Requests"
                    : "My Leave Requests"}
                </h2>

                <p>
                  {role === "Admin"
                    ? "Review and manage employee leave applications."
                    : "View and track your submitted leave applications."}
                </p>
              </div>

              <div className="request-search">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search requests..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            {loading ? (
              <div className="loading-state">
                <div className="loading-spinner" />
                Loading leave requests...
              </div>
            ) : (
              <LeaveTable
                leaves={filteredLeaves}
                role={role}
                onUpdate={updateStatus}
                onDelete={deleteLeave}
              />
            )}
          </section>

          <footer className="footer">
            <span>© 2026 LeaveEase. All rights reserved.</span>
            <span>Employee Leave Management System</span>
          </footer>

        </main>
      </div>
    </div>
  );
}

export default App;
