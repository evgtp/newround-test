import { type Middleware } from "@reduxjs/toolkit";
import { saveState } from "../utils/localStorageUtils";

export const localStorageMiddleware: Middleware =
   (store) => (next) => (action) => {
      const result = next(action);
      const state = store.getState();

      saveState({
         users: state.users,
         posts: state.posts,
         subscriptions: state.subscriptions,
      });

      return result;
   };
