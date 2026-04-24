# Premium RCA Insurance Wizard

A high-end, modern web application for calculating and managing RCA (Third-Party Liability) insurance offers. Built with a focus on User Experience, featuring a sleek Dark-Premium aesthetic and real-time API integration.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

---

## Key Features

* **Multi-Step Wizard:** Intuitive 4-step process (Identity, Owner Details, Vehicle Info, and Results).
* **Premium UI/UX:** Dark mode interface with glassmorphism effects, smooth Framer Motion animations, and a focus-driven navigation bar.
* **Real-time Offers:** Integration with Broker-Net API to fetch live insurance cotațions.
* **Request History:** A dedicated dashboard to view all previous insurance requests with detailed client and vehicle data.
* **Admin Audit Logs:** Secure monitoring system to track API requests, errors, and system events.
* **Dynamic Validations:** Handles both Natural Persons and Legal Entities (Companies) with specific fields for each.

---

##  Project Structure

This is a **monorepo** containing both the frontend and the backend:

```text
rca-offer/
├── rca-offer-frontend/     # React + Vite application
└── rca-offer-backend/      # Backend API (Node.js/Express or Python)
