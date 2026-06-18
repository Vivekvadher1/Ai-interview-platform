# AI Interview Platform

An AI-powered interview preparation and assessment platform that helps candidates practice technical, behavioral, and coding interviews through dynamically generated questions, automated evaluations, coding challenges, analytics, and performance tracking.

---

## Features

### AI Interview Generation

* Generate interview questions using LLMs based on:

  * Role
  * Experience Level
  * Technologies
  * Difficulty
* Supports:

  * Technical Questions
  * Behavioral Questions
  * Coding Questions

### AI Answer Evaluation

* Automated answer assessment using AI.
* Provides:

  * Score
  * Feedback
  * Strengths
  * Weaknesses
  * Improvement Suggestions

### Coding Assessment Engine

* Dynamic coding challenges generated using AI.
* Multi-language support.
* Starter code generation.
* Hidden test case evaluation.
* Real-time code execution.

### Judge0 Integration

* Secure remote code execution.
* Compilation and runtime validation.
* Automated verdict generation:

  * Accepted
  * Partially Accepted
  * Wrong Answer
  * Runtime Error
  * Compilation Error

### Practice Mode

* Technical Interview Practice
* Behavioral Interview Practice
* Coding Practice
* Instant AI feedback

### Analytics Dashboard

Track performance through:

* Interview Statistics
* Coding Statistics
* Average Scores
* Best Performance
* Acceptance Rate
* Performance Trends
* Historical Progress Tracking

### Coding Submission History

* View previous submissions
* Review code
* Analyze results
* Track improvement over time

### Authentication & Authorization

* JWT Authentication
* Protected Routes
* Role-Based Access Control (RBAC)

Supported Roles:

* Candidate
* Interviewer
* Admin

---

## Tech Stack

### Frontend

* React
* TypeScript
* React Router
* Tailwind CSS
* Recharts
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### AI Services

* Groq Cloud
* Llama 3.3 70B

### Code Execution

* Judge0 API

---

## Architecture

Frontend

```text
React
   ↓
Services Layer
   ↓
REST APIs
```

Backend

```text
Routes
   ↓
Controllers
   ↓
Services
   ↓
Database / External APIs
```

AI Flow

```text
User Request
    ↓
Backend Service
    ↓
Groq LLM
    ↓
Question / Evaluation
    ↓
Frontend
```

Coding Flow

```text
Candidate Code
      ↓
Code Wrapper
      ↓
Judge0 Execution
      ↓
Hidden Test Cases
      ↓
Evaluation Engine
      ↓
Verdict & Score
```

---

## Project Structure

```text
Frontend
│
├── pages
├── components
├── services
├── context
├── types
├── styles
├── routes
└── utils

Backend
│
├── controllers
├── routes
├── services
├── models
├── middleware
├── utils
└── config
```

---

## Key Concepts Implemented

### Artificial Intelligence

* Prompt Engineering
* Dynamic Question Generation
* AI-Based Answer Evaluation
* Structured JSON Response Handling

### Software Engineering

* MVC Architecture
* Service Layer Pattern
* Separation of Concerns
* Reusable Component Design
* Error Handling Middleware

### Security

* JWT Authentication
* Protected Routes
* Role-Based Access Control

### Coding Assessment

* Dynamic Code Execution
* Hidden Test Cases
* Runtime Error Detection
* Compilation Error Detection
* Automated Scoring System

### Data & Analytics

* Aggregation Pipelines
* Performance Tracking
* Historical Trend Analysis
* Dashboard Visualization

---

## Installation

### Backend

```bash
cd backend

npm install

npm run dev
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## Environment Variables

Backend

```env
PORT=

MONGO_URI=

JWT_SECRET=

GROQ_API_KEY=
```

---

## Future Enhancements

* Voice-based interviews
* Video interview support
* Resume analysis
* AI-generated interview reports
* Team hiring dashboard
* Coding contest mode
* Company-specific interview preparation

---

## Author

Vivek Vadher

AI Interview Platform built to simulate real-world technical interviews, coding assessments, and AI-powered candidate evaluation.
