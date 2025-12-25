# Superclass CRM

Superclass CRM is a robust Customer Relationship Management system designed to streamline client interactions and deal management. Built with a Django backend and a React frontend, it offers a secure and efficient way to track sales pipelines.

## Features

- **Lead Management**: Track potential clients and their status.
- **Deal Pipeline**: Visualize opportunities through various stages.
- **Secure Authentication**: User registration and login system.
- **RESTful API**: Fully documented API endpoints for integration.

## Tech Stack

- **Backend**: Python, Django, Django REST Framework
- **Frontend**: React, Vite
- **Database**: SQLite (Development)

## Getting Started

### Backend Setup

1. Navigate to `superclass_crm_backend`.
2. Create virtual environment: `python3 -m venv venv`.
3. Activate: `source venv/bin/activate`.
4. Install requirements: `pip install -r requirements.txt` (Note: generate this).
5. Run migrations: `python manage.py migrate`.
6. Start server: `python manage.py runserver`.

### Frontend Setup

1. Navigate to `superclass_crm_frontend`.
2. Install dependencies: `npm install`.
3. Start dev server: `npm run dev`.

## License

MIT
