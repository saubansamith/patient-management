import React from "react";
import { useSelector } from "react-redux";

function DoctorOverview() {
  const doctorName = useSelector((state) => state.doctor.name);
  const appointments = useSelector((state) => state.appointments);

  // Count appointments specifically for this doctor
  const doctorAppointments = appointments.filter(
    (app) => app.doctor.toLowerCase() === doctorName.toLowerCase()
  );

  const pending = doctorAppointments.filter((a) => a.status === "Pending").length;
  const confirmed = doctorAppointments.filter((a) => a.status === "Confirmed").length;
  const completed = doctorAppointments.filter((a) => a.status === "Completed").length;

  return (
    <div className="doctor-overview">
      <div className="doctor-overview__icon">👨‍⚕️</div>
      <div className="doctor-overview__text">
        <h3>
          {doctorName} has{" "}
          <span className="doctor-overview__count">
            {doctorAppointments.length}
          </span>{" "}
          upcoming appointment{doctorAppointments.length !== 1 ? "s" : ""}
        </h3>
        <p>
          🟡 {pending} Pending &nbsp;·&nbsp; 🔵 {confirmed} Confirmed &nbsp;·&nbsp; 🟢 {completed} Completed
        </p>
      </div>
    </div>
  );
}

export default DoctorOverview;