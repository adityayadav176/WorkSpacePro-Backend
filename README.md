# Workspace Pro

<p align="center">
  <img src="https://img.shields.io/badge/Workspace%20Pro-Workspace%20Management-6366F1?style=for-the-badge" alt="Workspace Pro" />
  <img src="https://img.shields.io/badge/CRUD-Operations-16A34A?style=for-the-badge" alt="CRUD" />
</p>

<p align="center">
  <b>A full-stack workspace management application built to simplify data management through essential CRUD operations.</b>
</p>

## Overview

**Workspace Pro** is a full-stack web application designed to provide a simple and efficient workspace management experience.

The application focuses on fundamental data management operations, allowing users to create, view, update, and delete records through an interactive interface connected to a backend API.

## Core Features

- **Create:** Add new records to the application.
- **Read:** Retrieve and display existing records.
- **Update:** Modify existing records.
- **Delete:** Remove records when they are no longer needed.
- **Frontend and Backend Separation:** Independent frontend and backend applications.
- **API Integration:** Communication between the frontend and backend.

## CRUD Operations

| Operation | Description |
|---|---|
| Create | Add new data |
| Read | Fetch and display data |
| Update | Edit existing data |
| Delete | Remove existing data |

## Architecture

```mermaid
flowchart TD
    A["User"] --> B["Workspace Pro Frontend"]
    B --> C["Backend REST API"]
    C --> D["CRUD Operations"]
    D --> E[("Database")]
    E --> D
    D --> C
    C --> B
    B --> F["Updated User Interface"]
```

## Repositories

- **Live Application:** https://work-space-pro-frontend-l8bx.vercel.app/
- **Frontend:** https://github.com/adityayadav176/WorkSpacePro-Frontend
- **Backend:** https://github.com/adityayadav176/WorkSpacePro-Backend

## Project Goals

- Practice full-stack application development.
- Understand frontend and backend integration.
- Implement fundamental CRUD operations.
- Work with REST APIs and persistent data.
- Build a clean and maintainable application structure.

## Author

**Aditya Yadav**

- GitHub: https://github.com/adityayadav176
- LinkedIn: https://www.linkedin.com/in/aditya-yadav-431675370/
