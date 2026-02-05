  import { useState, useEffect } from 'react';
  import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
  import { expensesApi, categoriesApi } from './api';
  import type { Expense, Category } from './types';
  import LoginPage from './components/LoginPage';
  import ExpenseDetail from './components/ExpenseDetail';

  function ExpenseList() {
    const navigate = useNavigate();
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
      expensesApi.list().then(setExpenses);
      categoriesApi.list().then(setCategories);
    }, []);

    const handleSubmit = async (formData: FormData) => {
      const categoryId = formData.get('category_id') as string;
      const newExpense = await expensesApi.create({
        description: formData.get('description') as string,
        amount: parseFloat(formData.get('amount') as string),
        date: formData.get('date') as string,
        category_id: categoryId ? parseInt(categoryId) : null,
      });
      setExpenses([newExpense, ...expenses]);
    };

    return (
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-2xl font-bold mb-6">Expense Tracker</h1>

        <form action={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm mb-8 space-y-4">
          <h2 className="text-lg font-semibold">Add Expense</h2>
          <div className="grid grid-cols-2 gap-4">
            <input
              name="description"
              type="text"
              placeholder="Description"
              required
              className="px-4 py-2 border rounded-lg"
            />
            <input
              name="amount"
              type="number"
              placeholder="Amount"
              step="0.01"
              required
              className="px-4 py-2 border rounded-lg"
            />
            <input
              name="date"
              type="date"
              defaultValue={new Date().toISOString().split('T')[0]}
              className="px-4 py-2 border rounded-lg"
            />
            <select
              name="category_id"
              className="px-4 py-2 border rounded-lg"
            >
              <option value="">No category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Expense
          </button>
        </form>

        <h2 className="text-lg font-semibold mb-2">Expenses ({expenses.length})</h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500">No expenses yet</p>
        ) : (
          <ul className="space-y-2">
            {expenses.map((expense) => (
              <li
                key={expense.id}
                onClick={() => navigate(`/expenses/${expense.id}`)}
                className="p-4 bg-white rounded-lg shadow-lg flex justify-between cursor-pointer hover:shadow-2xl"
              >
                <div>
                  <p className="font-medium">{expense.description}</p>
                  <p className="font-thin italic">{expense.category?.name}</p>
                  <p className="text-sm text-gray-500">{expense.date}</p>
                </div>
                <p className="font-semibold">€{expense.amount}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    );

  }

  function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
      !!localStorage.getItem('token')
    );

    if (!isAuthenticated) {
      return <LoginPage onAuthSuccess={() => setIsAuthenticated(true)} />;
    }

    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ExpenseList />} />
          <Route path="/expenses/:id" element={<ExpenseDetail />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;
