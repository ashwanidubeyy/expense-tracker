import {configureStore} from '@reduxjs/toolkit';
import ledgerReducer from './slices/ledgerSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
  reducer: {
    ledger: ledgerReducer,
    settings: settingsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;