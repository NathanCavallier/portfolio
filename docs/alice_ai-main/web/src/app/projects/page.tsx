"use client";
import React, { useEffect, useState, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import PaginationBar from '../../components/PaginationBar';
import ListFilters from '../../components/filters/ListFilters';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';

interface Project { _id:string; name:string; status:string; description?:string; updatedAt:string; openTasksCount?:number }
interface Meta { page:number; limit:number; total:number; hasNext:boolean }

const ProjectsPage: React.FC = () => {
  const { fetchWithToken } = useAuth() || {} as any;
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
  const [projects,setProjects] = useState<Project[]>([]);
  const [meta,setMeta] = useState<Meta>({ page:1, limit:20, total:0, hasNext:false });
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState<string|null>(null);
  const params = useSearchParams();
  const router = useRouter();
  const [search,setSearch] = useState(params.get('search')||'');
  const [status,setStatus] = useState(params.get('status')||'');
  const [sort,setSort] = useState(params.get('sort')||'-updatedAt');
  const [page,setPage] = useState(Number(params.get('page')||1));
  const debouncedSearch = useDebouncedValue(search);

  useEffect(()=>{
    const q = new URLSearchParams();
    if(debouncedSearch) q.set('search', debouncedSearch);
    if(status) q.set('status', status);
    if(sort !== '-updatedAt') q.set('sort', sort);
    if(page !== 1) q.set('page', String(page));
    const qs = q.toString();
    router.replace(`/projects${qs ? '?' + qs : ''}`);
  },[debouncedSearch, status, sort, page, router]);

  const fetchProjects = useCallback(async (forcedPage=page) => {
    if(!fetchWithToken || !backendApiUrl) return;
    setLoading(true); setError(null);
    try {
      const p = new URLSearchParams({ page:String(forcedPage), limit:String(meta.limit), sort });
      if(debouncedSearch.trim()) p.set('search', debouncedSearch.trim());
      if(status.trim()) p.set('status', status.trim());
      const res = await fetchWithToken(`${backendApiUrl}/projects?${p.toString()}`);
      if(!res.ok) throw new Error('Erreur chargement projets');
      const payload = await res.json();
      const items = Array.isArray(payload) ? payload : (payload.data || []);
      const m = Array.isArray(payload) ? { page: forcedPage, limit:items.length, total:items.length, hasNext:false } : payload.meta;
      setProjects(items); setMeta(m); setPage(m.page);
    } catch(e:any){ setError(e.message);} finally { setLoading(false);}  
  },[fetchWithToken, backendApiUrl, debouncedSearch, status, sort, meta.limit, page]);

  useEffect(()=>{ setPage(1); },[debouncedSearch, status, sort]);
  useEffect(()=>{ fetchProjects(page); },[page, fetchProjects]);

  const handleReset = () => { setSearch(''); setStatus(''); setSort('-updatedAt'); setPage(1); };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Projets</h1>
  <ListFilters
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        sortOptions={[
          { value: '-updatedAt', label: 'Maj récente' },
            { value: '-createdAt', label: 'Créés récemment' },
            { value: 'name', label: 'Nom A-Z' },
            { value: '-name', label: 'Nom Z-A' }
        ]}
        extra={
          <select value={status} onChange={e=>setStatus(e.target.value)} className="border px-2 py-1 rounded" aria-label="Filtre statut">
            <option value="">(statut)</option>
            <option value="active">Actifs</option>
            <option value="on_hold">En pause</option>
            <option value="completed">Terminés</option>
          </select>
        }
      />
  <button onClick={handleReset} className="text-xs underline mb-2" aria-label="Réinitialiser filtres">Reset filtres</button>
      {loading && <p>Chargement...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {!loading && projects.length===0 && <p>Aucun projet.</p>}
      <ul className="divide-y bg-white rounded shadow">
        {projects.map(p=> (
          <li key={p._id} className="p-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold flex items-center gap-2">
                  {p.name}
                  <span className="text-xs bg-gray-100 border px-1 rounded">{p.status}</span>
                  {typeof p.openTasksCount === 'number' && <span className="text-xs text-blue-600">{p.openTasksCount} tâches ouvertes</span>}
                </div>
                {p.description && <p className="text-sm mt-1 line-clamp-2 whitespace-pre-wrap">{p.description}</p>}
              </div>
              <span className="text-xs text-gray-500">MAJ: {new Date(p.updatedAt).toLocaleDateString()}</span>
            </div>
          </li>
        ))}
      </ul>
  <PaginationBar page={meta.page} limit={meta.limit} total={meta.total} hasNext={meta.hasNext} onChange={(p)=> setPage(p)} />
    </div>
  );
};

export default ProjectsPage;
