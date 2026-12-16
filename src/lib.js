import { endpoints } from './config.js';

// Sends a form to its endpoint as multipart/form-data. With no endpoint set
// (preview builds), it waits briefly and reports success without sending.
export async function sendForm(kind, data) {
  const url = endpoints[kind];
  if (!url) {
    await new Promise((r) => setTimeout(r, 700));
    return { ok: true, preview: true };
  }
  const fd = new FormData();
  for (const [k, v] of Object.entries(data)) {
    if (v instanceof File) fd.append(k, v);
    else if (Array.isArray(v) && v[0] instanceof File) v.forEach((f) => fd.append(`${k}[]`, f));
    else fd.append(k, typeof v === 'object' && v !== null ? JSON.stringify(v) : v ?? '');
  }
  fd.append('form', kind);
  fd.append('submitted_at', new Date().toString());
  const res = await fetch(url, { method: 'POST', body: fd });
  if (!res.ok) throw new Error(`The form could not be sent (error ${res.status}). Please try again, or email us directly.`);
  return { ok: true };
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v) => v.replace(/[^\d]/g, '').length >= 10;

export function ageFrom(dob) {
  if (!dob) return null;
  const [y, m, d] = dob.split('-').map(Number);
  const now = new Date();
  let a = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) a -= 1;
  return a;
}

export function useStored(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
export function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}
