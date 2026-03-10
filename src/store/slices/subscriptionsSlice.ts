import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Subscription } from "../../types/Subscription";

interface SubscriptionsState {
   byPair: Record<string, Subscription>;
   allPairs: string[];
}

const initialState: SubscriptionsState = {
   byPair: {},
   allPairs: [],
};

const subscriptionsSlice = createSlice({
   name: "subscriptions",
   initialState,
   reducers: {
      subscribe: (state, action: PayloadAction<Subscription>) => {
         const pair = action.payload;
         const key = `${pair.followerId}_${pair.followingId}`;
         if (!state.byPair[key]) {
            state.byPair[key] = pair;
            state.allPairs.push(key);
         }
      },
      unsubscribe: (
         state,
         action: PayloadAction<{ followerId: string; followingId: string }>,
      ) => {
         const { followerId, followingId } = action.payload;
         const key = `${followerId}_${followingId}`;
         if (state.byPair[key]) {
            delete state.byPair[key];
            state.allPairs = state.allPairs.filter((k) => k !== key);
         }
      },
      loadSubscriptionsFromStorage: (
         _state,
         action: PayloadAction<SubscriptionsState>,
      ) => {
         return action.payload;
      },
   },
});

export const { subscribe, unsubscribe, loadSubscriptionsFromStorage } =
   subscriptionsSlice.actions;
export default subscriptionsSlice.reducer;
