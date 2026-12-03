import {useCallback} from 'react';
import {useDispatch} from 'react-redux';
import {listTransactions} from '../services/transaction.service';
import {listCategories} from '../services/category.service';
import {listDrafts} from '../services/capture.service';
import {setLedgerData} from '../store/slices/ledgerSlice';

export const useLedgerRefresh = () => {
  const dispatch = useDispatch();
  return useCallback(() => {
    const now = Date.now();
    const yearAgo = now - 365 * 24 * 60 * 60 * 1000;
    dispatch(
      setLedgerData({
        transactions: listTransactions({from: yearAgo, to: now + 86400000}),
        drafts: listDrafts(),
        categories: listCategories(),
      }),
    );
  }, [dispatch]);
};