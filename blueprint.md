# Church Check-In App

## Overview

This application is a modern, visually appealing, and user-friendly tool for churches to manage check-ins for services and events. It provides a seamless experience for both administrators and members, featuring secure user authentication and data management.

## Features

*   **Secure User Authentication:**
    *   Sign-up and sign-in with email and password using Firebase Authentication.
    *   Secure sign-out functionality.
*   **Onboarding Process:**
    *   A dedicated onboarding page for new users to set up their church profile.
    *   Collects and stores church name and address.
*   **Firestore Database:**
    *   Church information is securely stored in a Firestore NoSQL database.
    *   Data is structured in a `churches` collection with each document linked to a unique user ID.
*   **Dynamic Home Page:**
    *   For logged-in users, it displays a personalized welcome message with the church name fetched from Firestore.
    *   For logged-out users, it presents a welcoming landing page with easy access to sign-in and sign-up.
*   **Modern & Responsive UI:**
    *   A visually stunning and intuitive interface built with Tailwind CSS.
    *   Ensures a great user experience on desktops, tablets, and mobile devices.
*   **Navigation:**
    *   Clear and simple routing that guides the user through authentication, onboarding, and the main application.

## Design

*   **Typography:** The application uses the 'Inter' font, a clean and modern sans-serif font, for optimal readability.
*   **Color Palette:** A vibrant and energetic color palette with a primary color of blue and a secondary color of orange. This creates a welcoming and engaging user experience.
*   **Layout:** The application features a clean, organized, and spacious layout. Cards are used to group related information and create a sense of depth.
*   **Interactivity:** Buttons and other interactive elements have a shadow and glow effect to enhance the user experience.

## Current Plan

1.  **Build Admin Dashboard:** Create a secure dashboard for church administrators to manage their church's information, view check-in data, and manage members.
2.  **Implement Check-In Functionality:** Develop the core check-in feature, allowing admins to create and manage check-in sessions for services and events.
3.  **Member Management:** Add functionality for administrators to add, view, and edit church members.
4.  **Attendance Reporting:** Create a feature to generate and display reports on attendance trends and other relevant metrics.
