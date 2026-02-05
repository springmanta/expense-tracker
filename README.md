# Expense Tracker

A full-stack expense tracking application built with Django REST Framework and React.

## Features

- **Authentication** — Token-based auth with register, login, and logout
- **Expense Management** — Create, view, edit, and delete expenses
- **Categories** — Organize expenses by category
- **Approval Workflow** — Expenses start as pending and can be approved or rejected
- **Responsive UI** — Clean interface built with React and Tailwind CSS

## Tech Stack

**Backend:** Django 6, Django REST Framework, SQLite, Token Authentication

**Frontend:** React, TypeScript, Axios, Tailwind CSS, React Router

## Getting Started

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API runs at `http://localhost:8000/api/`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173/`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register/` | Create a new account |
| POST | `/api/auth/login/` | Log in and receive token |
| POST | `/api/auth/logout/` | Log out and delete token |
| GET | `/api/expenses/` | List all expenses |
| POST | `/api/expenses/` | Create an expense |
| GET | `/api/expenses/:id/` | Get expense details |
| PUT | `/api/expenses/:id/` | Update an expense |
| DELETE | `/api/expenses/:id/` | Delete an expense |
| POST | `/api/expenses/:id/approve/` | Approve an expense |
| GET | `/api/categories/` | List categories |
