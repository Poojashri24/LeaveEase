
import {
  Check,
  X,
  Trash2,
  CalendarDays,
  Inbox
} from "lucide-react";

function LeaveTable({ leaves, role, onUpdate, onDelete }) {
  return (
    <div className="table-card">

      {leaves.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Inbox size={32} />
          </div>

          <h3>No leave requests found</h3>

          <p>
            There are currently no applications matching your view.
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>LEAVE TYPE</th>
                <th>LEAVE PERIOD</th>
                <th>REASON</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {leaves.map(leave => (
                <tr key={leave._id}>

                  <td>
                    <div className="employee-cell">
                      <div className="employee-avatar">
                        {leave.employeeName.charAt(0).toUpperCase()}
                      </div>

                      <div className="employee-information">
                        <strong>{leave.employeeName}</strong>
                        <small>{leave.employeeEmail}</small>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="leave-type">
                      <CalendarDays size={14} />
                      {leave.leaveType}
                    </span>
                  </td>

                  <td>
                    <div className="date-information">
                      <strong>{leave.startDate}</strong>
                      <span>to {leave.endDate}</span>
                    </div>
                  </td>

                  <td>
                    <div className="reason-cell">
                      {leave.reason}
                    </div>
                  </td>

                  <td>
                    <span className={`status ${leave.status.toLowerCase()}`}>
                      <span className="status-dot" />
                      {leave.status}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">

                      {role === "Admin" &&
                        leave.status === "Pending" && (
                          <>
                            <button
                              className="approve-btn"
                              title="Approve leave"
                              onClick={() =>
                                onUpdate(leave._id, "Approved")
                              }
                            >
                              <Check size={16} />
                            </button>

                            <button
                              className="reject-btn"
                              title="Reject leave"
                              onClick={() =>
                                onUpdate(leave._id, "Rejected")
                              }
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}

                      {role === "Employee" &&
                        leave.status === "Pending" && (
                          <button
                            className="delete-btn"
                            title="Cancel leave request"
                            onClick={() => onDelete(leave._id)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}

                      {leave.status !== "Pending" && (
                        <span className="action-completed">Completed</span>
                      )}

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {leaves.length > 0 && (
        <div className="table-footer">
          Showing {leaves.length} leave request{leaves.length !== 1 ? "s" : ""}
        </div>
      )}

    </div>
  );
}

export default LeaveTable;
