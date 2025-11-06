"use client"

import { SearchParams } from './api/users/route';
import DashboardLayout from './components/DashboardLayout';
import Filters from './components/Filters';
import UsersTable from './components/UsersTable';


export default function Home({
  searchParams,
}: { searchParams: SearchParams }) {

  return (
    <DashboardLayout>
      <div style={{ padding: '24px' }}>
        <h1 style={{ marginBottom: '24px', fontSize: '28px', fontWeight: 600 }}>
          Users
        </h1>
        <Filters />
        <UsersTable />
      </div>
    </DashboardLayout>
  );
}
