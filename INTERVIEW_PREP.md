# Interview Preparation & Project Explanation

## 1. Architecture Overview
The project follows the **MVC (Model-View-Controller)** pattern:
- **Model**: JPA Entities (`Patient`, `Doctor`, etc.) represent the database schema.
- **View**: React components provide the user interface.
- **Controller**: Spring Boot REST Controllers handle HTTP requests and bridge the View and Model.

## 2. Data Flow
1. **Request**: The React frontend sends an HTTP request using **Axios**.
2. **Controller**: The REST Controller receives the request and calls the **Service Layer**.
3. **Service**: The Service layer executes business logic (e.g., checking for double-bookings).
4. **Repository**: The Repository interface interacts with the **MySQL** database via **Spring Data JPA**.
5. **Response**: The data flows back through the service and controller as a JSON response to the frontend.

## 3. Key Challenge: Double Booking Logic
**Question**: How did you handle double bookings?
**Answer**: In the `AppointmentService`, before saving a new appointment, I query the `AppointmentRepository` for any existing records with the same `doctorId` and `appointmentDate`. If a match is found, I throw a custom Exception, which prevents the save operation and returns an error message to the user.

## 4. Common Interview Questions
1. **Explain the Tech Stack**: "I chose Spring Boot for its robust REST capabilities and Hibernate for ORM. React provides a responsive, component-based UI."
2. **What is JPA/Hibernate?**: "JPA is a specification, and Hibernate is the implementation that maps Java objects to database tables."
3. **Why use Axios instead of Fetch?**: "Axios supports automatic JSON transformation and has a cleaner syntax for interceptors and error handling."
4. **How do you handle CORS?**: "I used the `@CrossOrigin` annotation on controllers to allow requests from the React development server (port 3000) to the backend (port 8080)."

## 5. Future Enhancements
- Integration with an Email API for appointment confirmations.
- Adding a "Doctor Dashboard" for doctors to see their schedule.
- Implementation of JWT for advanced stateless security.
- Adding a search/filter feature for patients and doctors.
