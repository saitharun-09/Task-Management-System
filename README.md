# Task Management System

A simple full-stack Task Management System built as a live coding assessment.

The application allows users to create, view, update, and delete tasks through a web-based interface. The frontend communicates with a Spring Boot REST API, which handles the business logic and persists task data in MySQL.

---

## Live Interview Assessment

This application was developed as part of a **live full-stack development interview assessment**.

### Development Constraints

- Developed in approximately **2 hours**
- Built **independently without AI assistance during the interview**
- Implemented the application from the requirements and assessment wireframe
- Focused on delivering a functional end-to-end application within the available time
- Prioritized core functionality, database integration, REST APIs, validation, and frontend integration

The goal was to demonstrate the ability to understand requirements, design a simple solution, implement it quickly, debug issues, and deliver a working application under time constraints.

---

# Project Overview

The Task Management System provides a simple interface for managing tasks.

Users can:

- Create a new task
- View all existing tasks
- Edit an existing task
- Delete a task
- Select and update task status
- Reset the task form
- Interact with the backend through REST APIs
- Persist changes directly to a MySQL database

The application uses a simple single-table database design because the assessment requirement only required task management functionality.

---

# Technology Stack

## Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Jakarta Validation

## Database

- MySQL

## Frontend

- HTML5
- CSS3
- JavaScript
- Fetch API

## Development Tools

- IntelliJ IDEA
- MySQL
- Git
- GitHub
- Maven

---

# Application Architecture

The application follows a layered architecture:

```text
                    Frontend
              HTML + CSS + JavaScript
                       |
                       | HTTP / REST
                       v
                Task Controller
                       |
                       v
                 Task Service
                       |
                       v
                  Task Repo
                       |
                       v
                  MySQL DB
