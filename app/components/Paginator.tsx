'use client';

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Pagination, SearchParams } from "../api/users/route";

type Numeric<T> = {
  [P in keyof T]: number;
};

export default function Paginator({ pagination }: { pagination?: Pagination }) {
  const router = useRouter();
  const searchParams = useSearchParams()
  const isMobile = useMediaQuery("(max-width: 768px)")
  const currentPage = Number.parseInt(searchParams.get("page") || "1", 10)
  const currentLimit = Number.parseInt(searchParams.get("limit") || "10", 10)
  const totalPages = pagination?.totalPages ?? 0

  const [loading, setLoading] = useState<boolean>(false);

  // const onFilterChange = (param: keyof typeof filterParams, value: string) => {
  //   setFilterParams({
  //     ...filterParams,
  //     [param]: value,
  //   });
  // }

  const onSubmit = (data: Numeric<Required<Pick<SearchParams, "page" | "limit">>>) => {
    setLoading(true);

    const params = new URLSearchParams();
    if (data.page) params.append("page", data.page.toString());
    if (data.limit) params.append("limit", data.limit.toString());

    router.replace(`/?${params.toString()}`);
    setLoading(false);
  };

  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: isMobile ? "16px" : "20px",
        borderRadius: '8px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ display: 'flex', gap: isMobile ? "8px" : "16px", alignItems: isMobile ? "space-between" : "flex-end" }}>
        {/*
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
            opacity: loading || filterParams.page === 1 ? "0.9" : "1",
          }}
          disabled={loading || filterParams.page === 1}
          onClick={() => onSubmit({
            limit: filterParams.limit,
            page: (filterParams.page) - 1
          })}
        >
          Previous
        </button> */}

        <div style={{ width: isMobile ? "60px" : "80px" }}>
          {/* <label
            htmlFor="limit"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontSize: '14px',
              fontWeight: 500,
              color: '#374151',
            }}
          >
            Limit
          </label> */}
          <select
            id="limit"
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '14px',
              backgroundColor: '#fff',
            }}
            // value={filterParams.limit}
            onChange={(event) => onSubmit({
              limit: Number.parseInt(event.target.value),
              page: 1,
            })}
            defaultValue={"10"}
          >
            <option value="2">2</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="10">10</option>
          </select>
        </div>

        {
          totalPages > 0 && new Array(totalPages).fill(1).slice(
            currentPage > 3 ? currentPage - 3 : 0,
            totalPages - currentPage > 3 ? currentPage + 3 : totalPages
          ).map((one, i) => (
            <button
              key={one + i}
              style={{
                padding: isMobile ? "8px 12px" : "10px 24px",
                backgroundColor: (one + i) === currentPage ? '#3b82f6' : '#4d4d4dff',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontSize: isMobile ? "12px" : "14px",
                fontWeight: 500,
                cursor: 'pointer',
                height: isMobile ? "36px" : "42px",
                flex: "0 0 auto",
                opacity: loading || currentPage === totalPages ? "0.9" : "1",
              }}
              disabled={loading || currentPage === totalPages}
              onClick={() => onSubmit({
                limit: currentLimit,
                page: one + i
              })}
            >
              {one + i}
            </button>
          ))
        }

        {/* Filter Button */}
        {/* <button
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
          }}
          disabled={loading}
          onClick={() => onSubmit(filterParams)}
        >
          {loading ? "...Loading" : "Load"}
        </button> */}
      </div>
    </div>
  );
}
