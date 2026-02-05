import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { expensesApi, categoriesApi } from '../api';
import type { Expense, Category } from '../types';

export default function ExpenseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expense, setExpense] = useState<Expense | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    expensesApi.get(Number(id)).then(setExpense);
    categoriesApi.list().then(setCategories);
  }, [id]);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this expense?')) return;
    await expensesApi.delete(Number(id));
    navigate('/');
  };

  const handleApprove = async () => {
    try {
      const updated = await expensesApi.approve(Number(id));
      setExpense(updated);
    } catch {
      setError('Failed to approve expense.');
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const categoryId = formData.get('category_id') as string;

    try {
      const updated = await expensesApi.update(Number(id), {
        description: formData.get('description') as string,
        amount: parseFloat(formData.get('amount') as string),
        date: formData.get('date') as string,
        category_id: categoryId ? parseInt(categoryId) : null,
      });
      setExpense(updated);
      setEditing(false);
    } catch {
      setError('Failed to update expense.');
    }
  };

  if (!expense) return <p className="p-8 text-gray-500">Loading...</p>;

  const categoryName = categories.find(c => c.id === expense.category?.id)?.name;

  return (
    <div className="max-w-2xl mx-auto p-8">
      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded mb-4">{error}</div>
      )}

      {editing ? (
        <form onSubmit={handleUpdate} className="bg-white p-6 rounded-lg shadow-sm space-y-4">
          <h2 className="text-lg font-semibold">Edit Expense</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="description"
              type="text"
              defaultValue={expense.description}
              required
              className="px-4 py-2 border rounded-lg"
            />
            <input
              name="amount"
              type="number"
              step="0.01"
              defaultValue={expense.amount}
              required
              className="px-4 py-2 border rounded-lg"
            />
            <input
              name="date"
              type="date"
              defaultValue={expense.date}
              className="px-4 py-2 border rounded-lg"
            />
            <select
              name="category_id"
              defaultValue={expense.category?.id ?? ''}
              className="px-4 py-2 border rounded-lg"
            >
              <option value="">No category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save
            </button>
            <button type="button" onClick={() => setEditing(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-2xl font-bold">{expense.description}</h1>
            <span className="text-2xl font-semibold">€{expense.amount}</span>
          </div>

          <div className="space-y-2 text-gray-600 mb-6">
            <p>Date: {expense.date}</p>
            <p>Category: {categoryName || 'None'}</p>
            <p>
              Status:{' '}
              <span className={`inline-block px-2 py-0.5 rounded text-sm font-medium ${
                expense.status === 'approved'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {expense.status.charAt(0).toUpperCase() + expense.status.slice(1)}
              </span>
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Edit
            </button>
            {expense.status === 'pending' && (
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Approve
              </button>
            )}
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      )}

      <div className="mt-4">
        <button
          onClick={() => navigate('/')}
          className="text-gray-50 bg-blue-600 p-2 rounded-lg hover:bg-blue-400 cursor-pointer mb-6 inline-block"
        >
          Back to expenses
        </button>
      </div>
    </div>
  );
}
