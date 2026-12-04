import { useCallback, useEffect, useState } from 'react';
import {
  getCategories,
  createCategoryRequest,
  updateCategoryRequest,
  deleteCategoryRequest,
} from '../services/categoryService';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setCategories(await getCategories());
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

  // Estas funciones lanzan el error para que el formulario lo muestre
  const createCategory = async (data) => {
    await createCategoryRequest(data);
    await load();
  };

  const updateCategory = async (id, data) => {
    await updateCategoryRequest(id, data);
    await load();
  };

  const deleteCategory = async (id) => {
    await deleteCategoryRequest(id);
    await load();
  };

  return { categories, loading, error, reload: load, createCategory, updateCategory, deleteCategory };
}