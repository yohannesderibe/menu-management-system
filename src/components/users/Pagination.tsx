// src/components/Pagination.tsx
import React from "react";

interface Props {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (p: number) => void;
  onPageSizeChange: (s: number) => void;
}

const Pagination: React.FC<Props> = ({ page, pageSize, total, onPageChange, onPageSizeChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageSizes = [5, 10, 20, 50];

  return (
    <div className="flex  flex-col sm:flex-row items-center justify-between mt-4 gap-3">
      <div className="flex flex-wrap items-center gap-2 sm:text-sm text-gray-500 ">
        <span>Rows per page:</span>
        <select
         aria-label="page size"
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          className="px-2 py-1 border-green-600  border-2  rounded"
        >
          {pageSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <span>
          {Math.min((page - 1) * pageSize + 1, total)} - {Math.min(page * pageSize, total)} of {total}
        </span>
      </div>

      <div className="flex items-center gap-2 ">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="px-3 py-1 rounded-4xl border disabled:opacity-50 bg-green-500 text-white hover:bg-green-600 transition-colors"
        >
          Previous
        </button>
        <div className="px-3 py-1 rounded bg-white">
          Page {page} / {totalPages}
        </div>
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages}
          className="px-3 py-1 rounded-4xl border disabled:opacity-50 bg-green-500 text-white hover:bg-green-600 transition-colors"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
 