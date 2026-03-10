import { createSlice } from "@reduxjs/toolkit";

const doctorSlice = createSlice({
  name: "doctor",
  initialState: {
    name: "Dr. Samith"
  },
  reducers: {
    updateDoctor: (state, action) => {
      return { ...state, ...action.payload };
    }
  }
});

export const { updateDoctor } = doctorSlice.actions;
export default doctorSlice.reducer;
