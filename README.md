# Online Bidding System API

A RESTful backend API for an online auction platform where users can create listings, place bids, track auctions, and manage their watchlists. The system supports role-based access control, secure authentication, and automated auction closure with bid resolution.

Built using **Node.js, Express, PostgreSQL, and Prisma ORM**.

## Overview

The Online Bidding System provides the backend functionality required to operate an auction marketplace. Users can register and authenticate, browse available categories and listings, participate in auctions, and monitor listings they're interested in.

The API enforces auction business rules at the application level to maintain data consistency and ensure that bidding and listing operations follow the expected lifecycle.

## Core Features

### 1. Authentication & Authorization

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication for protected endpoints.
- Role-based access control with `USER` and `ADMIN` roles.
- Middleware-based authentication and permission checks.
- Input validation and structured error responses.

**Authentication flow:**

1. A user registers by providing their account information.
2. The password is hashed before being stored in PostgreSQL.
3. During login, the submitted credentials are verified against the stored password hash.
4. Upon successful authentication, the API issues a JWT access token.
5. Protected endpoints validate the token and identify the authenticated user before processing requests.

### 2. Category Management

- Retrieve available listing categories.
- Organize auction listings by category.
- Associate listings with their corresponding categories.
- Restrict administrative operations based on user roles.

Categories provide a structured way to organize listings and allow users to discover auctions based on their interests.

### 3. Listing Management

Users can create and manage auction listings.

- Create new listings with details such as title, description, starting price, and category.
- Retrieve available listings.
- View individual listing details.
- Update listing information.
- Delete listings when permitted.
- Track listing status throughout its lifecycle.

**Listing lifecycle:**

A newly created listing begins in the `OPEN` state, allowing eligible users to participate in the auction.

While a listing is open, its owner can manage its information. Once the auction is closed, the listing transitions to `SOLD` and its bidding results are finalized.

Only open listings can be modified or deleted.

### 4. Bidding System

The bidding functionality handles auction participation and enforces the rules governing valid bids.

- Place bids on open listings.
- Associate every bid with its bidder and listing.
- Validate bid amounts against the starting price and current highest bid.
- Prevent users from bidding on their own listings.
- Maintain bid history for each auction.
- Automatically resolve bids when a listing is closed.

**Bidding flow:**

1. An authenticated user selects an open listing.
2. The API verifies that the listing exists and is still open.
3. The system checks that the bidder is not the listing owner.
4. The submitted amount must exceed the listing's starting price or the current highest bid.
5. If all validations pass, the bid is persisted in the database.
6. The listing's bidding history is updated through the newly associated bid record.

Invalid bids are rejected before they can affect the auction.

### 5. Auction Closure & Bid Resolution

Closing an auction is one of the central workflows of the application.

When a listing owner closes an eligible listing, the system:

1. Verifies that the authenticated user owns the listing.
2. Confirms that the listing is still open.
3. Identifies the highest bid associated with the listing.
4. Marks the highest bid as `ACCEPTED`.
5. Marks all remaining bids as `REJECTED`.
6. Updates the listing status to `SOLD`.

These database changes are performed within a transaction to ensure that the listing status and bid outcomes remain consistent.

The API also prevents closure when a listing has no bids, when the requesting user is not the owner, or when the listing has already been sold.

### 6. Watchlist Management

Authenticated users can maintain a personal collection of listings they want to follow.

- Add listings to a personal watchlist.
- Retrieve saved listings.
- Remove listings from the watchlist.
- Associate saved listings with their respective users.

The watchlist uses a user-listing relationship to ensure that each user maintains an independent collection of saved auctions.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | REST API framework |
| PostgreSQL | Relational database |
| Prisma ORM | Database access and migrations |
| JWT | Authentication and token verification |
| bcrypt | Password hashing |
| express-validator | Request validation |
| Swagger / OpenAPI | API documentation |
| Morgan | HTTP request logging |

## Architecture

The application follows a layered architecture that separates HTTP handling, business logic, and database operations.

```text
Client
  |
  v
Express Routes
  |
  v
Middleware
(Authentication, Authorization,
 Request Validation)
  |
  v
Controllers
  |
  v
Services
(Business Logic & Rules)
  |
  v
Repositories
  |
  v
Prisma ORM
  |
  v
PostgreSQL
```

