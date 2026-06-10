# Bulk Email Sender

A full-stack Bulk Email Sender application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). This application allows users to create email campaigns, upload recipients via CSV, send personalized emails, and track email performance through opens, clicks, and delivery statistics.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

### Campaign Management

* Create Campaign
* View Campaign History
* Delete Campaign
* Personalized Email Templates

### Recipient Management

* Add Recipients Manually
* Import Recipients via CSV
* Store Recipient Data in MongoDB

### Email Sending

* Gmail SMTP Integration using Nodemailer
* Bulk Email Sending
* Dynamic Template Variables

### Email Tracking

* Delivered Emails
* Email Opens Tracking
* Email Click Tracking
* Bounce Tracking (Future Enhancement)

### Dashboard

* Total Campaigns
* Delivered Emails
* Opens
* Clicks
* Campaign History

---

# Tech Stack

## Frontend

* React.js
* React Router
* Axios
* Tailwind CSS
* Context API

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Bcrypt
* Nodemailer
* Multer
* CSV Parser

---
---

# Installation

## Clone Repository

git clone https://github.com/yourusername/bulk-email-sender.git

cd bulk-email-sender

---

# Backend Setup

Navigate to server folder:

cd server

Install dependencies:

npm install

Create .env file:

EMAIL=[yourgmail@gmail.com](mailto:yourgmail@gmail.com)
APP_PASSWORD=your_google_app_password

PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/bulk-email

JWT_SECRET=mysecretkey

Start Backend:

npm run dev

Server runs on:

http://localhost:5000

---

# Frontend Setup

Navigate to client folder:

cd client

Install dependencies:

npm install

Start React App:

npm run dev

Frontend runs on:

http://localhost:5173

---

# Gmail SMTP Setup

1. Enable Two-Step Verification on Google Account

2. Open Google Account Settings

3. Security → App Passwords

4. Create App Password

5. Copy 16-character password

6. Add to .env

APP_PASSWORD=xxxxxxxxxxxxxxxx

---

# API Endpoints

## Authentication

POST /api/auth/register

POST /api/auth/login

---

## Campaigns

POST /api/campaigns

GET /api/campaigns

GET /api/campaigns/:id

DELETE /api/campaigns/:id

POST /api/campaigns/:id/send

---

## Recipients

POST /api/recipients/upload

GET /api/recipients/:campaignId

---

## Tracking

GET /api/tracking/open/:campaignId/:recipientId

GET /api/tracking/click/:campaignId/:recipientId

GET /api/tracking/:id

---

# CSV Format

Create CSV file like:

email,name,company

[rajjat@gmail.com](mailto:rajjat@gmail.com),Rajjat,Google

[amit@gmail.com](mailto:amit@gmail.com),Amit,Microsoft

[rohit@gmail.com](mailto:rohit@gmail.com),Rohit,OpenAI

---

# Personalization Variables

Use variables in email templates:

{{name}}

{{email}}

{{company}}

Example:

Hello {{name}},

Welcome to our platform.

Regards,
Team

---

# Tracking System

Email Open Tracking:

Invisible pixel is embedded in email.

When recipient opens email:

opens += 1

Email Click Tracking:

All links are replaced with tracking links.

When recipient clicks:

clicks += 1

Delivered Tracking:

Successful emails sent through SMTP.

Bounce Tracking:

Can be implemented using SendGrid/Mailgun webhooks.

---

# Future Enhancements

* Email Scheduling
* Rich Text Editor
* Templates Library
* Analytics Dashboard
* Email Bounce Detection
* Email Unsubscribe System
* User Roles & Permissions
* Dark Mode
* Redis Queue System
* SendGrid Integration

---

# Author

Rohit Bodalkar
MERN Stack Developer

---


