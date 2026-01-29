# Secure Task Manager API

A RESTful backend API built with Node.js, Express, and MongoDB that allows users to manage projects and tasks securely.
The app supports JWT authentication, GitHub OAuth, and role-based authorization to ensure users can only access their own data.
## Features

### Authentication

* User registration & login
* Password hashing with bcrypt
* JWT-based authentication
* Third-party authentication using GitHub OAuth (Passport.js)

### Authorization

* Users can only access their own projects
* Tasks are protected through project ownership
* Update/Delete operations verify ownership

### Projects

* Create a project
* Read all projects belonging to a user that is login
* Update a project (owner only)
* Delete a project (owner only)

### Tasks

* Create tasks under a specific project (owner user only)
* Get all tasks for a project(with the login user only)
* Update a task (owner user only)
* Delete a task (only if user owns the project)

## Technologies Used

* Node.js

* Express.js

* MongoDB

* Mongoose

* JWT (JSON Web Token)

* bcrypt

* Passport.js

* GitHub OAuth

* dotenv

* Postman (API testing)