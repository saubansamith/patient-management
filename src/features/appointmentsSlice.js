import { createSlice } from "@reduxjs/toolkit";

const appointmentsSlice = createSlice({
  name: "appointments",
  initialState: [],
  reducers: {

    addAppointment: (state, action) => {
      state.push(action.payload);
    },

    deleteAppointment: (state, action) => {
      return state.filter(app => app.id !== action.payload);
    },

    updateStatus: (state, action) => {
      const appointment = state.find(app => app.id === action.payload.id);
      if (appointment) {
        appointment.status = action.payload.status;
      }
    }

  }
});

export const { addAppointment, deleteAppointment, updateStatus } = appointmentsSlice.actions;

export default appointmentsSlice.reducer;