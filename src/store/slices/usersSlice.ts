import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type User } from "../../types/User";
import { v4 as uuidv4 } from "uuid";

interface UsersState {
   byId: Record<string, User>;
   allIds: string[];
}

const initialState: UsersState = {
   byId: {},
   allIds: [],
};

const usersSlice = createSlice({
   name: "users",
   initialState,
   reducers: {
      addUser: {
         reducer: (state, action: PayloadAction<User>) => {
            const user = action.payload;
            if (!state.byId[user.id]) {
               state.byId[user.id] = user;
               state.allIds.push(user.id);
            }
         },
         prepare: (name: string) => ({
            payload: {
               id: uuidv4(),
               name,
               createdAt: new Date().toISOString(),
            },
         }),
      },
      updateUserName: (
         state,
         action: PayloadAction<{ userId: string; newName: string }>,
      ) => {
         const { userId, newName } = action.payload;
         if (state.byId[userId]) {
            state.byId[userId].name = newName;
         }
      },
      loadUsersFromStorage: (_state, action: PayloadAction<UsersState>) => {
         return action.payload;
      },
   },
});

export const { addUser, updateUserName, loadUsersFromStorage } =
   usersSlice.actions;
export default usersSlice.reducer;
