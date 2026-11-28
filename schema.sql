-- BARAConnect MySQL Database Schema (Laboratory Activity 04 Data Dictionary)
-- Course: ITEC 116 — Systems Integration and Architecture 2

CREATE DATABASE IF NOT EXISTS baraconnect;
USE baraconnect;

-- 1. UserAccount Table
CREATE TABLE IF NOT EXISTS user_accounts (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    PasswordHash VARCHAR(255) NOT NULL,
    Role VARCHAR(20) NOT NULL CHECK (Role IN ('Admin', 'Barangay Official', 'Resident')),
    AccountStatus VARCHAR(20) NOT NULL DEFAULT 'Active' CHECK (AccountStatus IN ('Active', 'Inactive')),
    CreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Resident Table
CREATE TABLE IF NOT EXISTS residents (
    ResidentID INT AUTO_INCREMENT PRIMARY KEY,
    UserID INT NOT NULL UNIQUE,
    FirstName VARCHAR(50) NOT NULL,
    MiddleName VARCHAR(50) NULL,
    LastName VARCHAR(50) NOT NULL,
    BirthDate DATE NOT NULL,
    Sex VARCHAR(10) NOT NULL,
    Address VARCHAR(255) NOT NULL,
    ContactNumber VARCHAR(20) NULL,
    Email VARCHAR(100) NULL,
    DateRegistered DATE NOT NULL,
    CONSTRAINT fk_resident_user FOREIGN KEY (UserID) REFERENCES user_accounts(UserID) ON DELETE CASCADE
);

-- 3. InfoChangeRequest Table
CREATE TABLE IF NOT EXISTS info_change_requests (
    ChangeRequestID INT AUTO_INCREMENT PRIMARY KEY,
    ResidentID INT NOT NULL,
    ReviewedByUserID INT NULL,
    FieldToChange VARCHAR(50) NOT NULL,
    CurrentValue VARCHAR(255) NULL,
    RequestedValue VARCHAR(255) NOT NULL,
    RequestReason TEXT NULL,
    RequestStatus VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (RequestStatus IN ('Pending', 'Approved', 'Rejected')),
    SubmittedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ReviewedAt DATETIME NULL,
    CONSTRAINT fk_inforeq_resident FOREIGN KEY (ResidentID) REFERENCES residents(ResidentID) ON DELETE CASCADE,
    CONSTRAINT fk_inforeq_reviewer FOREIGN KEY (ReviewedByUserID) REFERENCES user_accounts(UserID) ON DELETE SET NULL
);

-- 4. CertificateRequest Table
CREATE TABLE IF NOT EXISTS certificate_requests (
    CertificateRequestID INT AUTO_INCREMENT PRIMARY KEY,
    ResidentID INT NOT NULL,
    ProcessedByUserID INT NULL,
    CertificateType VARCHAR(100) NOT NULL,
    Purpose VARCHAR(255) NOT NULL,
    RequestStatus VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (RequestStatus IN ('Pending', 'Approved', 'Rejected')),
    DateRequested DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    DateReviewed DATETIME NULL,
    CONSTRAINT fk_certreq_resident FOREIGN KEY (ResidentID) REFERENCES residents(ResidentID) ON DELETE CASCADE,
    CONSTRAINT fk_certreq_processor FOREIGN KEY (ProcessedByUserID) REFERENCES user_accounts(UserID) ON DELETE SET NULL
);

-- 5. BarangayEvent Table
CREATE TABLE IF NOT EXISTS barangay_events (
    EventID INT AUTO_INCREMENT PRIMARY KEY,
    CreatedByUserID INT NOT NULL,
    EventTitle VARCHAR(150) NOT NULL,
    Description TEXT NULL,
    EventDate DATE NOT NULL,
    EventTime TIME NOT NULL,
    Location VARCHAR(150) NOT NULL,
    EventStatus VARCHAR(20) NOT NULL DEFAULT 'Published' CHECK (EventStatus IN ('Published', 'Cancelled', 'Completed')),
    CreatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_event_creator FOREIGN KEY (CreatedByUserID) REFERENCES user_accounts(UserID) ON DELETE CASCADE
);
