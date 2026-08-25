# Superclass CRM (Django REST + React)

Superclass CRM is a robust Customer Relationship Management system designed to streamline client interactions and deal management. Built with a Django REST Framework backend and a React frontend, it provides secure, user-isolated data tracking for sales pipelines.

## 🎯 Purpose
To demonstrate practical business application development, focusing on per-user database scoping, relational data models (Leads and Deals), custom validation utilities, and end-to-end user authentication.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph Client [React Frontend]
        Auth["Login/Register Components"]
        Dash["Dashboard Component"]
        Forms["Client & Deal Forms"]
    end
    
    subgraph Server [Django REST API]
        AuthRouter["Authentication Endpoints"]
        CRMRouter["ModelViewSets"]
        Utils["Validation Engine"]
    end
    
    subgraph Database [SQLite]
        User["User (Auth)"]
        ClientModel["SambhavitClient (Lead)"]
        DealModel["BiriyaDeal (Deal)"]
    end
    
    Auth -->|"POST Credentials"| AuthRouter
    Dash -->|"GET Data (Token)"| CRMRouter
    Forms -->|"POST Data"| CRMRouter
    CRMRouter -->|"Run Validations"| Utils
    Utils -->|"Check email / amount"| CRMRouter
    CRMRouter -->|"Filter by request.user"| ClientModel
    ClientModel -->|"1:N Relation"| DealModel
```

## ✨ Features

- **Strict Data Isolation**: The backend aggressively scopes data to the currently authenticated user (`request.user`). Sales representatives can only view and manage their own leads and deals, ensuring strict data privacy within the CRM.
- **Relational Pipeline Engine**: A robust relational database schema linking Leads (`SambhavitClient`) directly to their associated Sales Deals (`BiriyaDeal`), allowing for complex pipeline tracking.
- **Custom Validation Utilities**: Extracted business logic rules (`jachai_koro_taka`, `email_thik_ase_kina`) ensure data integrity before anything is committed to the database, preventing invalid deal amounts or malformed contact info.
- **Full Authentication Flow**: Complete end-to-end user registration and JWT-based login seamlessly integrated into the React frontend.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `SambhavitClient` for Lead, `BiriyaDeal` for Deal, `jachai_koro_taka` for validation) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Setup & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+

### Backend Setup
1. **Clone the repository**:
   ```bash
   git clone https://github.com/12345Shahid/SuperclassCRM.git
   cd SuperclassCRM/superclass_crm_backend
   ```
2. **Install Dependencies**:
   ```bash
   python -m venv venv
   source venv/bin/activate
   pip install django djangorestframework django-cors-headers
   ```
3. **Run Migrations & Server**:
   ```bash
   python manage.py migrate
   python manage.py runserver
   ```

### Frontend Setup
1. **Navigate to the frontend**:
   ```bash
   cd ../superclass_crm_frontend
   ```
2. **Install & Run**:
   ```bash
   npm install
   npm run dev
   ```

## 📜 License
MIT License
