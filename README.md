# 🩸 RedThread - Intelligent Blood Donation Platform

RedThread is a comprehensive full-stack web application designed to connect blood donors, hospitals, and blood banks during emergencies. It uses intelligent matching algorithms, real-time notifications, and blockchain-based transparency to save lives.

## ✨ Features

### 👤 For Donors
- Register with blood group and location
- Receive emergency blood requests via SMS/push notifications
- Accept/reject requests with one click
- Track donation history and earn reward points
- View nearby hospitals on interactive map
- Reliability score based on responsiveness

### 🏥 For Hospitals
- Create emergency blood requests with urgency levels
- Automatic donor matching based on compatibility and distance
- Real-time tracking of donor responses
- View nearby donors on live map
- Fallback to blood banks if donors insufficient
- Blockchain-verified donation records

### 🏪 For Blood Banks
- Manage blood inventory in real-time
- Receive requests from hospitals
- Track dispatched units
- Update stock levels

### 👑 For Admins
- Verify hospitals and blood banks
- Monitor all requests and donations
- View system analytics
- Detect suspicious activity
- Access blockchain ledger

## 🚀 Tech Stack

**Frontend:**
- React 18
- Material-UI v5
- Framer Motion (animations)
- React Leaflet / Google Maps
- Socket.IO Client
- Axios
- React Hot Toast

**Backend:**
- Node.js / Express
- PostgreSQL with Sequelize
- JWT Authentication
- Socket.IO (real-time)
- Twilio (SMS)
- Winston (logging)
- Custom Blockchain Ledger

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL (v14 or higher)
- Git

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/redthread.git
   cd redthread