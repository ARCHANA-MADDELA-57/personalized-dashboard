import { createSlice } from "@reduxjs/toolkit";

const socialSlice = createSlice({
  name: "social",

  initialState: {
    data: [
      {
        id: 1,
        user: "John",
        post:
          "React 20 is coming soon 🚀",
      },

      {
        id: 2,
        user: "Sarah",
        post:
          "Redux Toolkit makes state management easy.",
      },

      {
        id: 3,
        user: "Mike",
        post:
          "Just finished my dashboard project.",
      },

      {
        id: 4,
        user: "Emma",
        post:
          "Tailwind CSS is amazing!",
      },
    ],
  },
});

export default socialSlice.reducer;