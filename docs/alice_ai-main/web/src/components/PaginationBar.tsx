"use client";
import React from 'react';

interface Props {
  page: number;
  limit: number;
  total: number;
  hasNext: boolean;
  onChange: (nextPage: number) => void;
}

const PaginationBar: React.FC<Props> = ({ page, limit, total, hasNext, onChange }) => {
  const totalPages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="flex items-center justify-between gap-4 mt-4 text-sm">
      <div>Page {page} / {totalPages} • {total} éléments</div>
      <div className="flex gap-2">
        <button
          className="px-3 py-1 border rounded disabled:opacity-40"
          onClick={() => onChange(1)}
          disabled={page === 1}
          aria-label="Première page"
        >«</button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-40"
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          aria-label="Page précédente"
        >‹</button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-40"
          onClick={() => onChange(page + 1)}
          disabled={!hasNext}
          aria-label="Page suivante"
        >›</button>
        <button
          className="px-3 py-1 border rounded disabled:opacity-40"
          onClick={() => onChange(totalPages)}
          disabled={page === totalPages}
          aria-label="Dernière page"
        >»</button>
      </div>
    </div>
  );
};

export default PaginationBar;
