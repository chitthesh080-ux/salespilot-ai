# 🚀 SalesPilot AI – AI-Powered CRM Assistant

SalesPilot AI is a modern AI-powered Customer Relationship Management (CRM) platform that helps sales teams efficiently manage customers, track conversations, analyze leads using Google Gemini AI, and generate intelligent follow-up recommendations.

This project demonstrates modern **full-stack development** using **Next.js 16, TypeScript, MongoDB Atlas, Tailwind CSS, JWT Authentication, and Google Gemini AI**.

---

## 🌐 Live Demo

🔗 **Website:** *(Add your Vercel URL after deployment)*

Example:

```text
https://salespilot-ai.vercel.app
```

---

# 📸 Screenshots

> Add screenshots after deployment.

### 🔐 Login

![Login](./public/screenshots/login.png)

---

### 📊 Dashboard

![Dashboard](./public/screenshots/dashboard.png)

---

### 👤 Customer Profile

![Customer Profile](./public/screenshots/customer-profile.png)

---

### 🤖 AI Sales Analysis

![AI Analysis](./public/screenshots/ai-analysis.png)

---

# ✨ Features

## 🔐 Authentication

- JWT Authentication
- Secure Login & Registration
- Password Hashing using bcryptjs
- Protected Routes

---

## 👥 Customer Management

- Create Customers
- Update Customers
- Delete Customers
- Customer Profile
- Customer Status Management

---

## 💬 Conversation Management

- Customer Conversation Timeline
- Store Conversations in MongoDB
- Real-time Conversation Updates

---

## 🤖 AI Sales Assistant (Google Gemini)

- AI Conversation Summary
- Lead Score Prediction
- Sentiment Analysis
- Buying Intent Detection
- Customer Objection Detection
- Missing Information Detection
- Next Best Action Recommendation
- Closing Probability Prediction
- AI Suggested Reply
- Follow-up Recommendation

---

## 📊 Dashboard & Analytics

- Total Customers
- Revenue Overview
- Active Leads
- Average Lead Score
- AI Business Insights

---

# 🛠 Tech Stack

### Frontend

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- TanStack React Query
- Axios

### Backend

- Next.js API Routes
- MongoDB Atlas
- Mongoose

### AI Integration

- Google Gemini 2.5 Flash API

### Authentication

- JWT
- bcryptjs

---

# 📂 Project Structure

```text
app/
│
├── (auth)
├── (dashboard)
├── api/
│
components/
│
lib/
│
models/
│
services/
│
public/
│
middleware.ts
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/chitthesh/SalesPilot-AI.git
```

Go to project folder

```bash
cd SalesPilot-AI
```

Install dependencies

```bash
npm install
```

Create

```text
.env.local
```

Add

```env
MONGODB_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET_KEY

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Run the project

```bash
npm run dev
```

Visit

```text
http://localhost:3000
```

---

# 🤖 AI Workflow

```text
Customer Conversation
          │
          ▼
MongoDB Database
          │
          ▼
Google Gemini AI
          │
          ▼
Conversation Analysis
          │
          ▼
Summary
Lead Score
Sentiment
Buying Intent
Customer Objections
Missing Information
Next Best Action
Suggested Reply
```

---

# 🏗 System Architecture

```text
                    User
                      │
                      ▼
              Next.js Frontend
                      │
        ┌─────────────┼──────────────┐
        │             │              │
        ▼             ▼              ▼
 JWT Authentication MongoDB Atlas Gemini AI
        │             │              │
        └─────────────┴──────────────┘
                      │
                      ▼
             AI CRM Dashboard
```

---

# 🚀 Deployment

### Frontend

- Vercel

### Backend

- Next.js API Routes

### Database

- MongoDB Atlas

### AI

- Google Gemini API

---

# 📈 Future Enhancements

- 📧 AI Email Generator
- 📱 AI WhatsApp Reply Generator
- 📄 Proposal Generator
- 📅 Meeting Notes Generator
- 🤖 AI Sales Copilot Chat
- 📊 Advanced Analytics Dashboard
- 📈 Sales Forecasting
- 🔔 Smart Notifications

---

# 👨‍💻 Author

**Chitthesh Poojary**

- GitHub: https://github.com/chitthesh
- LinkedIn: *(Add your LinkedIn profile link)*

---

# 🤝 Contributing

Contributions, issues, and feature requests are welcome.

Feel free to fork this repository and submit a Pull Request.

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is licensed under the MIT License.

---

## 💡 Why This Project?

SalesPilot AI demonstrates how Artificial Intelligence can improve CRM workflows by helping sales teams:

- Prioritize high-value leads
- Understand customer intent
- Detect objections
- Generate intelligent replies
- Recommend follow-up actions
- Improve customer engagement using AI