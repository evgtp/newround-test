import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import usersReducer from "./slices/usersSlice";
import postsReducer from "./slices/postsSlice";
import subscriptionsReducer from "./slices/subscriptionsSlice";
import { localStorageMiddleware } from "./localStorageMiddleware";
import { loadState } from "../utils/localStorageUtils";

const preloadedState = loadState();

const initialPreloadedState = preloadedState
   ? {
        auth: { currentUserId: null },
        users: preloadedState.users || { byId: {}, allIds: [] },
        posts: preloadedState.posts || { byId: {}, allIds: [] },
        subscriptions: preloadedState.subscriptions || {
           byPair: {},
           allPairs: [],
        },
     }
   : undefined;

export const store = configureStore({
   reducer: {
      auth: authReducer,
      users: usersReducer,
      posts: postsReducer,
      subscriptions: subscriptionsReducer,
   },
   preloadedState: initialPreloadedState,
   middleware: (getDefaultMiddleware) => {
      return getDefaultMiddleware().concat(localStorageMiddleware);
   },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
