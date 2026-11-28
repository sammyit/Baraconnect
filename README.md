# BARAConnect 🏛️
### Barangay Management & Resident Services System

[![NestJS](https://img.shields.io/badge/Backend-NestJS-e0234e?style=flat-square&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JWT](https://img.shields.io/badge/Auth-JWT%20%2F%20RBAC-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

BARAConnect is a centralized, secure digital platform designed for local government units (Barangays) to manage resident records, process certificate and information change requests, and coordinate community events. Built on a robust **NestJS** backend and **MySQL** database, BARAConnect ensures secure, role-based access control (RBAC) and streamlined citizen-official interactions.

---

## 🌟 Key Features

- **User Authentication & Role-Based Access Control (RBAC):**
  - Secure login with hashed passwords (`bcrypt`/`Argon2`) and JWT (JSON Web Token) authentication.
  - Three distinct user roles: **Admin**, **Barangay Official**, and **Resident**.
- **Resident Profile Management:**
  - Comprehensive citizen records management with secure profile creation, updates, and verification.
- **Information Change Requests:**
  - Residents can submit requests to update personal information; officials can review, approve, or reject changes.
- **Certificate Request Processing:**
  - Streamlined workflow for requesting and processing barangay certificates (Clearance, Indigency, Residency, etc.).
- **Barangay Events Management:**
  - Creation and management of community events, schedules, and announcements.

---

## 📦 Repository Structure

```tree
BARAConnect/
├── README.md                 # Project overview and documentation index
├── docs/
│   ├── architecture.md       # System design & authentication flow
│   ├── api-specification.md  # Detailed REST API endpoints & payloads
│   └── database-schema.md    # Entity Relationship Diagram & table schemas
├── diagrams/
│   ├── baraconnect_erd.html  # Interactive Mermaid.js ERD diagram
│   ├── auth_flow.html        # Interactive authentication sequence diagram
│   └── system_architecture.html # System architecture diagram
└── final/                    # Original lab submission files & artifacts
```

---

## 🗄️ Database Schema & Entities

The BARAConnect database consists of five core relational entities:

1. **`UserAccount`**: Manages authentication credentials, roles (`Admin`, `Barangay Official`, `Resident`), and account statuses (`Active`, `Inactive`).
2. **`Resident`**: Stores detailed personal information of registered residents, linked 1:0..1 to `UserAccount`.
3. **`InfoChangeRequest`**: Tracks resident requests for personal data updates, reviewed by officials.
4. **`CertificateRequest`**: Tracks requests for official barangay documents and processing statuses.
5. **`BarangayEvent`**: Manages community events created by authorized officials.

👉 *View the full database schema design in [docs/database-schema.md](docs/database-schema.md).*

---

## 🔌 REST API Overview

BARAConnect exposes a versioned REST API (`/api/v1`) secured via JWT Bearer tokens and role guards.

| Method | Endpoint | Description | Access Level |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/login` | Authenticate user & issue JWT | Public |
| `GET` | `/api/v1/auth/me` | Get currently logged-in user profile | Authenticated |
| `GET` | `/api/v1/user-accounts` | Retrieve all registered user accounts | Admin Only |
| `POST` | `/api/v1/residents` | Register a new resident profile | Barangay Official Only |
| `POST` | `/api/v1/info-change-requests` | Submit personal info change request | Resident Only |
| `PATCH`| `/api/v1/info-change-requests/{id}` | Approve/reject info change request | Barangay Official Only |
| `POST` | `/api/v1/certificate-requests` | Submit a certificate request | Resident Only |
| `POST` | `/api/v1/barangay-events` | Create a new barangay community event | Barangay Official Only |

👉 *Explore complete API specifications, request/response payloads, and error codes in [docs/api-specification.md](docs/api-specification.md).*

---

## 🔒 Security Architecture

- **Password Hashing:** Passwords are never stored in plain text; hashed securely using industry-standard hashing algorithms (`bcrypt`).
- **JWT & Guards:** Stateless authentication using signed JWTs verified by NestJS `JwtAuthGuard` and `RolesGuard`.
- **Record Ownership Validation:** Ensures residents can only access or modify records belonging to their respective profile ID.
- **HTTPS Encryption:** Secure transport layer for all client-server communications.

👉 *Read the full security and architecture design in [docs/architecture.md](docs/architecture.md).*

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MySQL Server (v8.0+)
- npm or yarn package manager

### Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/username/BARAConnect.git
   cd BARAConnect
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=baraconnect_db
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRES_IN=900s
   ```

4. **Run the application:**
   ```bash
   # Development mode
   npm run start:dev

   # Production build
   npm run build
   npm run start:prod
   ```

---

## 👥 Contributors & Acknowledgments

Developed as part of academic and enterprise systems integration design laboratories.  
🤖 *Generated with [Claude Code](https://claude.com/claude-code)*
