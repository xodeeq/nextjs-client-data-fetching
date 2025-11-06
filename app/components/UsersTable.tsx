'use client';

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { PaginatedData, User } from "../api/users/route";
import Paginator from "./Paginator";


export default function UsersTable(
  // {
  //   searchParams,
  // }: { searchParams: SearchParams }
) {
  // TODO: Candidates should implement fetching from /api/users
  // and display the data in the table below
  const searchParams = useSearchParams();
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [data, setData] = useState<PaginatedData<User> | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/users?${searchParams.toString()}`).then(async (data) => {
      const userData = await data.json() as PaginatedData<User>;
      if (userData) {
        setData(userData);
      }
    }).finally(() => {
      setLoading(false);
    })
  }, [searchParams])

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          overflowX: "auto"
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            minWidth: isMobile ? "100%" : "600px",
            fontSize: isMobile ? "12px" : "14px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th
                style={{
                  padding: isMobile ? "8px 12px" : "12px 16px",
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
                  padding: isMobile ? "8px 12px" : "12px 16px",
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#374151',
                  display: isMobile ? "none" : "table-cell",
                }}
              >
                Department
              </th>
              <th
                style={{
                  padding: isMobile ? "8px 12px" : "12px 16px",
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#374151',
                  display: isMobile ? "none" : "table-cell",
                }}
              >
                Graduation Date
              </th>
              <th
                style={{
                  padding: isMobile ? "8px 12px" : "12px 16px",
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
                  padding: isMobile ? "8px 12px" : "12px 16px",
                  textAlign: 'left',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#374151',
                  display: isMobile ? "none" : "table-cell",
                }}
              >
                Notes
              </th>
            </tr>
          </thead>
          <tbody>
            {/* TODO: Candidates should replace this with actual data from API */}
            {loading ? (
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td
                  colSpan={isMobile ? 3 : 5}
                  style={{
                    padding: '40px 16px',
                    textAlign: 'center',
                    color: '#9ca3af',
                    fontSize: '14px',
                  }}
                >
                  Loading users data. Please wait ...
                </td>
              </tr>
            ) : (data?.data ? (
              data?.data?.length > 0 ? (
                data.data.map((user) => (
                  <tr key={user.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <td
                      style={{
                        padding: '40px 16px',
                        fontSize: '14px',
                      }}
                    >
                      {user.full_name}
                    </td>
                    <td
                      style={{
                        padding: '40px 16px',
                        fontSize: '14px',
                        display: isMobile ? "none" : "table-cell",
                      }}
                    >
                      {user.department}
                    </td>
                    <td
                      style={{
                        padding: '40px 16px',
                        fontSize: '14px',
                        display: isMobile ? "none" : "table-cell",
                      }}
                    >
                      {user.graduation_date}
                    </td>
                    <td
                      style={{
                        padding: '40px 16px',
                        fontSize: '14px',
                      }}
                    >
                      {user.status.split("_").map((word) => word[0].toUpperCase() + word.slice(1)).join(" ")}
                    </td>
                    <td
                      style={{
                        padding: '40px 16px',
                        fontSize: '14px',
                        display: isMobile ? "none" : "table-cell",
                      }}
                    >
                      {user.notes}
                    </td>
                  </tr>
                ))
              ) : (
                <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td
                    colSpan={isMobile ? 3 : 5}
                    style={{
                      padding: '40px 16px',
                      textAlign: 'center',
                      color: '#9ca3af',
                      fontSize: '14px',
                    }}
                  >
                    No users data loaded. Please update the filter.
                  </td>
                </tr>
              )
            ) : (
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td
                  colSpan={isMobile ? 3 : 5}
                  style={{
                    padding: '40px 16px',
                    textAlign: 'center',
                    color: '#9ca3af',
                    fontSize: '14px',
                  }}
                >
                  An error happened. Unable to load data.
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        }}
      >
        <Paginator pagination={data?.pagination} />
      </div>
    </div>
  );
}
