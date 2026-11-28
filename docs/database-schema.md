# BARAConnect – Database Schema & ERD

The BARAConnect database is modeled using MySQL, comprising five core entities designed to handle user accounts, resident profiles, certificate applications, personal data updates, and community events.

---

## 1. Entity Summary Table

| Entity Name | Description | Primary Key (PK) | Foreign Keys (FK) |
| :--- | :--- | :--- | :--- |
| **`UserAccount`** | Stores authentication credentials, roles, and account statuses. | `UserID` | — |
| **`Resident`** | Stores personal details and registration data of residents. | `ResidentID` | `UserID` → `UserAccount.UserID` |
| **`InfoChangeRequest`** | Tracks requests submitted by residents to update personal information. | `ChangeRequestID` | `ResidentID` → `Resident.ResidentID`<br>`ReviewedByUserID` → `UserAccount.UserID` |
| **`CertificateRequest`** | Tracks certificate applications and processing statuses. | `CertificateRequestID` | `ResidentID` → `Resident.ResidentID`<br>`ProcessedByUserID` → `UserAccount.UserID` |
| **`BarangayEvent`** | Stores community activities and event schedules. | `EventID` | `CreatedByUserID` → `UserAccount.UserID` |

---

## 2. Detailed Entity Attributes

### 1. UserAccount
- `UserID` (INT, PK): Unique identifier for the user account.
- `Username` (VARCHAR(50), Unique): Unique login username.
- `PasswordHash` (VARCHAR(255)): Securely hashed password (`bcrypt`).
- `Role` (VARCHAR(20)): Access role (`Admin`, `Barangay Official`, `Resident`).
- `AccountStatus` (VARCHAR(20)): Status of the account (`Active`, `Inactive`).
- `CreatedAt` (DATETIME): Timestamp when the account was created.

### 2. Resident
- `ResidentID` (INT, PK): Unique resident profile identifier.
- `UserID` (INT, FK): Links resident to their login account (`UserAccount.UserID`).
- `FirstName` (VARCHAR(50)): Resident's first name.
- `MiddleName` (VARCHAR(50), Optional): Resident's middle name.
- `LastName` (VARCHAR(50)): Resident's last name.
- `BirthDate` (DATE): Date of birth.
- `Sex` (VARCHAR(10)): Gender (`Male`, `Female`, etc.).
- `Address` (TEXT): Residential address within the barangay.
- `ContactNumber` (VARCHAR(20)): Mobile phone number.
- `Email` (VARCHAR(100)): Email address.
- `DateRegistered` (DATETIME): Timestamp of registration.

### 3. InfoChangeRequest
- `ChangeRequestID` (INT, PK): Unique change request identifier.
- `ResidentID` (INT, FK): Resident requesting the change (`Resident.ResidentID`).
- `ReviewedByUserID` (INT, FK, Optional): Official reviewing the request (`UserAccount.UserID`).
- `FieldToChange` (VARCHAR(50)): Name of the field requested for update.
- `CurrentValue` (TEXT): Current value stored in the database.
- `RequestedValue` (TEXT): New requested value.
- `RequestReason` (TEXT): Justification for the change.
- `RequestStatus` (VARCHAR(20)): Status (`Pending`, `Approved`, `Rejected`).
- `SubmittedAt` (DATETIME): Submission timestamp.
- `ReviewedAt` (DATETIME, Optional): Review timestamp.

### 4. CertificateRequest
- `CertificateRequestID` (INT, PK): Unique certificate request identifier.
- `ResidentID` (INT, FK): Resident requesting the certificate (`Resident.ResidentID`).
- `ProcessedByUserID` (INT, FK, Optional): Official processing the request (`UserAccount.UserID`).
- `CertificateType` (VARCHAR(50)): Type of certificate (e.g., `Clearance`, `Indigency`).
- `Purpose` (TEXT): Purpose of the certificate request.
- `RequestStatus` (VARCHAR(20)): Status (`Pending`, `Approved`, `Claimed`, `Rejected`).
- `DateRequested` (DATETIME): Request timestamp.
- `DateReviewed` (DATETIME, Optional): Review/processing timestamp.

### 5. BarangayEvent
- `EventID` (INT, PK): Unique event identifier.
- `CreatedByUserID` (INT, FK): Official who created the event (`UserAccount.UserID`).
- `EventTitle` (VARCHAR(100)): Title of the event.
- `Description` (TEXT): Detailed description of the event.
- `EventDate` (DATE): Scheduled date.
- `EventTime` (TIME): Scheduled time.
- `Location` (VARCHAR(150)): Venue or location.
- `EventStatus` (VARCHAR(20)): Status (`Upcoming`, `Ongoing`, `Completed`, `Cancelled`).
- `CreatedAt` (DATETIME): Creation timestamp.

---

## 3. Relationships & Cardinality

| Relationship | Cardinality | Description |
| :--- | :--- | :--- |
| **`UserAccount` – `Resident`** | `1 : 0..1` | A user account can have zero or one resident profile. |
| **`Resident` – `InfoChangeRequest`** | `1 : M` | One resident can submit multiple information change requests. |
| **`Resident` – `CertificateRequest`** | `1 : M` | One resident can submit multiple certificate requests. |
| **`UserAccount` – `InfoChangeRequest`** | `1 : M` | An official account can review many information change requests. |
| **`UserAccount` – `CertificateRequest`** | `1 : M` | An official account can process many certificate requests. |
| **`UserAccount` – `BarangayEvent`** | `1 : M` | An official account can create many barangay events. |
