"use client";
import React, { useEffect, useState, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import PaginationBar from '../../components/PaginationBar';
import ListFilters from '../../components/filters/ListFilters';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';

interface Note { _id:string; title?:string; content:string; updatedAt:string; tags?:string[] }
interface Meta { page:number; limit:number; total:number; hasNext:boolean }

const NotesPage: React.FC = () => {
  const { fetchWithToken } = useAuth() || {} as any;
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
  const [notes,setNotes] = useState<Note[]>([]);
  const [meta,setMeta] = useState<Meta>({ page:1, limit:20, total:0, hasNext:false });
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState<string|null>(null);
  const params = useSearchParams();
  const router = useRouter();
  const [search,setSearch] = useState(params.get('search')||'');
  const [tags,setTags] = useState(params.get('tags')||'');
  const [sort,setSort] = useState(params.get('sort')||'-updatedAt');
  const [page,setPage] = useState(Number(params.get('page')||1));
  const debouncedSearch = useDebouncedValue(search);

  // Met à jour l'URL quand filtres changent
  useEffect(()=>{
    const q = new URLSearchParams();
    if(debouncedSearch) q.set('search', debouncedSearch);
    if(tags) q.set('tags', tags);
    if(sort !== '-updatedAt') q.set('sort', sort);
    if(page !== 1) q.set('page', String(page));
    const qs = q.toString();
    router.replace(`/notes${qs ? '?' + qs : ''}`);
  },[debouncedSearch, tags, sort, page, router]);

  const fetchNotes = useCallback(async (forcedPage=page) => {
    if(!fetchWithToken || !backendApiUrl) return;
    setLoading(true); setError(null);
    try {
      const p = new URLSearchParams({ page:String(forcedPage), limit:String(meta.limit), sort });
      if(debouncedSearch.trim()) p.set('search', debouncedSearch.trim());
      if(tags.trim()) p.set('tags', tags.trim());
      const res = await fetchWithToken(`${backendApiUrl}/notes?${p.toString()}`);
      if(!res.ok) throw new Error('Erreur chargement notes');
      const payload = await res.json();
      const items = Array.isArray(payload) ? payload : (payload.data || []);
      const m = Array.isArray(payload) ? { page: forcedPage, limit:items.length, total:items.length, hasNext:false } : payload.meta;
      setNotes(items); setMeta(m); setPage(m.page);
    } catch(e:any){ setError(e.message);} finally { setLoading(false);}  
  },[fetchWithToken, backendApiUrl, debouncedSearch, tags, sort, meta.limit, page]);

  useEffect(()=>{ setPage(1); },[debouncedSearch, tags, sort]);
  useEffect(()=>{ fetchNotes(page); },[page, fetchNotes]);

  const handleReset = () => {
    setSearch(''); setTags(''); setSort('-updatedAt'); setPage(1);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Notes</h1>
  <ListFilters
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        sortOptions={[
          { value: '-updatedAt', label: 'Maj récente' },
          { value: '-createdAt', label: 'Création récente' },
          { value: 'createdAt', label: 'Création ancienne' },
          { value: 'title', label: 'Titre A-Z' },
          { value: '-title', label: 'Titre Z-A' }
        ]}
        extra={
          <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags csv" className="border px-2 py-1 rounded" aria-label="Tags" />
        }
      />
  <button onClick={handleReset} className="text-xs underline mb-2" aria-label="Réinitialiser filtres">Reset filtres</button>
      {loading && <p>Chargement...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {!loading && notes.length===0 && <p>Aucune note.</p>}
      <ul className="divide-y bg-white rounded shadow">
        {notes.map(n=> (
          <li key={n._id} className="p-3">
            <div className="flex justify-between">
              <strong>{n.title || '(Sans titre)'}</strong>
              <span className="text-xs text-gray-500">{new Date(n.updatedAt).toLocaleDateString()}</span>
            </div>
            <p className="text-sm mt-1 line-clamp-3 whitespace-pre-wrap">{n.content}</p>
            {n.tags && n.tags.length>0 && <div className="mt-1 flex flex-wrap gap-1">{n.tags.map(t=> <span key={t} className="text-xs bg-gray-100 border px-1 rounded">{t}</span>)}</div>}
          </li>
        ))}
      </ul>
  <PaginationBar page={meta.page} limit={meta.limit} total={meta.total} hasNext={meta.hasNext} onChange={(p)=> setPage(p)} />
    </div>
  );
};

export default NotesPage;
