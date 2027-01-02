# 👓 OptiMate – Optical Shop Management System

**A modern, offline-first Windows desktop application designed to simplify and manage the daily operations of an optical shop.**

OptiMate brings customer management, eye examinations, prescriptions, spectacle orders, inventory, billing, laboratory operations, and business reporting together in one centralized application.

Built with Electron, React, TypeScript, SQLite, and Prisma ORM, OptiMate provides a reliable desktop management solution with local data storage and automatic application updates.

---

## ✨ Features

### 1. Dashboard
- Centralized overview of shop operations.
- Quick access to all application modules.
- Business activity summaries.
- Easy navigation and workflow management.

### 2. Customer Management
- Add, edit, search, and manage customer records.
- Automatically generated customer IDs.
- Maintain customer contact information.
- Dedicated customer profiles.
- Prevent deletion of customers linked to existing records.

### 3. Eye Examinations & Prescriptions
- Record and maintain eye examination details.
- Separate right-eye and left-eye measurements.
- Create and manage optical prescriptions.
- Maintain previous examination and prescription history.
- Access records directly through customer profiles.

### 4. Spectacle Order Management
- Create and manage spectacle orders.
- Link orders with customer profiles.
- Track order progress and delivery status.
- Maintain complete order history.
- Automatic financial-year-based order numbering.

### 5. Frame Inventory
- Maintain spectacle frame records.
- Manage frame stock information.
- Track frame availability.
- Organize inventory records.

### 6. Lens Purchase Management
- Record and manage lens purchases.
- Maintain purchase-related information.
- Organize lens procurement records.

### 7. Laboratory Management
- Manage laboratory orders.
- Track lens processing and order progress.
- Maintain laboratory-related information.
- Monitor order completion.

### 8. Billing & Invoicing
- Generate customer invoices.
- Manage billing records and payment history.
- Support multiple payment methods:
  - Cash
  - UPI
  - Card
  - Bank Transfer
  - Other
- Track billing and delivery statuses.
- Configure GST settings.
- Generate professional A4 and short-format invoices.
- PDF invoice export.

### 9. Appointments
- Schedule customer appointments.
- Maintain appointment information.
- Track upcoming and completed appointments.

### 10. Reports
- Generate business reports.
- Review sales and billing information.
- Monitor shop operations.
- Export reports as PDF.

### 11. Data Export & Historical Migration
- Export application data.
- Import historical optical shop records.
- Support Excel-based historical register migration.
- Organize historical records using Indian financial-year conventions.

### 12. Settings & Security
- Secure administrator authentication.
- Initial administrator account setup.
- Password change functionality.
- Account recovery using recovery codes.
- Shop profile configuration.
- Application settings and data management.

### 13. Automatic Updates
- Integrated application update system.
- Check for available updates.
- Download updates through the application.
- Install updates without requiring manual reinstallation.
- Preserve existing application data during updates.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Electron | Windows desktop application |
| React | User interface |
| TypeScript | Application development |
| Node.js | Desktop backend runtime |
| SQLite | Local database |
| Prisma ORM | Database management |
| better-sqlite3 | SQLite database adapter |
| Vite | Development and build tooling |
| Electron Builder | Windows application packaging |
| Electron Updater | Automatic application updates |
| Lucide React | Icons and interface elements |
| XLSX | Excel import and export |

---

## 🏗️ Application Architecture

OptiMate follows a modular Electron desktop architecture.

- **Frontend:** React and TypeScript.
- **Desktop Framework:** Electron.
- **Backend:** Node.js with Electron IPC.
- **Database:** Local SQLite database.
- **ORM:** Prisma.
- **Build System:** Vite and Electron Builder.
- **Updates:** Electron Updater with GitHub Releases.

The application uses a local database, allowing day-to-day shop operations without depending on a continuously available internet connection.

Internet access is required for checking and downloading application updates.

---

## 🔐 Security & Data Storage

- Administrator-based authentication.
- Passwords secured using Node.js cryptographic password hashing.
- Protected IPC operations.
- Electron context isolation enabled.
- Local SQLite database storage.
- Database migrations for application updates.
- Existing customer, order, and billing data retained across supported application updates.

**Database location (Windows):**

```text
%APPDATA%\optimate\production.db
```

Application data is stored locally on the computer and is not automatically synchronized between computers.

Regular database backups are recommended.

---

## 💻 Installation

### Windows Installer

Download the latest Windows installer from the GitHub Releases page.

**[Download Latest Release](https://github.com/AayushPAdwal/OptiMate/releases/latest)**

1. Download the latest `OptiMate Setup.exe` installer.
2. Run the installer.
3. Select the installation location.
4. Complete the installation.
5. Launch OptiMate.
6. Create your administrator account on first-time setup.
7. Log in and configure your shop profile.

### System Requirements

| Requirement | Details |
|---|---|
| Operating System | Windows 10 / Windows 11 |
| Architecture | 64-bit |
| Processor | Intel or AMD |
| RAM | 8 GB recommended |
| Storage | SSD recommended |
| Internet | Not required for regular offline operations |

---

## 👨‍💻 Development Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone Repository

```bash
git clone https://github.com/AayushPAdwal/OptiMate.git

cd OptiMate
```

### Install Dependencies

```bash
npm install
```

### Run in Development Mode

```bash
npm run dev
```

Use the scripts configured in `package.json` for additional development and production build tasks.

---

## 📦 Distribution & Updates

OptiMate is distributed as a Windows installer using Electron Builder.

The application uses GitHub Releases as its update distribution source.

The integrated updater supports:

- Update availability checks.
- Manual update downloads initiated from the application.
- Installation of downloaded updates.
- Database migration during application startup.
- Retention of existing production data during supported upgrades.

---

## 🎯 Project Objectives

- Digitize everyday optical shop operations.
- Reduce manual paperwork and record keeping.
- Centralize customer and prescription information.
- Simplify billing and invoicing.
- Improve spectacle order tracking.
- Organize frame inventory and lens purchases.
- Maintain historical customer and business records.
- Provide reliable offline-first desktop software.

---

## 👨‍💻 Developer

**Aayush Ganesh Padwal**

- GitHub: [AayushPAdwal](https://github.com/AayushPAdwal)
- Project Repository: [OptiMate](https://github.com/AayushPAdwal/OptiMate)

---

## 📌 Project Status

**Completed – Core application modules implemented and Windows installer distribution established.**

---

<p align="center">
  <strong>OptiMate – Simplifying Optical Shop Management.</strong>
</p>
