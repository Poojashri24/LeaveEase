
import { useState } from "react";
import {
  User,
  Mail,
  CalendarDays,
  FileText,
  Send
} from "lucide-react";

function LeaveForm({ onSubmit }) {
  const [form, setForm] = useState({
    employeeName: "",
    employeeEmail: "",
    leaveType: "Casual",
    startDate: "",
    endDate: "",
    reason: ""
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.employeeName.trim() ||
      !form.employeeEmail.trim() ||
      !form.startDate ||
      !form.endDate ||
      !form.reason.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.startDate < today) {
      setError("Start date cannot be in the past.");
      return;
    }

    if (form.endDate < form.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    if (form.reason.trim().length < 5) {
      setError("Reason must contain at least 5 characters.");
      return;
    }

    try {
      setSubmitting(true);

      const success = await onSubmit(form);

      if (success) {
        setForm({
          employeeName: "",
          employeeEmail: "",
          leaveType: "Casual",
          startDate: "",
          endDate: "",
          reason: ""
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">

      <div className="form-card-heading">
        <div className="form-heading-icon">
          <CalendarDays size={22} />
        </div>

        <div>
          <h3>New Leave Application</h3>
          <p>Provide your details below to request time off.</p>
        </div>
      </div>

      <div className="form-divider" />

      <form onSubmit={handleSubmit}>

        <div className="form-section-title">
          <span className="form-number">01</span>
          <span>Personal Information</span>
        </div>

        <div className="input-group">
          <label>Employee Name <span>*</span></label>
          <div className="input-with-icon">
            <User size={17} />
            <input
              name="employeeName"
              value={form.employeeName}
              onChange={handleChange}
              placeholder="Enter your full name"
              maxLength="60"
            />
          </div>
        </div>

        <div className="input-group">
          <label>Email Address <span>*</span></label>
          <div className="input-with-icon">
            <Mail size={17} />
            <input
              type="email"
              name="employeeEmail"
              value={form.employeeEmail}
              onChange={handleChange}
              placeholder="name@example.com"
            />
          </div>
        </div>

        <div className="form-divider" />

        <div className="form-section-title">
          <span className="form-number">02</span>
          <span>Leave Details</span>
        </div>

        <div className="input-group">
          <label>Leave Category <span>*</span></label>
          <select
            name="leaveType"
            value={form.leaveType}
            onChange={handleChange}
          >
            <option value="Casual">Casual Leave</option>
            <option value="Sick">Sick Leave</option>
            <option value="Earned">Earned Leave</option>
            <option value="Personal">Personal Leave</option>
          </select>
        </div>

        <div className="date-row">
          <div className="input-group">
            <label>Start Date <span>*</span></label>
            <input
              type="date"
              name="startDate"
              min={today}
              value={form.startDate}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>End Date <span>*</span></label>
            <input
              type="date"
              name="endDate"
              min={form.startDate || today}
              value={form.endDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="input-group">
          <label>Reason for Leave <span>*</span></label>

          <div className="textarea-wrapper">
            <FileText size={17} />
            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Please explain the reason for your leave..."
              rows="4"
              maxLength="500"
            />
          </div>

          <small className="character-count">
            {form.reason.length}/500 characters
          </small>
        </div>

        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <button
          className="primary-btn"
          type="submit"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Leave Application"}
          {!submitting && <Send size={17} />}
        </button>

        <p className="form-footer-note">
          Your application will be submitted with Pending status.
        </p>

      </form>
    </div>
  );
}

export default LeaveForm;
