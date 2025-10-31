'use client';

export default function Filters() {
  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
        {/* Search by Name */}
        <div style={{ flex: 1 }}>
          <label
            htmlFor="search"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
            }}
          >
            Search by Name
          </label>
          <input
            type="text"
            id="search"
            placeholder="Enter name..."
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
            }}
          />
        </div>

        {/* Filter by Department */}
        <div style={{ width: '200px' }}>
          <label
            htmlFor="department"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
            }}
          >
            Department
          </label>
          <select
            id="department"
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              backgroundColor: '#fff',
            }}
          >
            <option value="">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Engineering">Engineering</option>
            <option value="Mathematics">Mathematics</option>
          </select>
        </div>

        {/* Filter by Status */}
        <div style={{ width: '200px' }}>
          <label
            htmlFor="status"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
            }}
          >
            Status
          </label>
          <select
            id="status"
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              backgroundColor: '#fff',
            }}
          >
            <option value="">All Status</option>
            <option value="graduated">Graduated</option>
            <option value="not_graduated">Not Graduated</option>
          </select>
        </div>

        {/* Filter Button */}
        <button
          style={{
            padding: '10px 24px',
            backgroundColor: '#3b82f6',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            height: '42px',
          }}
        >
          Filter
        </button>
      </div>
    </div>
  );
}
