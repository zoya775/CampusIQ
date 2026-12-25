# 🎓 CampusIQ – Campus Intelligence Platform

**An AI-powered centralized platform for smarter campus management and student engagement.**

CampusIQ is a web-based campus management platform designed to bring students, faculty members, and administrators together through a unified digital environment. It addresses the problem of scattered academic information, disconnected communication channels, and difficulty accessing important campus resources.

The platform provides a centralized space for managing academic updates, events, examinations, learning resources, and student associations. It also integrates an AI-powered assistant that helps users find relevant campus information and interact with available academic resources more efficiently.

---

## ✨ Key Features

### 1. Dashboard
- Personalized dashboard based on user roles.
- Quick access to important campus updates and activities.
- Centralized overview of relevant academic information.

### 2. Announcements
- Publish and manage campus announcements.
- Categorize announcements into General, Academic, Examination, Events, Associations, and Placement.
- Target announcements based on department, program, and academic year.

### 3. Events & Competitions
- Publish and explore campus events and competitions.
- View upcoming and past events.
- Event registration functionality for students.

### 4. Examination Management
- Access examination timetables.
- View subject-wise syllabus information.
- Keep important examination-related updates in one place.

### 5. Notes & Learning Resources
- Upload and access academic resources.
- Search and filter available learning materials.
- Support for resource viewing and document extraction.
- AI-powered resource summarization and quiz generation.
- Assignment submission functionality for students and submission review for faculty.

### 6. Student Associations
- Centralized space for student associations.
- Association-specific announcements and activities.
- Committee and leadership information.
- Support for association-related notices and updates.

### 7. AI-Powered Campus Assistant
- Integrated AI assistant powered by the Google Gemini API.
- Provides contextual responses based on campus information.
- Helps users explore announcements, events, examinations, and academic resources.
- Supports role-aware responses.
- Can use uploaded academic resources as contextual knowledge.

### 8. User Profile & Role Management
- Separate access for Students, Faculty, and Administrators.
- Role-based access control for different functionalities.
- User profile management and editing.
- Administrative management of users and academic subjects.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Python, Django, Django REST Framework |
| Database | MySQL |
| Authentication | Django REST Framework Token Authentication |
| AI Integration | Google Gemini API |
| Document Processing | PyPDF, python-docx, python-pptx |
| API Communication | REST APIs |
| Development Tools | Visual Studio Code, Git, GitHub |

---

## 👥 User Roles

| Role | Responsibilities |
|---|---|
| Student | Access announcements, events, examination details, learning resources, assignments, associations, and AI assistance. |
| Faculty | Manage academic resources, publish relevant information, and review student assignment submissions. |
| Administrator | Manage users, subjects, announcements, events, and other platform-wide information. |

---

## 🏗️ System Architecture

CampusIQ follows a client-server architecture.

- **Frontend:** React.js provides the user interface and communicates with the backend through REST APIs.
- **Backend:** Django and Django REST Framework handle business logic, authentication, permissions, and API requests.
- **Database:** MySQL stores user profiles, academic information, announcements, events, resources, and other platform data.
- **AI Layer:** Google Gemini API provides AI-powered conversational assistance and academic resource processing capabilities.

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure the following are installed:

- Python 3.x
- Node.js and npm
- MySQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/campusiq.git
cd campusiq
```

Replace the repository URL with your actual GitHub repository URL.

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your environment variables in a `.env` file:

```env
DB_NAME=your_database_name
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306

GEMINI_API_KEY=your_gemini_api_key
```

Create the MySQL database with the name configured above.

Run migrations:

```bash
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

Backend API will be available at:

`http://127.0.0.1:8000/api/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at the local URL displayed in your terminal.

---

## 🔐 Environment Variables & Security

- API keys and database credentials should be stored in environment variables.
- Never commit `.env` files or other files containing sensitive credentials.
- Use a `.gitignore` file to exclude virtual environments, dependencies, generated files, and local configuration files.

---

## 🚀 Future Scope

The platform can be extended with several additional capabilities:

- **Placement Management:** Job postings, internship opportunities, placement drives, and application tracking.
- **Mobile Application:** Dedicated Android and iOS applications for easier campus access.
- **Smart Notifications:** Real-time notifications for announcements, deadlines, examinations, and events.
- **Advanced Analytics:** Dashboards providing insights into student participation and academic activities.
- **Enhanced AI Capabilities:** Personalized academic recommendations, improved document-based question answering, and intelligent student assistance.
- **Integration with External Systems:** Integration with existing college ERP, Learning Management Systems, and attendance platforms.

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Announcements
![Announcements](screenshots/announcement.png)

### Events & Competitions
![Events](screenshots/events.png)

### Notes & Resources
![Resources](screenshots/notes.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

---

## 💡 Project Motivation

CampusIQ was developed as a final-year B.Tech Computer Science and Engineering project with the objective of exploring how modern web technologies and artificial intelligence can improve campus information management and student engagement.

The project demonstrates the practical integration of frontend development, backend API development, database management, authentication, role-based access control, and AI-powered features in a unified web application.

---

## 👨‍💻 Developed By

**ZoyaAfreen Jamadar**

B.Tech – Computer Science and Engineering

[Your GitHub Profile](https://github.com/zoya775)

---

*CampusIQ – Bringing the Campus Community Together, One Platform at a Time.*