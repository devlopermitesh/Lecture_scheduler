# Lecture Scheduler

A full-stack lecture scheduling application built to manage courses, instructors, and lecture assignments while preventing scheduling conflicts.

## Features

### Admin Panel

- View all registered instructors
- Add new courses with image upload
- Create multiple lectures (batches) for each course
- Assign instructors to specific lectures with dates
- Automatic conflict detection to prevent double-booking of instructors on the same day

### Instructor Panel

- Secure login system
- View all assigned lectures
- See course name, date, and other details

## Tech Stack

- **Frontend**: Next.js (App Router)
- **Backend**: Next.js Route Handlers
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: To be implemented (NextAuth.js)
- **Deployment**: Vercel

## Business Rule

An instructor cannot be assigned to more than one lecture on the same date. The application checks for conflicts before creating a lecture and shows a proper validation message if a conflict exists.

## Database Schema

### Instructor

- `id`
- `name`
- `email`

### Course

- `id`
- `name`
- `level`
- `description`
- `image`

### Lecture

- `id`
- `courseId`
- `instructorId`
- `lectureDate`

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/devlopermitesh/Lecture_scheduler
   cd lecture_scheduler
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root and add:

   ```env
   DATABASE_URL="your_postgresql_connection_string_here"
   ```

4. Run Prisma migrations:

   ```bash
   npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
app/           # Pages and API routes
components/    # Reusable components
lib/           # Utilities and Prisma client
prisma/        # Schema and migrations
public/        # Static files
```

## Live Demo

github.com/devlopermitesh/Lecture_scheduler

## Source Code

github.com/devlopermitesh/Lecture_scheduler

## Screen Recording

github.com/devlopermitesh/Lecture_scheduler

---

**Notes**  
This project was developed as a technical assessment to demonstrate full-stack development skills, relational database design with Prisma, CRUD operations, and smart scheduling conflict validation logic.
