'use client';

import DashboardLayout from './components/DashboardLayout';
import UsersTable from './components/UsersTable';
import Filters from './components/Filters';

export default function Home() {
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
