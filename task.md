# Coding Test - User Dashboard

## Overview
You are tasked with completing a Next.js user dashboard application. The basic structure has been set up, but several key features need to be implemented.

## Tasks to Complete

### 1. Implement API Data Fetching
- The `/api/users` endpoint is already implemented and returns paginated user data
- You need to implement the data fetching logic in the `UsersTable` component
- Fetch users from `/api/users` and display them in the table
- The API supports the following query parameters:
  - `page`: Page number (default: 1)
  - `limit`: Items per page (default: 10)
  - `department`: Filter by department name
  - `status`: Filter by status (`graduated` or `not_graduated`)
  - `search`: Search by user's full name

### 2. Implement Filter Functionality
- The filter UI components are already created in the `Filters` component
- You need to implement the filter functionality so that:
  - Selecting a department filters users by that department
  - Selecting a status filters users by that status
  - Entering text in the search field filters users by name
  - The filters can be combined (e.g., department AND status AND search)
  - Clicking the "Filter" button applies all active filters

### 3. Fix Mobile Responsiveness
- The current layout is not mobile responsive
- Implement responsive design so the application works well on mobile devices
- Consider:
  - Sidebar behavior on mobile (e.g., hamburger menu, collapse, etc.)
  - Table display on mobile (e.g., card layout, horizontal scroll, etc.)
  - Filter layout on mobile (e.g., stacked inputs, etc.)


## Technical Requirements
- Use React hooks (useState, useEffect, etc.) for state management
- Use Next.js App Router conventions
- Maintain TypeScript types where applicable
- Follow React best practices

## API Endpoint Details
The `/api/users` endpoint returns data in the following format:

```json
{
  "data": [
    {
      "id": "1",
      "full_name": "John Smith",
      "department": "Computer Science",
      "graduation_date": "2024-05-15",
      "status": "graduated",
      "notes": "Excellent performance throughout the program"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deliverables
- Complete all tasks listed above
- Ensure the application runs without errors
- Make sure all functionality works as expected
- Code should be clean, readable, and well-structured

Good luck!
