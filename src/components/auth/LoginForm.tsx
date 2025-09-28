
'use client';
import { useState } from 'react';

export default function LoginForm({ onSuccess }: { onSuccess?: (u:any)=>void }) {
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);

  async function submit(e: any) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
      const data = await res.json();
      setLoading(false);
      onSuccess?.(data.user);
      alert('ورود موفق (استب) - demo');
    } catch (err) {
      setLoading(false);
      alert('خطا در ورود');
    }
  }

  return (
    <form onSubmit={submit} className="max-w-sm">
      <label className="block mb-2">نام کاربری</label>
      <input value={username} onChange={e=>setUsername(e.target.value)} className="input-field mb-4 w-full" />
      <label className="block mb-2">رمز</label>
      <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="input-field mb-4 w-full" />
      <button className="px-4 py-2 rounded bg-indigo-600 text-white" disabled={loading}>{loading ? 'در حال...' : 'ورود'}</button>
    </form>
  );
}
