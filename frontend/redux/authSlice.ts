import { createSlice, PayloadAction } from "@reduxjs/toolkit";

/**
 * User Interface definition
 * Represents the authenticated user profile in DevTinder.
 */
export interface User {
  _id?: string;
  name: string;
  email: string;
  gender?: "male" | "female" | "other";
  photoUrl?: string;
  about?: string;
  skills?: string[];
  token?: string;
}

/**
 * AuthState Interface
 * Holds current user data and authentication status.
 */
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

// Initial state before user logs in
const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

/**
 * Auth Slice
 * 
 * In Redux Toolkit:
 * - `createSlice` combines action creators and reducers in one place.
 * - Under the hood, it uses "Immer", which allows us to write "mutating" logic
 *   (like state.user = action.payload) that safely generates immutable state updates.
 */
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Action dispatched when user logs in or signs up successfully
    addUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    // Action dispatched when user logs out
    removeUser: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    // Optional helper action to update user profile fields
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
  },
});

// Export the generated action creators for use in components (via useDispatch)
export const { addUser, removeUser, updateUser } = authSlice.actions;

// Export the reducer to be registered in the Redux store
export default authSlice.reducer;
