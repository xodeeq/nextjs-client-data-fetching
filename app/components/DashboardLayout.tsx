'use client';

import { useMediaQuery } from "@/hooks/useMediaQuery";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const isMobile = useMediaQuery("(max-width: 768px)")

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: '250px',
          backgroundColor: '#1f2937',
          color: '#fff',
          padding: '24px',
          minHeight: '100vh',
          display: isMobile ? 'none' : 'block'
        }}
      >
        <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '32px' }}>
          Dashboard
        </h2>
        <nav>
          <ul style={{ listStyle: 'none' }}>
            <li>
              <a
                href="/"
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  borderRadius: '6px',
                  backgroundColor: '#374151',
                  color: '#fff',
                  marginBottom: '8px',
                }}
              >
                Users
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, backgroundColor: '#f9fafb' }}>
        {children}
      </main>
    </div>
  );
}
