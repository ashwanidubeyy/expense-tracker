import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {CaptureDraft} from '../../types/transaction.types';
import {Transaction} from '../../types/transaction.types';
import {Category} from '../../types/category.types';

type LedgerState = {
  transactions: Transaction[];
  drafts: CaptureDraft[];
  categories: Category[];
  refreshKey: number;
};

const initialState: LedgerState = {
  transactions: [],
  drafts: [],
  categories: [],
  refreshKey: 0,
};

const ledgerSlice = createSlice({
  name: 'ledger',
  initialState,
  reducers: {
    setLedgerData: (
      state,
      action: PayloadAction<{
        transactions: Transaction[];
        drafts: CaptureDraft[];
        categories: Category[];
      }>,
    ) => {
      state.transactions = action.payload.transactions;
      state.drafts = action.payload.drafts;
      state.categories = action.payload.categories;
      state.refreshKey += 1;
    },
    bumpRefresh: state => {
      state.refreshKey += 1;
    },
  },
});

export const {setLedgerData, bumpRefresh} = ledgerSlice.actions;
export default ledgerSlice.reducer;