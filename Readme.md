🎉 Event Management System (Node.js + MySQL + Sequelize)

An Event Management System API built with Node.js, Express, Sequelize ORM, and MySQL.
This system allows users to register, login, create events (organizers), manage events, and RSVP to events.
It also implements role-based access control with JWT authentication.

🚀 Features

👤 User Authentication & Authorization

User registration and login with JWT

Passwords stored securely with bcrypt hashing

Role-based access: user, organizer, admin

🎟️ Event Management

Organizers can create, update, and delete events

Admins can manage all events

Users can view and RSVP to events

🔒 Role-Based Access Control (RBAC)

user: Can view and RSVP to events

organizer: Can create & manage their own events

admin: Can manage all events and users

🗄️ Database (MySQL + Sequelize ORM)

Sequelize models for User and Event

Supports relationships: Event belongs to User (organizer)

(Optional) RSVP many-to-many relationship (User ↔ Event)