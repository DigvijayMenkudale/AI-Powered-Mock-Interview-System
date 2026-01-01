# AI-Powered Mock Interview System

The AI-Powered Mock Interview System is a full-stack web application designed to simulate real interview scenarios and provide intelligent, real-time feedback to job seekers. The system uses Natural Language Processing (NLP) and machine learning techniques to evaluate user responses and help improve interview performance.

---

## Project Overview

Interview preparation is often challenging due to the lack of personalized feedback and realistic practice environments. Existing platforms usually provide generic questions without meaningful evaluation. This project addresses these limitations by offering AI-driven mock interviews with automated analysis and structured feedback, enabling users to identify weaknesses and refine their answers effectively.

---

## Objectives

- Build an AI-driven mock interview web application  
- Evaluate user answers using NLP and ML models  
- Provide real-time, meaningful feedback  
- Ensure secure authentication and data handling  
- Design a scalable and accessible platform  

---

## Key Features

- AI-based mock interview sessions  
- NLP-powered answer evaluation  
- Semantic similarity analysis using Sentence Transformers  
- Real-time text-based feedback  
- Secure user authentication  
- Clean, responsive, and user-friendly interface  

---

## Technologies Used

- Frontend: Next.js, React  
- Styling: Tailwind CSS  
- Backend: FastAPI  
- Database: PostgreSQL (Neon Serverless)  
- ORM: Drizzle ORM  
- NLP / ML: Sentence Transformers  
- Authentication: Clerk  

---

## System Architecture

The system follows a client-server architecture:
- The frontend handles user interaction and interview flow  
- The backend processes requests, evaluates responses using NLP models, and returns feedback  
- PostgreSQL stores user data and interview records securely  

---

## System Flow

1. User logs in and starts a mock interview session  
2. Questions are presented through the frontend  
3. User submits text-based responses  
4. NLP models analyze semantic relevance and quality of answers  
5. Real-time feedback is generated and displayed to the user  

---

## Installation and Setup

```bash
git clone https://github.com/YourUsername/AI-Powered-Mock-Interview-System.git
cd AI_Mocker
npm install
npm run dev

For backend setup, install Python dependencies and run the FastAPI server separately.

Project Scope

Designed for job seekers preparing for interviews

Focuses on text-based interview evaluation

Enhances answer clarity, relevance, and structure

Supports real-time feedback generation

Limitations

Audio and video response evaluation not included

Advanced emotion and facial expression analysis not supported

Limited to text-based NLP evaluation in current version

Author

Digvijay Menkudale
MCA Student
AI-Powered Mock Interview System – Academic Project