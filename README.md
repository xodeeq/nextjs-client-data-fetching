# CodeGarage React Test

A minimal Next.js application for coding test purposes.

## Getting Started

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

- `/app` - Next.js App Router pages and components
- `/app/api/users` - API endpoint for fetching users
- `/data/users.json` - Sample user data
- `/app/components` - React components (DashboardLayout, Filters, UsersTable)

## API Endpoints

### GET /api/users

Returns a paginated list of users with optional filtering.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `department` (optional): Filter by department name
- `status` (optional): Filter by status (`graduated` or `not_graduated`)
- `search` (optional): Search by user's full name

**Example:**
```
GET /api/users?page=1&limit=10&department=Computer%20Science&status=graduated&search=John
```

**Response:**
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

## Notes

- The application is intentionally not mobile responsive - candidates should implement this
- The filter functionality is not implemented - candidates should implement this
- The users table does not fetch data - candidates should implement this

See `task.md` for detailed instructions for candidates.
