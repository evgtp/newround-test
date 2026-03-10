import { type RootState } from "../store";

const STORAGE_KEY = "social_network_app";

export const saveState = (state: Partial<RootState>) => {
   try {
      const serializedState = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, serializedState);
   } catch {
      throw new Error("Failed to save application state");
   }
};

export const loadState = () => {
   try {
      const serializedState = localStorage.getItem(STORAGE_KEY);
      if (serializedState === null) {
         return undefined;
      }
      return JSON.parse(serializedState);
   } catch {
      throw new Error("Failed to load application state");
   }
};
