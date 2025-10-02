import { createSlice } from "@reduxjs/toolkit";

const usersSlice = createSlice({
  name: "users",
  initialState: [],
  reducers: {
    setUsers: (state, action) => action.payload,
    addUser: (state, action) => state.unshift(action.payload),
    updateUser: (state, action) => {
      const { id, name, email, company } = action.payload;
      const idx = state.findIndex(u => u.id === id);
      if (idx >= 0) state[idx] = { ...state[idx], name, email, company };
    },
    deleteUser: (state, action) => state.filter(u => u.id !== action.payload),
  },
});

export const { setUsers, addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
