import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addAppointment } from "../features/appointmentsSlice";

function AddAppointmentForm() {
  const dispatch = useDispatch();

  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");

  const isFormValid = patient.trim() && doctor.trim() && date;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isFormValid) return;

    dispatch(
      addAppointment({
        id: Date.now(),
        patient: patient.trim(),
        doctor: doctor.trim(),
        date,
        status: "Pending",
      })
    );

    setPatient("");
    setDoctor("");
    setDate("");
  };

  return (
    <div className="form-card">
      <h2 className="form-card__title">📋 Schedule New Appointment</h2>
      <form onSubmit={handleSubmit} className="form-card__grid">
        <div className="form-card__field">
          <label className="form-card__label">Patient Name</label>
          <input
            className="form-card__input"
            placeholder="e.g. John Doe"
            value={patient}
            onChange={(e) => setPatient(e.target.value)}
          />
        </div>

        <div className="form-card__field">
          <label className="form-card__label">Doctor Name</label>
          <input
            className="form-card__input"
            placeholder="e.g. Dr. John"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          />
        </div>

        <div className="form-card__field full-width">
          <label className="form-card__label">Appointment Date</label>
          <input
            className="form-card__input"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button
          className="form-card__btn"
          type="submit"
          disabled={!isFormValid}
        >
          ➕ Add Appointment
        </button>
      </form>
    </div>
  );
}

export default AddAppointmentForm;