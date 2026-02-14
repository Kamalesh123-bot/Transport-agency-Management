# Transport Agency Management System

A full-stack React + Django application for managing a transport agency.

## Features
- **User Authentication**: Signup, Login, Forgot Password (OTP based).
- **Role Management**: Admin (3 admins pre-configured) and Users.
- **Transport Management**:
  - Manage Vehicles (Bus, Moto, Truck, Sedan).
  - Manage Routes and Pricing.
  - Booking System.
- **Dashboards**: Dedicated User and Admin dashboards.
- **Premium Design**: Responsive UI with modern styling.

## Tech Stack
- Frontend: React, React Router, Axios, CSS Modules/Global CSS.
- Backend: Django, Django REST Framework, SimpleJWT.
- Database: SQLite (Default).

## Setup Instructions

### 1. Backend
Navigate to `backend/` and install requirements:
```bash
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt
```
Run migrations and start server:
```bash
python manage.py migrate
python seed_users.py  # Creates admin users
python manage.py runserver
```

### 2. Frontend
Navigate to `frontend/` and install dependencies:
```bash
npm install
npm run dev
```

## Admin Credentials
- **SuperAdmin**: admin / adminpass
- **Admin 1**: admin1 / adminpass
- **Admin 2**: admin2 / adminpass
- **Admin 3**: admin3 / adminpass
