
# 🏥 MedNest – Doctor Appointment Booking System

MedNest is a Doctor Appointment Booking System developed using React.js and Spring Boot. The project aims to provide a platform for managing doctor appointments through a modern web application.

## 🚀 Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router
- Vite

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- Spring Web
- Spring Validation
- Spring WebSocket
- Maven
- JWT

### Database and Infrastructure
- MySQL 8
- Redis
- Apache Kafka
- Docker

### Additional Backend Technologies
- Spring Boot Actuator
- Spring Boot Admin
- Resilience4j
- JJWT

## 📂 Project Structure

```text
MedNest/
│
├── backend/
│   └── mednest-backend/
│       └── mednest-backend/
│           ├── src/
│           ├── pom.xml
│           └── ...
│
├── frontend/
│   └── mednest/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── ...
│
├── .gitignore
└── README.md
```

## 💻 Prerequisites

Install the following software before running the project:

| Software | Version |
|---|---|
| Operating System | Windows 11 |
| Java JDK | 21 |
| Maven | 3.10+ |
| Node.js | Compatible with project dependencies |
| npm | Included with Node.js |
| MySQL | 8.x |
| Git | Latest stable version |
| Docker Desktop | Latest stable version |

## ⚙️ Backend Configuration

The backend is developed using Spring Boot and Java 21.

### Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE mednest_db;
```

Configure your database password through the environment variable:

```text
DB_PASSWORD=your_mysql_password
```

The backend uses the following database URL:

```text
jdbc:mysql://localhost:3306/mednest_db
```

Never commit actual passwords or sensitive credentials to GitHub.

## ⚛️ Frontend

The frontend is developed using React.js and Vite.

Frontend project directory:

```text
frontend/mednest
```

## 🐳 Infrastructure

The project uses the following infrastructure technologies:

- MySQL – Relational database
- Redis – Caching and fast data access
- Apache Kafka – Event streaming and messaging
- Docker – Containerization

## ▶️ Running the Project

Detailed backend, frontend and infrastructure startup instructions will be maintained here as the development configuration is finalized.

## 🔐 Security

- Database credentials are managed using environment variables.
- Sensitive configuration files are excluded through `.gitignore`.
- Spring Security and JWT dependencies are included in the backend project.

## 📌 Project Information

**Project Name:** MedNest

**Project Type:** Doctor Appointment Booking System

**Frontend:** React.js

**Backend:** Spring Boot

**Database:** MySQL

**Repository:** [MedNest on GitHub](https://github.com/maneesh-sam/MedNest)

## 👨‍💻 Author

**Maneesh Alavala**

GitHub: [@maneesh-sam](https://github.com/maneesh-sam)

---

⭐ If you find this project interesting, consider giving the repository a star!
