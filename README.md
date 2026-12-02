# StudentHub – React Testing Practice

## Project Overview

StudentHub is a student management dashboard built with React. It provides a simple interface for registering students, viewing student records, searching for existing records, and managing student information.

This project was developed as part of my Advanced Frontend Development internship to practise software testing in React applications.

## Features

- Dashboard overview with student statistics.
- Student registration form.
- Student records displayed in a table.
- Search students by name, email, or course.
- Delete student records.
- Student status indicators.
- Responsive dashboard interface.

## Technologies Used

- React
- JavaScript (ES6+)
- Vite
- CSS3
- Vitest
- React Testing Library
- Jest DOM
- User Event
- Playwright

## Testing Implementation

The project demonstrates three major testing approaches:

### 1. Unit Testing

Vitest was used to test individual functions and application components, including student utility functions.

### 2. Integration Testing

React Testing Library was used to verify how different components work together, including student registration and dashboard statistics updates.

### 3. End-to-End Testing

Playwright was used to simulate real user interactions in a browser, including:

- Loading the dashboard.
- Registering a new student.
- Searching for a student.
- Deleting a student.

## Installation and Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project folder:

```bash
cd react-testing-practice
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Running Tests

Run unit and integration tests:

```bash
npm run test:run
```

Run tests in watch mode:

```bash
npm run test
```

Run tests with coverage:

```bash
npm run test:coverage
```

Run End-to-End tests:

```bash
npx playwright test
```

## Production Build

Create a production build:

```bash
npm run build
```

## Quality Check Results

The project successfully passed the following checks:

- ESLint: 0 errors (2 warnings from generated coverage files).
- Production build: Successful.
- Unit and integration tests: 9 passed.
- End-to-End tests: 4 passed.

**Total automated tests passed: 13.**

## Learning Outcomes

Through this project, I gained practical experience in:

- Writing unit tests for JavaScript functions and React components.
- Testing interactions between React components.
- Simulating user interactions with React Testing Library.
- Automating browser testing with Playwright.
- Identifying and fixing testing and code-quality issues.
- Understanding test coverage and production build verification.

## Conclusion

This project improved my understanding of React application testing and the importance of verifying application functionality at different levels. It also gave me practical experience using modern testing tools within a React development workflow.