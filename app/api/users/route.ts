import { readFileSync } from 'fs';
import { NextRequest, NextResponse } from 'next/server';
import { join } from 'path';


export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
export interface PaginatedData<T> {
  data: T[];
  pagination: Pagination;
}

export interface User {
  id: string;
  full_name: string;
  department: string;
  graduation_date: string;
  status: 'graduated' | 'not_graduated';
  notes: string;
}

export interface SearchParams {
  page?: string;
  limit?: string;
  department?: string;
  status?: string;
  search?: string;
};

function getUsersData(): User[] {
  const filePath = join(process.cwd(), 'data', 'users.json');
  const fileContents = readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '10', 10);
  const department = searchParams.get('department');
  const status = searchParams.get('status');
  const search = searchParams.get('search');
  console.log(JSON.stringify(request.nextUrl));

  const usersData = getUsersData();
  let filteredUsers: User[] = [...usersData];

  // Filter by department if provided
  if (department) {
    filteredUsers = filteredUsers.filter(user =>
      user.department.toLowerCase() === department.toLowerCase()
    );
  }

  // Filter by status if provided
  if (status) {
    filteredUsers = filteredUsers.filter(user =>
      user.status === status
    );
  }

  // Filter by search (name) if provided
  if (search) {
    filteredUsers = filteredUsers.filter(user =>
      user.full_name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Calculate pagination
  const total = filteredUsers.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

  return NextResponse.json({
    data: paginatedUsers,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  });
}
