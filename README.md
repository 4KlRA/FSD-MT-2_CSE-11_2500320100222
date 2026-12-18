# Hotel Management System – Backend

## 1. Project Overview

The backend of the Hotel Management System is developed using Node.js, Express.js, and MongoDB. It provides RESTful APIs for managing hotel rooms, customer registrations, and room bookings.

The system supports room management, customer management, booking creation, booking retrieval, and booking cancellation.

## 2. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web application framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling library.
- **dotenv** – Environment variable management.
- **CORS** – Cross-Origin Resource Sharing.
- **express-validator** – Request data validation.
- **Nodemon** – Automatic server restarting during development.

## 3. Project Structure

```text
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── roomController.js
│   ├── customerController.js
│   └── bookingController.js
├── middleware/
│   ├── errorMiddleware.js
│   └── validateMiddleware.js
├── models/
│   ├── Room.js
│   ├── Customer.js
│   └── Booking.js
├── routes/
│   ├── roomRoutes.js
│   ├── customerRoutes.js
│   └── bookingRoutes.js
├── validators/
│   ├── roomValidator.js
│   ├── customerValidator.js
│   └── bookingValidator.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 4. Installation and Setup

### Prerequisites

- Node.js and npm installed.
- MongoDB installed and running locally, or a MongoDB Atlas connection string.
- Postman for API testing.

### Step 1: Navigate to the backend directory

```bash
cd backend
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/hotel_management
```

For MongoDB Atlas, replace the connection string with your Atlas URI.

### Step 4: Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

## 5. Database Models

### Room Model

Stores hotel room information.

- `roomNo` – Room number.
- `roomType` – Single, Double, or Deluxe.
- `pricePerNight` – Room price per night.
- `capacity` – Maximum guest capacity.
- `amenities` – List of available facilities.
- `status` – Availability or maintenance status.

### Customer Model

Stores customer registration details.

- `customerName` – Customer's full name.
- `email` – Customer's email address.
- `phone` – Contact number.
- `address` – Residential address.
- `idProofType` – Aadhaar, Passport, or Driving License.
- `createdAt` – Registration date.

### Booking Model

Stores room booking information.

- `customerId` – Reference to the Customer model.
- `roomId` – Reference to the Room model.
- `checkInDate` – Check-in date.
- `checkOutDate` – Check-out date.
- `numberOfGuests` – Number of guests.
- `totalAmount` – Total booking amount.
- `bookingStatus` – Confirmed or Cancelled.
- `bookingDate` – Booking creation date.

## 6. API Endpoints

Base URL:

```text
http://localhost:5000/api
```

### Room Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/rooms` | Add a new room |
| GET | `/rooms` | Retrieve all rooms |
| GET | `/rooms/:id` | Retrieve room by ID |
| PUT | `/rooms/:id` | Update room details |
| DELETE | `/rooms/:id` | Delete a room |

### Customer Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/customers` | Register a customer |
| GET | `/customers` | Retrieve all customers |
| GET | `/customers/:id` | Retrieve customer by ID |
| PUT | `/customers/:id` | Update customer details |
| DELETE | `/customers/:id` | Delete a customer |

### Booking Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/bookings` | Create a room booking |
| GET | `/bookings` | Retrieve all bookings |
| GET | `/bookings/:id` | Retrieve booking by ID |
| GET | `/bookings/customer/:customerId` | Retrieve bookings by customer ID |
| PUT | `/bookings/:id/cancel` | Cancel a booking |

## 7. Booking Functionality

The booking module includes the following operations:

1. Validates customer and room IDs.
2. Checks whether the customer and room exist.
3. Checks room maintenance status.
4. Verifies that the number of guests does not exceed room capacity.
5. Validates check-in and check-out dates.
6. Prevents overlapping confirmed bookings.
7. Calculates the total booking amount based on the number of nights and room price.
8. Maintains booking status as either `confirmed` or `cancelled`.
9. Populates customer and room details when retrieving bookings.

The total booking amount is calculated by:

```text
Total Amount = Number of Nights × Price Per Night
```

## 8. Error Handling

The backend uses centralized error-handling middleware to manage:

- Invalid request data.
- Missing resources.
- Duplicate database entries.
- Invalid MongoDB ObjectIds.
- Mongoose validation errors.
- Internal server errors.

HTTP status codes are used to indicate the result of API requests.

## 9. API Testing

The APIs can be tested using Postman.

Recommended testing sequence:

1. Create a room.
2. Register a customer.
3. Create a booking using the generated room and customer IDs.
4. Retrieve all bookings.
5. Retrieve an individual booking.
6. Retrieve bookings associated with a customer.
7. Cancel a booking.
