"use client";
import React from 'react';

export interface BaseFilterProps {
  search: string; setSearch: (v:string)=>void;
  sort: string; setSort: (v:string)=>void;
  extra?: React.ReactNode; // champs additionnels spécifiques
  sortOptions: { value:string; label:string }[];
}

const ListFilters: React.FC<BaseFilterProps> = ({ search, setSearch, sort, setSort, sortOptions, extra }) => {
  return (
    <div className="flex flex-wrap gap-3 mb-4 items-end">
      <input
        value={search}
        onChange={e=>setSearch(e.target.value)}
        placeholder="Recherche..."
        className="border px-2 py-1 rounded"
        aria-label="Recherche"
      />
      {extra}
      <select
        value={sort}
        onChange={e=>setSort(e.target.value)}
        className="border px-2 py-1 rounded"
        aria-label="Tri"
      >
        {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
};

export default ListFilters;
