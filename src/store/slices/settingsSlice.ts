import {createSlice, PayloadAction} from '@reduxjs/toolkit';

type SettingsState = {
  autoAdd: boolean;
};

const initialState: SettingsState = {
  autoAdd: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setAutoAdd: (state, action: PayloadAction<boolean>) => {
      state.autoAdd = action.payload;
    },
  },
});

export const {setAutoAdd} = settingsSlice.actions;
export default settingsSlice.reducer;