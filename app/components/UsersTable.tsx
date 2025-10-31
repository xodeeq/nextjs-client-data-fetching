'use client';

export default function UsersTable() {
  // TODO: Candidates should implement fetching from /api/users
  // and display the data in the table below

  return (
    <div
      style={{
        backgroundColor: '#fff',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
            <th
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Full Name
            </th>
            <th
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Department
            </th>
            <th
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Graduation Date
            </th>
            <th
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Status
            </th>
            <th
              style={{
                padding: '12px 16px',
                textAlign: 'left',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
              }}
            >
              Notes
            </th>
          </tr>
        </thead>
        <tbody>
          {/* TODO: Candidates should replace this with actual data from API */}
          <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
            <td
              colSpan={5}
              style={{
                padding: '40px 16px',
                textAlign: 'center',
                color: '#9ca3af',
                fontSize: '14px',
              }}
            >
              No users data loaded. Please fetch from /api/users endpoint.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
