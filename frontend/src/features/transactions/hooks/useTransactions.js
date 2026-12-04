import { useCallback, useEffect, useState } from 'react';
import {
  getTransactions,
  createTransactionRequest,
  updateTransactionRequest,
  deleteTransactionRequest,
} from '../services/transactionService';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setTransactions(await getTransactions());
      setError('');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createTransaction = async (data) => {
    await createTransactionRequest(data);
    await load();
  };

  const updateTransaction = async (id, data) => {
    await updateTransactionRequest(id, data);
    await load();
  };

  const deleteTransaction = async (id) => {
    await deleteTransactionRequest(id);
    await load();
  };

  return { transactions, loading, error, reload: load, createTransaction, updateTransaction, deleteTransaction };
}