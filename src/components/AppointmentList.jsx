import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteAppointment, updateStatus } from "../features/appointmentsSlice";

function AppointmentList() {
  const appointments = useSelector((state) => state.appointments);
  const dispatch = useDispatch();

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":
        return "status-badge status-badge--pending";
      case "Confirmed":
        return "status-badge status-badge--confirmed";
      case "Completed":
        return "status-badge status-badge--completed";
      default:
        return "status-badge";
    }
  };

  return (
    <div>
      <div className="appointment-list__header">
        <h2 className="appointment-list__title">
          📅 Appointments
          <span className="appointment-list__badge">{appointments.length}</span>
        </h2>
      </div>

      {appointments.length === 0 ? (
        <div className="appointment-list__empty">
          <div className="appointment-list__empty-icon">🗓️</div>
          <p>No appointments yet. Schedule one above!</p>
        </div>
      ) : (
        appointments.map((app) => (
          <div className="appointment-card" key={app.id}>
            <div className="appointment-card__info">
              <div className="appointment-card__patient">
                {app.patient}
              </div>
              <div className="appointment-card__details">
                <span className="appointment-card__detail">
                  👨‍⚕️ {app.doctor}
                </span>
                <span className="appointment-card__detail">
                  📆 {app.date}
                </span>
                <span className={getStatusClass(app.status)}>
                  {app.status}
                </span>
              </div>
            </div>

            <div className="appointment-card__actions">
              {app.status === "Pending" && (
                <button
                  className="btn-action btn-action--confirm"
                  onClick={() =>
                    dispatch(
                      updateStatus({ id: app.id, status: "Confirmed" })
                    )
                  }
                >
                  ✓ Confirm
                </button>
              )}

              {(app.status === "Pending" || app.status === "Confirmed") && (
                <button
                  className="btn-action btn-action--complete"
                  onClick={() =>
                    dispatch(
                      updateStatus({ id: app.id, status: "Completed" })
                    )
                  }
                >
                  ✓ Complete
                </button>
              )}

              <button
                className="btn-action btn-action--delete"
                onClick={() => dispatch(deleteAppointment(app.id))}
              >
                ✕ Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default AppointmentList;