# Web Project - Social Platform

A full-stack web application built as an academic project, featuring user authentication, post creation, and social interactions.

## Project Overview

This project is a social platform web application developed using Java servlets for the backend, vanilla JavaScript for frontend interactions, and MySQL for data persistence. The application allows users to register, login, create posts, and interact with content through likes.

## NOTICE
**Required:** Download the demonstration data file (`web_data.bin`, ~1GB) from [Releases](https://github.com/ozakikinji55/web-project/releases) and place it in the project root.

The whole file contains a completed tomcat, one presentation video and README.md(same as this file). However, in the web_project_core directory, we only provide the key part (/webproghost) in order to minimize the size of the project.

## Project Contribution

**Songyu Li(李松峪) - Full-Stack Developer**
  - Architected and implemented the complete application stack within tight timeline constraints
  - Backend: Built all Java Servlets, RESTful endpoints with GSON, and MySQL database schema
  - Frontend: Engineered modular frontend with reusable CSS components and Vanilla JavaScript interactions
  - Integration: Connected all system components and ensured end-to-end functionality
  - Delivery: Took primary responsibility for delivering a working product with all core features

## Technology Stack

Backend: Java Servlets, GSON, JDBC
Frontend: HTML5, CSS3, Vanilla JavaScript
Database: MySQL
Integration & Architecture: RESTful API design, MVC pattern implementation

## Prerequisites

Before running the application, ensure you have:
- Java Development Kit (JDK) 8 or higher
- MySQL Server installed and running
- Apache Tomcat or similar servlet container

## Database Setup

1. Create the database and tables in MySQL:

CREATE DATABASE Web_Project;
USE Web_Project;

CREATE TABLE Users (
    UserID VARCHAR(30) PRIMARY KEY,
    User_Name VARCHAR(30) NOT NULL,
    Password VARCHAR(30) NOT NULL,
    Gender INT NOT NULL,
    Problem INT NOT NULL,
    Answer VARCHAR(30),
    Description VARCHAR(30)
);

CREATE TABLE Posts (
    PostID INT AUTO_INCREMENT PRIMARY KEY,
    UserID VARCHAR(30),
    Content TEXT,
    Date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

CREATE TABLE Likes (
    PostID INT,
    UserID VARCHAR(30),
    PRIMARY KEY (PostID, UserID),
    FOREIGN KEY (PostID) REFERENCES Posts(PostID),
    FOREIGN KEY (UserID) REFERENCES Users(UserID)
);

## Configuration

Update the database connection details in the Java source file:

private final String URL = "jdbc:mysql://localhost:3306/Web_Project";
private final String USER = "root";
private final String PASSWORD = "your_password_here";

Replace the URL, username, and password with your MySQL credentials.

## Architecture

Frontend-Backend Communication:
- HTML forms capture user input
- JavaScript fetches API endpoints using fetch()
- GSON handles JSON serialization between JavaScript and Java
- Java servlets process business logic
- JDBC manages database operations

Key Features Implemented:
- User registration and authentication
- Post creation with timestamps
- Like functionality for posts
- User profile management

## Running the Application

1. Clone the repository and locate the webproghost folder
2. Configure your database connection as mentioned above
3. Deploy the application to your servlet container (e.g., Tomcat)
4. Access the application through your web browser

## Example Workflow: User Login

1. HTML Interface: User inputs credentials in login form
2. JavaScript: Captures form data and sends POST request to /LoginAction
3. Java Servlet: 
   - Parses JSON payload using GSON
   - Validates credentials against Users table
   - Returns authentication result
4. MySQL: Executes parameterized queries to verify user existence and password match

## Known Limitations & Improvement Opportunities

- Security: Passwords are stored in plaintext - should implement proper hashing (bcrypt)
- SQL Efficiency: Some queries could be optimized for better performance
- Code Structure: Opportunities to reduce redundancy in database interactions
- Error Handling: Could benefit from more comprehensive exception handling
- Input Validation: Additional client-side and server-side validation needed

## Learning Outcomes

This project demonstrates practical implementation of:
- Full-stack web development
- RESTful API design patterns
- Database design and ORM concepts
- Frontend-backend integration
- Session management and authentication flows

Academic Project | May 2025
