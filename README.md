<div align="center">
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original-wordmark.svg" alt="Next.js" width="100"/>
  &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original-wordmark.svg" alt="Node.js" width="100"/>
  &nbsp;&nbsp;
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original-wordmark.svg" alt="PostgreSQL" width="100"/>

  <br />
  <br />

  <h1>WalletXpress 🚀</h1>
  
  <p>
    <b>The Ultimate Microservices-based E-Wallet & UPI Payment Application</b>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Frontend-Next.js_15-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Database-PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="Postgres" />
    <img src="https://img.shields.io/badge/Caching-Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
    <img src="https://img.shields.io/badge/Gateway-Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=blue" alt="Razorpay" />
    <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  </p>

  <p>
    <i>Seamless peer-to-peer transfers, UPI payments, wallet recharges, and real-time bank payouts. Built with security, speed, and modern design in mind.</i>
  </p>
</div>

---

## ✨ Features

<table>
  <tr>
    <td align="center" width="50%">
      <h3>💸 Seamless P2P Transfers</h3>
      <p>Send and receive money instantly from other wallet users with a secure 3-step PIN verification process.</p>
    </td>
    <td align="center" width="50%">
      <h3>🏦 Real UPI & Bank Payouts</h3>
      <p>Integrated with Razorpay API for sending money to external UPI addresses and IMPS bank payouts.</p>
    </td>
  </tr>
  <tr>
    <td align="center">
      <h3>📱 QR Code Scanning</h3>
      <p>Built-in camera scanner to effortlessly scan and pay using custom QR codes generated for every user.</p>
    </td>
    <td align="center">
      <h3>🔒 Fraud Detection</h3>
      <p>Real-time anomaly monitoring. Checks for unusually high amounts, frequent transactions, and suspicious account ages.</p>
    </td>
  </tr>
  <tr>
    <td align="center">
      <h3>🛡️ Secure PIN Lock</h3>
      <p>Banking-grade application lock. A full-screen PIN entry is required to unlock the app and authenticate payments.</p>
    </td>
    <td align="center">
      <h3>⚡ Microservices Architecture</h3>
      <p>Independently deployable <code>main-service</code> and <code>payment-service</code> for high scalability and separation of concerns.</p>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture & Tech Stack

WalletXpress is split into three main scalable components orchestrator via Docker Compose:

- **🎨 Frontend (`app/`)**: Next.js 15 App Router, TailwindCSS, Redux Persist, and Radix UI primitives.
- **⚙️ Main Service (`main/`)**: Node.js & Express.js. Handles User Registration, Authentication (JWT), Profile Management, and Transaction History.
- **💳 Payment Service (`payment/`)**: Node.js & Express.js. Manages P2P transfers, UPI logic, Razorpay Gateway Integrations, and Fraud Checks.
- **💾 Databases**: 
  - **PostgreSQL**: 12 fully relational tables with ACID compliance for secure balance updates.
  - **Redis**: Fast, TTL-based caching for OTP generation and verification.

---

## 🚀 Getting Started

Follow these steps to deploy WalletXpress locally on your machine.

### Prerequisites

- **Docker** & **Docker Compose** installed
- Node.js (if you wish to run services manually outside Docker)
- Razorpay API Keys (Test Mode)

### Installation

1️⃣ **Clone the repository**
```bash
git clone https://github.com/your-username/walletxpress.git
cd walletxpress
```

2️⃣ **Configure Environment Variables**
Ensure that you update the `docker-compose.yml` environment variables with your actual Razorpay keys and desired URLs.

3️⃣ **Run the Stack with Docker**
```bash
docker-compose up --build
```
This will start 5 containers: Next.js Frontend, Main Express API, Payment Express API, PostgreSQL, and Redis.

4️⃣ **Access the Application**
- **Frontend Dashboard:** [http://localhost:3000](http://localhost:3000)
- **Main API Service:** [http://localhost:4000](http://localhost:4000)
- **Payment API Service:** [http://localhost:5000](http://localhost:5000)

---

## 🔐 Security Principles

WalletXpress was designed keeping financial security best practices in mind:

- **Atomic Transactions:** Uses PostgreSQL `db.tx` to ensure sender deductions and receiver credits happen atomically.
- **Dual OTP Verification:** OTPs are securely cached in Redis with a strict 5-minute TTL and backed by the database.
- **Bcrypt Hashing:** User PINs are salted and hashed before storing in the database.
- **Detailed Audit Logs:** Every single transaction or authentication attempt is recorded in the `Audit_Logs` table.



<div align="center">
  <p>Made with ❤️ for modern FinTech solutions.</p>
</div>