**Layer responsibilities:**

- **Routes:** Define API endpoints and connect them to the appropriate middleware and controllers.
- **Middleware:** Handle JWT verification, role-based authorization, and request validation.
- **Controllers:** Process incoming HTTP requests and construct API responses.
- **Services:** Implement application logic and enforce business rules.
- **Repositories:** Encapsulate database queries and data persistence.
- **Prisma ORM:** Provides structured database access and transaction support.

This separation keeps business logic independent of HTTP request handling and database implementation details.

## Database Design

The application uses PostgreSQL with Prisma ORM to manage its relational data.

The primary entities include:

| Model | Responsibility |
|---|---|
| User | Stores account information, credentials, and roles. |
| Category | Organizes listings into categories. |
| Listing | Represents an auction listing and its current status. |
| Bid | Stores individual bids associated with users and listings. |
| Watchlist | Maintains user-specific saved listings. |

The relationships connect users to their listings and bids, listings to categories and bids, and users to saved listings through the watchlist.

The watchlist uses a composite key consisting of `userId` and `listingId` to prevent duplicate entries for the same user-listing combination.

## Live API Documentation

The API is deployed on Render and its interactive Swagger documentation is available here:

**[Explore API Documentation (Swagger UI)](https://online-bidding-system-service.onrender.com/api-docs/)**

(https://online-bidding-system-service.onrender.com/api-docs/)

You can explore available endpoints, view request and response schemas, and test API operations directly through Swagger UI.

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm

### 1. Clone the repository

```bash
git clone https://github.com/mihir1782/Online-Bidding-System-API.git

cd Online-Bidding-System-API
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=8080
NODE_ENV=development
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_jwt_secret"
```

Replace the database connection string and JWT secret with your local configuration.

### 4. Run database migrations

Apply the Prisma migrations to your PostgreSQL database:

```bash
npm run migrate:dev
```

### 5. Start the development server

```bash
npm run dev
```

The API will be available at:

`http://localhost:8080`

Swagger documentation:

`http://localhost:8080/api-docs`

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with automatic restarts. |
| `npm start` | Start the application. |
| `npm run migrate:dev` | Run development database migrations. |
| `npm run migrate:deploy` | Apply pending migrations in deployment environments. |
| `npm run seed:dev` | Execute the development database seed script. |
| `npm run seed:prod` | Execute the production database seed script. |

## Error Handling & Validation

The API uses request validation and centralized error-handling conventions to provide consistent responses.

Common HTTP status codes include:

| Status | Meaning |
|---|---|
| `200` | Request completed successfully. |
| `201` | Resource created successfully. |
| `400` | Invalid request or business rule violation. |
| `401` | Authentication required or invalid credentials/token. |
| `403` | Authenticated user does not have permission. |
| `404` | Requested resource not found. |
| `409` | Resource conflict, such as an existing account. |
| `500` | Unexpected server error. |

Validation errors use a structured response format to help API consumers identify and correct invalid requests.

## Key Engineering Considerations

- **Security:** Password hashing and JWT-based authentication protect user accounts and restricted operations.
- **Authorization:** Role-based middleware and ownership checks prevent unauthorized actions.
- **Data Integrity:** Prisma transactions maintain consistency during multi-step auction closure.
- **Business Rule Enforcement:** Bid validation prevents invalid auction participation and conflicting operations.
- **Separation of Concerns:** Layered architecture keeps routing, business logic, and persistence independently organized.
- **API Documentation:** OpenAPI and Swagger UI make endpoints discoverable and testable.

## Database Setup Note

The database used for the original project was provided through the course autograder. No separate database instance or database setup was provided to students.

If you are downloading and running this project independently, you will need to create your own PostgreSQL database, configure the `DATABASE_URL` in your `.env` file, and run the Prisma migrations.

## Project Information

**Project:** Online Bidding System API  
**Course:** ITIS 4166 – Backend Application Development  
**Technology:** Node.js, Express, PostgreSQL, Prisma ORM  
**Repository:** [GitHub](https://github.com/mihir1782/Online-Bidding-System-API)

