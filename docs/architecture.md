# BARAConnect – System Architecture & Security Design

This document details the system architecture, component breakdown, data flow, and security mechanisms implemented in the BARAConnect platform.

---

## 1. System Architecture Overview

BARAConnect is architected as a modular, layered backend service built with **NestJS**, communicating with a **MySQL** relational database. The system follows the MVC / Service-Controller pattern enforced by NestJS, ensuring clear separation of concerns across controllers, services, repositories, and guards.

```
┌────────────────────────────────────────────────────────┐
│                        Clients                         │
│       (Web Browser / Mobile App / Admin Dashboard)     │
└──────────────────────────┬─────────────────────────────┘
                           │ HTTPS / REST (Bearer JWT)
                           ▼
┌────────────────────────────────────────────────────────┐
│                   NestJS Application                   │
│  ┌──────────────────────────────────────────────────┐  │
│  │                 Authentication                   │  │
│  │   (JwtAuthGuard, RolesGuard, OwnershipGuard)     │  │
│  └───────────────────────┬──────────────────────────┘  │
│                          ▼                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │               Controllers & DTOs                 │  │
│  │   (/api/v1/auth, /residents, /certificates, etc.)│  │
│  └───────────────────────┬──────────────────────────┘  │
│                          ▼                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │                 Business Services                │  │
│  └───────────────────────┬──────────────────────────┘  │
└──────────────────────────┼─────────────────────────────┘
                           │ TypeORM / SQL
                           ▼
┌────────────────────────────────────────────────────────┐
│                      MySQL Database                    │
│   (UserAccount, Resident, InfoChangeRequest, etc.)     │
└────────────────────────────────────────────────────────┘
```

---

## 2. Authentication & Authorization Flow

### Authentication Sequence
1. **Login Request:** The user submits credentials (`username` and `password`) to `/api/v1/auth/login`.
2. **Credential Verification:** The server queries the `UserAccount` table, verifies the account status (`Active`), and compares the submitted password against the stored `PasswordHash` using `bcrypt`.
3. **Token Generation:** Upon successful verification, the server issues a signed JSON Web Token (JWT) containing standard claims (`sub`, `username`, `role`).
4. **Protected Requests:** Subsequent requests to protected endpoints include the token in the `Authorization: Bearer <token>` header.
5. **Guard Enforcement:**
   - **`JwtAuthGuard`**: Validates the cryptographic signature and expiration of the JWT.
   - **`RolesGuard`**: Checks whether the user's role (`Admin`, `Barangay Official`, `Resident`) meets the endpoint's access requirements.
   - **Record Ownership Check:** Validates whether the user is permitted to access specific resource records (e.g., residents accessing only their own requests).

---

## 3. Security Design & Mitigations

| Security Measure | Purpose | Implementation Strategy |
| :--- | :--- | :--- |
| **Password Hashing** | Securely store passwords | Hashed using `bcrypt` with salt rounds; plain-text passwords are never stored or logged. |
| **Transport Encryption** | Protect transit data | All HTTP traffic enforced over HTTPS/TLS to intercept-proof credentials and tokens. |
| **Stateless JWT Auth** | Verify user sessions | Cryptographically signed tokens with configurable expiration (e.g., 15 minutes). |
| **Role-Based Access Control (RBAC)** | Restrict privileged operations | Granular access policies enforced via NestJS guards for Admin, Official, and Resident roles. |
| **Input Validation & DTOs** | Prevent malformed inputs | `class-validator` and `class-transformer` pipes validate incoming request bodies and query parameters. |
| **Rate Limiting** | Prevent brute-force attacks | API rate limiters restrict excessive login attempts and payload flooding. |
| **Record Ownership Checks** | Isolate user data | Ensures residents can only view/modify their own profile data and submitted requests. |
