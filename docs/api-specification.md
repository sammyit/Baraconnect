# BARAConnect – REST API Specification

All BARAConnect endpoints follow standard RESTful design principles, using `/api/v1` as the base URI prefix, JSON for request/response payloads, and standard HTTP status codes.

---

## Base URL
`https://api.baraconnect.gov.ph/api/v1`

---

## Authentication Endpoints

### 1. User Login
- **Method:** `POST`
- **Endpoint:** `/auth/login`
- **Access:** Public

#### Request Body
```json
{
  "username": "juan123",
  "password": "UserPassword123"
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Login successful.",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiJ9.example.signature",
    "tokenType": "Bearer",
    "expiresIn": 900
  }
}
```

---

### 2. Get Current User Profile
- **Method:** `GET`
- **Endpoint:** `/auth/me`
- **Access:** Authenticated (Bearer Token required)

#### Success Response (200 OK)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User information retrieved successfully.",
  "data": {
    "userId": 1,
    "username": "juan123",
    "role": "Resident",
    "accountStatus": "Active"
  }
}
```

---

## Protected Endpoints

### 3. Retrieve All User Accounts
- **Method:** `GET`
- **Endpoint:** `/user-accounts`
- **Access:** Admin Only

#### Success Response (200 OK)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "User accounts retrieved successfully.",
  "data": [
    {
      "userId": 1,
      "username": "juan123",
      "role": "Resident",
      "accountStatus": "Active",
      "createdAt": "2026-11-26T09:00:00Z"
    },
    {
      "userId": 2,
      "username": "maria123",
      "role": "Barangay Official",
      "accountStatus": "Active",
      "createdAt": "2026-11-26T09:30:00Z"
    }
  ]
}
```

---

### 4. Register a New Resident
- **Method:** `POST`
- **Endpoint:** `/residents`
- **Access:** Barangay Official Only

#### Request Body
```json
{
  "userId": 1,
  "firstName": "Juan",
  "middleName": "Dela",
  "lastName": "Cruz",
  "birthDate": "1990-05-15",
  "sex": "Male",
  "address": "123 Barangay St.",
  "contactNumber": "09123456789",
  "email": "juan@example.com"
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Resident registered successfully.",
  "data": {
    "residentID": 1,
    "firstName": "Juan",
    "lastName": "Cruz",
    "dateRegistered": "2026-11-26T10:00:00Z"
  }
}
```

---

### 5. Submit Information Change Request
- **Method:** `POST`
- **Endpoint:** `/info-change-requests`
- **Access:** Resident Only

#### Request Body
```json
{
  "residentID": 1,
  "fieldToChange": "ContactNumber",
  "currentValue": "09123456789",
  "requestedValue": "09987654321",
  "requestReason": "Updated mobile number."
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Information change request submitted successfully.",
  "data": {
    "changeRequestID": 1,
    "requestStatus": "Pending",
    "submittedAt": "2026-11-26T10:15:00Z"
  }
}
```

---

### 6. Review Information Change Request
- **Method:** `PATCH`
- **Endpoint:** `/info-change-requests/{id}`
- **Access:** Barangay Official Only

#### Request Body
```json
{
  "reviewedByUserID": 2,
  "requestStatus": "Approved"
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Information change request updated successfully.",
  "data": {
    "changeRequestID": 1,
    "requestStatus": "Approved",
    "reviewedAt": "2026-11-26T11:00:00Z"
  }
}
```

---

### 7. Submit Certificate Request
- **Method:** `POST`
- **Endpoint:** `/certificate-requests`
- **Access:** Resident Only

#### Request Body
```json
{
  "residentID": 1,
  "certificateType": "Barangay Clearance",
  "purpose": "Employment"
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Certificate request submitted successfully.",
  "data": {
    "certificateRequestID": 1,
    "certificateType": "Barangay Clearance",
    "requestStatus": "Pending",
    "dateRequested": "2026-11-26T11:30:00Z"
  }
}
```

---

### 8. Create Barangay Event
- **Method:** `POST`
- **Endpoint:** `/barangay-events`
- **Access:** Barangay Official Only

#### Request Body
```json
{
  "createdByUserID": 2,
  "eventTitle": "Community Cleanup Drive",
  "description": "Monthly barangay-wide sanitation and tree planting.",
  "eventDate": "2026-12-05",
  "eventTime": "08:00:00",
  "location": "Barangay Covered Court"
}
```

#### Success Response (201 Created)
```json
{
  "success": true,
  "statusCode": 201,
  "message": "Barangay event created successfully.",
  "data": {
    "eventID": 1,
    "eventTitle": "Community Cleanup Drive",
    "eventStatus": "Upcoming",
    "createdAt": "2026-11-26T12:00:00Z"
  }
}
```

---

## Error Handling & Standard Error Codes

BARAConnect returns standardized JSON error responses.

### Example 401 Unauthorized
```json
{
  "success": false,
  "statusCode": 401,
  "message": "Unauthorized.",
  "errors": ["A valid JWT token is required."],
  "timestamp": "2026-11-26T10:00:00Z"
}
```

### Example 403 Forbidden
```json
{
  "success": false,
  "statusCode": 403,
  "message": "Access denied.",
  "errors": ["Only Admin users can view user accounts."],
  "timestamp": "2026-11-26T10:00:00Z"
}
```
