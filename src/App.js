import React from "react";
import Navbar from "./components/Navbar";
import AddAppointmentForm from "./components/AddAppointmentForm";
import AppointmentList from "./components/AppointmentList";
import DoctorOverview from "./components/DoctorOverview";

function App() {
  return (
    <div>
      <Navbar />
      <div className="app-container">
        <section id="doctor-section">
          <DoctorOverview />
        </section>
        <AddAppointmentForm />
        <section id="appointments-section">
          <AppointmentList />
        </section>
      </div>
    </div>
  );
}

export default App;