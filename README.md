# Mini Hospital Management System

A clean, modular, and interview-ready Mini Hospital Management System built with React and Spring Boot.

## Tech Stack
- **Frontend**: React.js, Bootstrap, Axios, React Router
- **Backend**: Java Spring Boot, Spring Data JPA, Hibernate, REST APIs
- **Database**: MySQL
- **Architecture**: MVC (Model-View-Controller)

## Features
- **Authentication**: Simple login for Admin and Receptionist roles.
- **Patient Management**: Full CRUD (Create, Read, Update, Delete) for patient records.
- **Doctor Management**: View available doctors and their specializations.
- **Appointment Booking**: 
  - Schedule appointments for patients with specific doctors.
  - **Double-Booking Prevention**: Logic to ensure a doctor isn't booked for the same time twice.
- **Billing**: Automatic consultation fee generation (₹500) upon appointment booking.

## Setup Instructions

### 1. Database Setup
- Install MySQL and create a database named `hospital_db`.
- (Optional) Run `database_init.sql` to seed initial data.

### 2. Backend Setup
- Navigate to the `backend` folder.
- Update `src/main/resources/application.properties` with your MySQL credentials.
- Run the application: `mvn spring-boot:run`

### 3. Frontend Setup
- Navigate to the `frontend` folder.
- Install dependencies: `npm install`
- Start the development server: `npm run dev`
- Open `http://localhost:3000` in your browser.

## API Endpoints
- `POST /api/auth/login`: Authenticate users.
- `GET/POST /api/patients`: Manage patients.
- `GET/POST /api/doctors`: Manage doctors.
- `GET/POST /api/appointments`: Schedule and view appointments.
- `GET /api/billing`: View generated bills.

## Default Credentials
- **Admin**: `admin` / `admin123`
- **Receptionist**: `receptionist` / `rect123`
