"use client";
import React, { useEffect, useState, useCallback } from 'react';
import useAuth from '../../hooks/useAuth';
import PaginationBar from '../../components/PaginationBar';
import ListFilters from '../../components/filters/ListFilters';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';

interface Task { _id:string; title:string; isCompleted:boolean; dueDate?:string; priority?:string; updatedAt:string; }
interface Meta { page:number; limit:number; total:number; hasNext:boolean }

const TasksPage: React.FC = () => {
  const { fetchWithToken } = useAuth() || {} as any;
  const backendApiUrl = process.env.NEXT_PUBLIC_BACKEND_API_URL;
  const [tasks,setTasks] = useState<Task[]>([]);
  const [meta,setMeta] = useState<Meta>({ page:1, limit:20, total:0, hasNext:false });
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState<string|null>(null);
  const params = useSearchParams();
  const router = useRouter();
  const [search,setSearch] = useState(params.get('search')||'');
  const [tags,setTags] = useState(params.get('tags')||'');
  const [priority,setPriority] = useState(params.get('priority')||'');
  const [status,setStatus] = useState(params.get('status')||'');
  const [sort,setSort] = useState(params.get('sort')||'-dueDate');
  const [page,setPage] = useState(Number(params.get('page')||1));
  const debouncedSearch = useDebouncedValue(search);

  useEffect(()=>{
    const q = new URLSearchParams();
    if(debouncedSearch) q.set('search', debouncedSearch);
    if(tags) q.set('tags', tags);
    if(priority) q.set('priority', priority);
    if(status) q.set('status', status);
    if(sort !== '-dueDate') q.set('sort', sort);
    if(page !== 1) q.set('page', String(page));
    const qs = q.toString();
    router.replace(`/tasks${qs ? '?' + qs : ''}`);
  },[debouncedSearch, tags, priority, status, sort, page, router]);

  const fetchTasks = useCallback(async (forcedPage=page) => {
    if(!fetchWithToken || !backendApiUrl) return;
    setLoading(true); setError(null);
    try {
      const p = new URLSearchParams({ page:String(forcedPage), limit:String(meta.limit), sort });
      if(debouncedSearch.trim()) p.set('search', debouncedSearch.trim());
      if(tags.trim()) p.set('tags', tags.trim());
      if(priority.trim()) p.set('priority', priority.trim());
      if(status.trim()) p.set('status', status.trim());
      const res = await fetchWithToken(`${backendApiUrl}/tasks?${p.toString()}`);
      if(!res.ok) throw new Error('Erreur chargement tâches');
      const payload = await res.json();
      const items = Array.isArray(payload) ? payload : (payload.data || []);
      const m = Array.isArray(payload) ? { page: forcedPage, limit:items.length, total:items.length, hasNext:false } : payload.meta;
      setTasks(items); setMeta(m); setPage(m.page);
    } catch(e:any){ setError(e.message);} finally { setLoading(false);}  
  },[fetchWithToken, backendApiUrl, debouncedSearch, tags, priority, status, sort, meta.limit, page]);

  useEffect(()=>{ setPage(1); },[debouncedSearch, tags, priority, status, sort]);
  useEffect(()=>{ fetchTasks(page); },[page, fetchTasks]);

  const handleReset = () => {
    setSearch(''); setTags(''); setPriority(''); setStatus(''); setSort('-dueDate'); setPage(1);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Tâches</h1>
  <ListFilters
        search={search}
        setSearch={setSearch}
        sort={sort}
        setSort={setSort}
        sortOptions={[
          { value: '-dueDate', label: 'Échéance proche' },
          { value: 'dueDate', label: 'Échéance lointaine' },
          { value: '-createdAt', label: 'Créées récemment' },
          { value: 'createdAt', label: 'Créées anciennement' },
          { value: 'priority', label: 'Priorité croissante' },
          { value: '-priority', label: 'Priorité décroissante' },
          { value: 'title', label: 'Titre A-Z' },
          { value: '-title', label: 'Titre Z-A' }
        ]}
        extra={
          <>
            <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags csv" className="border px-2 py-1 rounded" aria-label="Tags" />
            <input value={priority} onChange={e=>setPriority(e.target.value)} placeholder="priority csv" className="border px-2 py-1 rounded" aria-label="Priorités" />
            <select value={status} onChange={e=>setStatus(e.target.value)} className="border px-2 py-1 rounded" aria-label="Filtre statut">
              <option value="">(statut)</option>
              <option value="completed">Complétées</option>
              <option value="incomplete">Incomplètes</option>
            </select>
          </>
        }
      />
  <button onClick={handleReset} className="text-xs underline mb-2" aria-label="Réinitialiser filtres">Reset filtres</button>
      {loading && <p>Chargement...</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
      {!loading && tasks.length===0 && <p>Aucune tâche.</p>}
      <ul className="divide-y bg-white rounded shadow">
        {tasks.map(t=> (
          <li key={t._id} className="p-3 flex justify-between gap-4">
            <div>
              <div className="font-semibold flex items-center gap-2">
                {t.title} {t.isCompleted && <span className="text-xs text-green-600 border border-green-300 px-1 rounded">OK</span>}
              </div>
              <div className="text-xs text-gray-500 mt-1 flex gap-3">
                {t.dueDate && <span>Échéance: {new Date(t.dueDate).toLocaleDateString()}</span>}
                <span>MAJ: {new Date(t.updatedAt).toLocaleDateString()}</span>
                {t.priority && <span>Prio: {t.priority}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
  <PaginationBar page={meta.page} limit={meta.limit} total={meta.total} hasNext={meta.hasNext} onChange={(p)=> setPage(p)} />
    </div>
  );
};

export default TasksPage;
