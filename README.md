# 🔐 TrustVault — Secure Banking Platform

A full-stack banking web application demonstrating core cybersecurity concepts including Multi-Factor Authentication (MFA), Role-Based Access Control (ACL), AES/RSA hybrid encryption, digital signatures, and Base64 encoding.

---

## 📸 Screenshots

| Login (Dark Glassmorphism) | 2FA Verification |
|---|---|
| Unified login with step indicator | OTP code input with animated transition |

---

## 🏗️ Architecture

```
TrustVault/
├── client/                  # React Frontend (CRA)
│   └── src/
│       ├── auth/            # Login + OTP (unified 2-step)
│       ├── dashboard/       # Customer, Admin, Auditor dashboards
│       ├── components/      # TransferModal, SecuritySettings
│       └── api/             # Axios instance + auth headers
│
└── server/                  # Node.js + Express Backend
    ├── controllers/         # Auth controller (register, login, OTP)
    ├── routes/              # Auth, User, Account, Transaction, Encoding
    ├── models/              # Mongoose schemas (User, Account, Transaction)
    ├── middleware/           # mockAuth, authorize, ACL middleware
    ├── utils/               # AES, RSA, signature, encoding utilities
    ├── config/              # ACL permission matrix
    └── keys/                # RSA key pair (auto-generated)
```

---

## 🔑 Cybersecurity Features

### 1. Multi-Factor Authentication (MFA)
- User logs in with **username + password**
- Server generates a **6-digit OTP** (printed to server console)
- User must enter the OTP to complete login
- OTP expires after 5 minutes

### 2. Role-Based Access Control (ACL Matrix)
| Resource       | ADMIN          | CUSTOMER         | AUDITOR    |
|---------------|----------------|------------------|------------|
| **Users**     | Read, Write    | —                | —          |
| **Accounts**  | Read           | Read, Write      | —          |
| **Transactions** | Read        | Read, Write      | Read       |

### 3. Hybrid Encryption (AES + RSA)
- **AES-256-CBC** encrypts sensitive data (balance, card number)
- **RSA-2048** encrypts the AES session key (key exchange)
- Data stored encrypted in MongoDB; decrypted on-demand by Admin

### 4. Digital Signatures
- Transactions are **hashed with SHA-256** and **signed with RSA private key**
- Auditors can **verify transaction integrity** using the public key
- Detects any tampering of transaction data

### 5. Base64 Encoding/Decoding
- Demonstration endpoint for encoding/decoding arbitrary data
- Shows the difference between **encoding** (reversible) and **encryption** (key-required)

---

## 👥 User Roles & Dashboards

### Customer Dashboard
- View profile
- Create bank account (data encrypted with AES+RSA)
- Make transactions (digitally signed)
- Transfer funds (3-step modal)
- Security settings (sessions, 2FA toggle, password change)

### Admin Dashboard
- View all registered users
- View decrypted customer account details
- Security settings

### Auditor Dashboard
- Verify transaction integrity (digital signature validation)
- Access transaction history (ACL-protected)
- Security settings

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Atlas or local instance)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd TrustVault
```

### 2. Configure Environment Variables

**Server** (`server/.env`):
```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/trustvault
PORT=3000
JWT_SECRET=your_secret_key
OTP_EXPIRY_MINUTES=5
ENCRYPTION_KEY_LENGTH=32
```

**Client** (`client/.env`):
```env
PORT=3001
```

### 3. Install Dependencies
```bash
# Server
cd server
npm install

# Client
cd ../client
npm install
```

### 4. Start the Application
```bash
# Terminal 1 — Start Server
cd server
npm start
# Server runs on http://localhost:3000

# Terminal 2 — Start Client
cd client
npm start
# Client runs on http://localhost:3001
```

### 5. Register a User
Use Postman or curl to register:
```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "demo",
  "password": "demo1234",
  "role": "CUSTOMER"
}
```
Available roles: `CUSTOMER`, `ADMIN`, `AUDITOR`

### 6. Login
1. Enter credentials on the login page
2. Check the **server terminal** for the 6-digit OTP
3. Enter the OTP to complete login

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login (returns OTP prompt) |
| POST | `/api/auth/verify-otp` | Verify OTP to complete login |

### Users
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users/me` | Any | Get own profile |
| GET | `/api/users` | Admin | List all users |
| POST | `/api/users` | Admin | Create user |

### Accounts
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/account/create` | Customer | Create encrypted account |
| GET | `/api/account/:username` | Admin | View decrypted account |
| POST | `/api/account/modify` | Customer | Modify account (ACL demo) |
| GET | `/api/account/view` | Customer/Admin | View account (ACL demo) |

### Transactions
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/transaction` | Customer | Create signed transaction |
| GET | `/api/transaction/:id/verify` | Any | Verify transaction signature |
| GET | `/api/transactions/view` | Admin/Auditor/Customer | View history (ACL demo) |

### Encoding
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/encode` | Base64 encode data |
| POST | `/api/decode` | Base64 decode data |

---

## 🛡️ Security Implementation Details

### Password Storage
Passwords are hashed using **bcrypt** with a salt factor of 10. Plain-text passwords are never stored.

### Mock Authentication
This project uses **header-based mock authentication** (`x-user-role`, `x-username`) for demonstration purposes. In production, this would be replaced with JWT tokens.

### RSA Key Management
RSA-2048 key pairs are **auto-generated** on first server start and stored in `server/keys/`. These are used for:
- Encrypting AES session keys (hybrid encryption)
- Signing transaction data (digital signatures)

### Encryption Flow
```
Client → [plaintext] → Server
Server → AES Key (random 256-bit)
Server → RSA Encrypt(AES Key) → stored
Server → AES Encrypt(data, AES Key) → stored
Admin View → RSA Decrypt(AES Key) → AES Decrypt(data) → plaintext
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Axios |
| **Backend** | Node.js, Express |
| **Database** | MongoDB (Mongoose ODM) |
| **Encryption** | Node.js `crypto` (AES-256-CBC, RSA-2048) |
| **Hashing** | bcrypt (passwords), SHA-256 (signatures) |
| **Styling** | Custom CSS (dark theme, glassmorphism) |

---

## 📄 License

This project is for **educational/demonstration purposes** as part of a Cybersecurity course.
