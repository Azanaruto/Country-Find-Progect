import { configureStore } from "@reduxjs/toolkit";
import countrReducer from './CountrSlice/CountrSlice'

export const store = configureStore({
  reducer: {
    countr: countrReducer
  }
})
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;