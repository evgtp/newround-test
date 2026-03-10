import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
   currentUserId: string | null;
}

const loadAuthState = (): AuthState => {
   try {
      const savedUserId = localStorage.getItem("currentUserId");
      return {
         currentUserId: savedUserId || null,
      };
   } catch {
      return {
         currentUserId: null,
      };
   }
};

const initialState: AuthState = loadAuthState();

const authSlice = createSlice({
   name: "auth",
   initialState,
   reducers: {
      setCurrentUser: (state, action: PayloadAction<string>) => {
         state.currentUserId = action.payload;
         try {
            localStorage.setItem("currentUserId", action.payload);
         } catch {
            throw new Error("Failed to save authentication state");
         }
      },
      logout: (state) => {
         state.currentUserId = null;
         try {
            localStorage.removeItem("currentUserId");
         } catch {
            throw new Error("Failed to remove authentication state");
         }
      },
   },
});

export const { setCurrentUser, logout } = authSlice.actions;
export default authSlice.reducer;
