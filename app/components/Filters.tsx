'use client';

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SearchParams } from "../api/users/route";

export default function Filters(
  // {
  //   searchParams,
  // }: {
  //   searchParams: Pick<SearchParams, "search" | "department" | "status">;
  // }
) {
  const router = useRouter();
  const searchParams = useSearchParams()
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [filterParams, setFilterParams] = useState<Pick<SearchParams, "search" | "department" | "status">>({
    search: searchParams.get("search") ?? "",
    department: searchParams.get("department") ?? "",
    status: searchParams.get("status") ?? "",
  });
  const [loading, setLoading] = useState<boolean>(false);

  const onFilterChange = (param: keyof typeof filterParams, value: string) => {
    setFilterParams({
      ...filterParams,
      [param]: value,
    });
  }

  const onSubmit = (data: Pick<SearchParams, "search" | "department" | "status">) => {
    setLoading(true);

    const params = new URLSearchParams();
    if (data.search) params.append("search", data.search);
    if (data.department) params.append("department", data.department);
    if (data.status) params.append("status", data.status);

    router.replace(`/?${params.toString()}`);
    setLoading(false);
  };

  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: isMobile ? '16px' : '20px',
        borderRadius: '8px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ display: 'flex', gap: isMobile ? '8px' : '16px', alignItems: 'flex-end', flexDirection: isMobile ? 'column' : 'row' }}>
        {/* Search by Name */}
        <div style={{ flex: 1, minWidth: isMobile ? '100%' : '200px' }}>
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
            value={filterParams.search}
            onChange={(event) => onFilterChange("search", event.target.value)}
          />
        </div>

        {/* Filter by Department */}
        <div style={{ width: isMobile ? '100%' : '200px', minWidth: isMobile ? '100%' : '180px' }}>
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
            value={filterParams.department}
            onChange={(event) => onFilterChange("department", event.target.value)}
          >
            <option value="">All Departments</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Engineering">Engineering</option>
            <option value="Mathematics">Mathematics</option>
          </select>
        </div>

        {/* Filter by Status */}
        <div style={{ width: isMobile ? '100%' : '200px', minWidth: isMobile ? '100%' : '180px' }}>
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
            value={filterParams.status}
            onChange={(event) => onFilterChange("status", event.target.value)}
          >
            <option value="">All Status</option>
            <option value="graduated">Graduated</option>
            <option value="not_graduated">Not Graduated</option>
          </select>
        </div>

        <button
          style={{
            padding: '10px 24px',
            backgroundColor: '#6d3616ff',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            height: '42px',
            opacity: loading ? "0.9" : "1",
            flex: isMobile ? "1 0 48%" : "0 0 auto",
            width: isMobile ? "100%" : "auto",
          }}
          disabled={loading}
          onClick={() => onSubmit({})}
        >
          {loading ? "...Clearing" : "Clear"}
        </button>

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
            opacity: loading ? "0.9" : "1",
            flex: isMobile ? "1 0 48%" : "0 0 auto",
            width: isMobile ? "100%" : "auto",
          }}
          disabled={loading}
          onClick={() => onSubmit(filterParams)}
        >
          {loading ? "...Filtering" : "Filter"}
        </button>
      </div>
    </div>
  );
}
