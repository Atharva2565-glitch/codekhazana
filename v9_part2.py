import json, sys
sys.stdout.reconfigure(encoding='utf-8')
P = r'C:\Users\Atharva Suryawanshi\AppData\Local\Temp\opencode\repos\codekhazana\snippets.js'
text = open(P, encoding='utf-8').read()
items = json.loads(text[text.index('['):text.rindex('];')+1])
seen = {s['id'] for s in items}

def add_code(sid,title,category,desc,icon,difficulty,tags,files,howto,featured=False,stacks=None):
    if sid in seen:
        print('skip duplicate', sid); return
    seen.add(sid)
    items.append({'id':sid,'title':title,'category':category,'desc':desc,'icon':icon,'difficulty':difficulty,'tags':tags,'stacks':stacks or ['html'],'preview':None,'previewHeight':0,'files':files,'howto':howto,'featured':featured})

add_code('vue-login-form','Vue Login Form','UI Components','Vue 3 login with reactive validation in one SFC.','🟩','Beginner',['vue','login','form','validation'],[
 {'name':'LoginForm.vue','lang':'vue','code':'''<script setup>
import { reactive, ref } from 'vue'

const form = reactive({ email: '', password: '' })
const error = ref('')
const done = ref(false)

function submit() {
  if (!form.email.includes('@')) return (error.value = 'Enter a valid email.')
  if (form.password.length < 8) return (error.value = 'Password needs 8+ characters.')
  error.value = ''
  done.value = true
}
</script>

<template>
  <form @submit.prevent="submit" style="max-width:380px;margin:auto;font-family:system-ui">
    <h2>Welcome back</h2>
    <p v-if="error" style="color:#dc2626">{{ error }}</p>
    <label>Email <input v-model="form.email" type="email" style="width:100%;padding:12px;margin:8px 0" /></label>
    <label>Password <input v-model="form.password" type="password" style="width:100%;padding:12px;margin:8px 0" /></label>
    <button style="width:100%;padding:13px;background:#16a34a;color:#fff;border:0;border-radius:999px;font-weight:900">
      {{ done ? 'Signed in ✓' : 'Sign in' }}
    </button>
  </form>
</template>'''},
],'Needs a Vue 3 build setup (Vite). reactive() for the form object, ref() for scalars.',stacks=['vue'])
add_code('vue-counter-todo','Vue Counter + Todo','Developer Tools','ref, computed and v-for working together in one component.','🟩','Beginner',['vue','todo','computed','state'],[
 {'name':'TodoApp.vue','lang':'vue','code':'''<script setup>
import { ref, computed } from 'vue'

const count = ref(0)
const draft = ref('')
const todos = ref([
  { id: 1, text: 'Learn Vue reactivity', done: false },
  { id: 2, text: 'Ship a mini app', done: true },
])
const remaining = computed(() => todos.value.filter(t => !t.done).length)

function add() {
  const text = draft.value.trim()
  if (!text) return
  todos.value.push({ id: Date.now(), text, done: false })
  draft.value = ''
}
</script>

<template>
  <div style="font-family:system-ui;max-width:420px;margin:auto">
    <h2>Count: {{ count }}</h2>
    <button @click="count--">-</button>
    <button @click="count++">+</button>
    <form @submit.prevent="add" style="display:flex;gap:8px;margin:18px 0">
      <input v-model="draft" placeholder="New task…" style="flex:1;padding:11px" />
      <button>Add</button>
    </form>
    <p>{{ remaining }} remaining</p>
    <ul>
      <li v-for="t in todos" :key="t.id">
        <label>
          <input type="checkbox" v-model="t.done" />
          <span :style="{ textDecoration: t.done ? 'line-through' : 'none' }">{{ t.text }}</span>
        </label>
      </li>
    </ul>
  </div>
</template>'''},
],'computed() auto-tracks todos — no manual recounting.',stacks=['vue'])
add_code('vue-fetch-users','Vue Data Fetching','Developer Tools','Fetch on mount with loading/error states and cleanup.','📡','Intermediate',['vue','fetch','api','lifecycle'],[
 {'name':'UserList.vue','lang':'vue','code':'''<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const users = ref([])
const loading = ref(true)
const error = ref('')
let controller = null

async function load() {
  controller = new AbortController()
  loading.value = true
  error.value = ''
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
    if (!res.ok) throw new Error('HTTP ' + res.status)
    users.value = await res.json()
  } catch (e) {
    if (e.name !== 'AbortError') error.value = e.message
  } finally {
    loading.value = false
  }
}

onMounted(load)
onUnmounted(() => controller && controller.abort())
</script>

<template>
  <div style="font-family:system-ui">
    <button @click="load">↻ Refetch</button>
    <p v-if="loading">Loading users…</p>
    <p v-else-if="error" role="alert">Failed: {{ error }}</p>
    <ul v-else>
      <li v-for="u in users" :key="u.id"><b>{{ u.name }}</b> — {{ u.email }}</li>
    </ul>
  </div>
</template>'''},
],'AbortController in onUnmounted prevents stale updates.',stacks=['vue'])

add_code('svelte-counter','Svelte Counter (Runes)','Developer Tools','Svelte 5 runes: $state makes reactivity one line.','🧡','Beginner',['svelte','counter','runes','state'],[
 {'name':'Counter.svelte','lang':'svelte','code':'''<script>
  let count = $state(0);
  let doubled = $derived(count * 2);
</script>

<main style="font-family: system-ui; text-align: center">
  <h2>Count: {count}</h2>
  <p>Doubled: {doubled}</p>
  <button onclick={() => count--}>-</button>
  <button onclick={() => (count = 0)}>Reset</button>
  <button onclick={() => count++}>+</button>
</main>''' },
],'Svelte 5 runes replace Svelte 4 stores for local state.',stacks=['svelte'])
add_code('svelte-todo','Svelte Todo (Runes)','Developer Tools','Reactive todo list with $derived remaining count.','🧡','Beginner',['svelte','todo','list','runes'],[
 {'name':'Todo.svelte','lang':'svelte','code':'''<script>
  let draft = $state('');
  let todos = $state([
    { id: 1, text: 'Learn Svelte runes', done: false },
    { id: 2, text: 'Ship a mini app', done: true },
  ]);
  let remaining = $derived(todos.filter((t) => !t.done).length);

  function add(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    todos = [...todos, { id: Date.now(), text, done: false }];
    draft = '';
  }
</script>

<form onsubmit={add} style="display:flex;gap:8px;font-family:system-ui">
  <input bind:value={draft} placeholder="New task…" style="flex:1;padding:11px" />
  <button>Add</button>
</form>
<p>{remaining} remaining</p>
<ul>
  {#each todos as t (t.id)}
    <li>
      <label>
        <input type="checkbox" bind:checked={t.done} />
        <span style="text-decoration: {t.done ? 'line-through' : 'none'}">{t.text}</span>
      </label>
    </li>
  {/each}
</ul>''' },
],'bind:checked mutates runes state and $derived updates for free.',stacks=['svelte'])
add_code('svelte-fetch','Svelte Fetch on Mount','Developer Tools','onMount fetch with loading and error states.','📡','Intermediate',['svelte','fetch','api','onmount'],[
 {'name':'UserList.svelte','lang':'svelte','code':'''<script>
  import { onMount } from 'svelte';

  let users = $state([]);
  let loading = $state(true);
  let error = $state('');

  async function load() {
    loading = true;
    error = '';
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      users = await res.json();
    } catch (e) {
      error = e.message;
    } finally {
      loading = false;
    }
  }

  onMount(load);
</script>

<button onclick={load}>↻ Refetch</button>
{#if loading}
  <p>Loading users…</p>
{:else if error}
  <p role="alert">Failed: {error}</p>
{:else}
  <ul>
    {#each users as u (u.id)}
      <li><b>{u.name}</b> — {u.email}</li>
    {/each}
  </ul>
{/if}''' },
],'Point the URL at your API; AbortController can be added like the Vue version.',stacks=['svelte'])

add_code('ts-api-client','TypeScript Typed API Client','Developer Tools','Generic fetch wrapper with typed responses and errors.','🔷','Intermediate',['typescript','api','fetch','generics'],[
 {'name':'api.ts','lang':'ts','code':'''export interface ApiErrorBody {
  message: string;
  code?: string;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  constructor(status: number, body: ApiErrorBody) {
    super(body.message);
    this.status = status;
    this.code = body.code;
  }
}

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5000';

export async function apiGet<T>(path: string, token?: string): Promise<T> {
  const res = await fetch(BASE_URL + path, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const body = await res.json().catch(() => ({} as ApiErrorBody));
  if (!res.ok) throw new ApiError(res.status, body as ApiErrorBody);
  return body as T;
}

export interface User { id: number; name: string; email: string }

// Usage: const users = await apiGet<User[]>('/api/users', token);
'''} ,
],'Generic <T> + custom ApiError keep call sites type-safe.',stacks=['typescript'])
add_code('ts-debounce-generic','TypeScript Generic Debounce','JavaScript Utilities','Type-preserving debounce for any function signature.','⏱️','Intermediate',['typescript','debounce','generics','utility'],[
 {'name':'debounce.ts','lang':'ts','code':'''export function debounce<A extends unknown[]>(
  fn: (...args: A) => void,
  delay = 300,
): (...args: A) => void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return function debounced(this: unknown, ...args: A) {
    if (timer) clearTimeout(timer);
    const self = this;
    timer = setTimeout(() => fn.apply(self, args), delay);
  };
}

// Usage with full type inference:
// const onSearch = debounce((q: string, limit: number) => fetchResults(q, limit), 250);
'''} ,
],'A extends unknown[] preserves the wrapped signature exactly.',stacks=['typescript'])
add_code('ts-form-state','TypeScript Form Validation Types','Forms & Inputs','Interfaces + validator returning typed field errors.','✅','Intermediate',['typescript','form','validation','types'],[
 {'name':'formTypes.ts','lang':'ts','code':'''export interface SignupForm {
  name: string;
  email: string;
  password: string;
  plan: 'free' | 'pro' | 'team';
}

export type FormErrors<T> = Partial<Record<keyof T, string>>;

export function validateSignup(data: SignupForm): FormErrors<SignupForm> {
  const errors: FormErrors<SignupForm> = {};
  if (data.name.trim().length < 2) errors.name = 'Name is too short';
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email)) errors.email = 'Invalid email';
  if (data.password.length < 8) errors.password = 'Needs 8+ characters';
  return errors;
}

// Usage:
// const errors = validateSignup(form); // errors.email?: string
'''} ,
],'Mapped type Partial<Record<keyof T, string>> gives per-field errors.',stacks=['typescript'])
add_code('ts-event-emitter','TypeScript Typed Event Emitter','JavaScript Utilities','Generic emitter with strongly-typed event maps.','📢','Advanced',['typescript','events','generics','pubsub'],[
 {'name':'emitter.ts','lang':'ts','code':'''type Handler<T> = (payload: T) => void;

export class Emitter<Events extends Record<string, unknown>> {
  private handlers = new Map<keyof Events, Set<Handler<never>>>();

  on<K extends keyof Events>(event: K, handler: Handler<Events[K]>): () => void {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set());
    const set = this.handlers.get(event)!;
    set.add(handler as Handler<never>);
    return () => set.delete(handler as Handler<never>);
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    this.handlers.get(event)?.forEach((h) => (h as Handler<Events[K]>)(payload));
  }
}

interface AppEvents {
  login: { userId: number };
  toast: { message: string };
}

export const bus = new Emitter<AppEvents>();
// bus.on('login', ({ userId }) => console.log(userId)); // typed ✓
'''} ,
],'Event map generic = autocomplete and type-checking on every emit.',stacks=['typescript'])

add_code('react-use-reducer-todo','React Todo with useReducer','Developer Tools','Reducer pattern: actions, pure state transitions.','⚛️','Intermediate',['react','reducer','todo','state'],[
 {'name':'TodoReducer.jsx','lang':'jsx','code':'''import { useReducer, useState } from 'react';

const initial = [
  { id: 1, text: 'Learn useReducer', done: false },
  { id: 2, text: 'Ship it', done: true },
];

function reducer(state, action) {
  switch (action.type) {
    case 'add':
      return [...state, { id: Date.now(), text: action.text, done: false }];
    case 'toggle':
      return state.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
}

export default function TodoReducer() {
  const [todos, dispatch] = useReducer(reducer, initial);
  const [draft, setDraft] = useState('');

  function add(e) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    dispatch({ type: 'add', text });
    setDraft('');
  }

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', maxWidth: 440, margin: '0 auto' }}>
      <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="New task…" style={{ flex: 1, padding: 12 }} />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((t) => (
          <li key={t.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: 'toggle', id: t.id })} />
            <span style={{ flex: 1, textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
            <button onClick={() => dispatch({ type: 'remove', id: t.id })}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}''' },
],'Reducer scales better than scattered useState when actions multiply.',stacks=['react'])
add_code('react-context-theme','React Theme Context','Developer Tools','ThemeProvider + useTheme hook with localStorage.','🎨','Intermediate',['react','context','theme','hooks'],[
 {'name':'theme.jsx','lang':'jsx','code':'''import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext('light');

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

// Usage in any component:
// const { theme, toggle } = useTheme();
// <button onClick={toggle}>{theme === 'light' ? '🌙 Dark' : '☀️ Light'}</button>
'''} ,
],'Persist on effect; components only consume via the hook.',stacks=['react'])
add_code('react-hook-uselocalstorage','React useLocalStorage Hook','JavaScript Utilities','A useState that survives reloads — with safe parsing.','💾','Intermediate',['react','hook','localstorage','state'],[
 {'name':'useLocalStorage.js','lang':'js','code':'''import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable (private mode) — state still works in memory */
    }
  }, [key, value]);

  return [value, setValue];
}

// Usage:
// const [name, setName] = useLocalStorage('profile-name', 'Atharva');
'''} ,
],'JSON parse/set in try/catch — private-mode safe by design.',stacks=['react'])
add_code('react-controlled-form','React Controlled Form Validation','Forms & Inputs','One state object, field errors, and a clean submit.','📝','Intermediate',['react','form','validation','controlled'],[
 {'name':'SignupForm.jsx','lang':'jsx','code':'''import { useState } from 'react';

const initial = { name: '', email: '', password: '' };

export default function SignupForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function update(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: '' });
  }

  function submit(e) {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your name';
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email)) next.email = 'Invalid email';
    if (form.password.length < 8) next.password = 'Needs 8+ characters';
    setErrors(next);
    if (!Object.keys(next).length) setDone(true);
  }

  const field = (label, name, type = 'text') => (
    <label style={{ display: 'block', marginTop: 12, fontWeight: 800, fontSize: '.82rem' }}>
      {label}
      <input name={name} type={type} value={form[name]} onChange={update} style={{ display: 'block', width: '100%', padding: 12, marginTop: 6 }} />
      {errors[name] ? <span style={{ color: '#dc2626' }}>{errors[name]}</span> : null}
    </label>
  );

  return (
    <form onSubmit={submit} style={{ maxWidth: 400, margin: '0 auto', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h2>Create account</h2>
      {field('NAME', 'name')}
      {field('EMAIL', 'email', 'email')}
      {field('PASSWORD', 'password', 'password')}
      <button type="submit" style={{ width: '100%', marginTop: 18, padding: 14, border: 0, borderRadius: 999, background: '#2563eb', color: '#fff', fontWeight: 900 }}>
        {done ? 'Account created ✓' : 'Create account'}
      </button>
    </form>
  );
}''' },
],'Computed keys [name] keep one update handler for every field.',stacks=['react'])
add_code('react-optimistic-like','React Optimistic Like Button','UI Components','Instant UI update with rollback if the request fails.','❤️','Advanced',['react','optimistic','ui','async'],[
 {'name':'LikeButton.jsx','lang':'jsx','code':'''import { useState } from 'react';

export default function LikeButton({ initialLikes = 128, onLike }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (busy) return;
    const wasLiked = liked;
    // Optimistic: flip the UI first…
    setLiked(!wasLiked);
    setLikes((n) => n + (wasLiked ? -1 : 1));
    setBusy(true);
    try {
      await onLike(!wasLiked); // your API call here
    } catch {
      // …roll back if the server disagrees.
      setLiked(wasLiked);
      setLikes((n) => n + (wasLiked ? 1 : -1));
    } finally {
      setBusy(false);
    }
  }

  return (
    <button onClick={toggle} disabled={busy} style={{
      border: liked ? '1.5px solid #db2777' : '1.5px solid #cbd5e1',
      background: liked ? '#fdf2f8' : '#fff',
      color: liked ? '#db2777' : '#334155',
      borderRadius: 999, padding: '11px 18px', fontWeight: 900, cursor: 'pointer',
    }}>
      {liked ? '♥' : '♡'} {likes.toLocaleString('en-IN')}
    </button>
  );
}''' },
],'Flip first, await, roll back on catch — perceived speed without lies.',stacks=['react'])

add_code('angular-counter','Angular Counter Component','Developer Tools','Standalone Angular component with signals.','🅰️','Beginner',['angular','component','signals','counter'],[
 {'name':'counter.component.ts','lang':'ts','code':'''import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  template: `
    <h2>Count: {{ count() }}</h2>
    <p>Doubled: {{ doubled() }}</p>
    <button (click)="count.update(v => v - 1)">-</button>
    <button (click)="count.set(0)">Reset</button>
    <button (click)="count.update(v => v + 1)">+</button>
  `,
})
export class CounterComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);
}''' },
],'Signals replace zones boilerplate — computed derives like Vue.',stacks=['angular'])
add_code('angular-http-users','Angular HttpClient Users','Developer Tools','Injectable service + component fetching with HttpClient.','📡','Intermediate',['angular','http','service','api'],[
 {'name':'users.service.ts','lang':'ts','code':'''import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User { id: number; name: string; email: string }

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private url = 'https://jsonplaceholder.typicode.com/users';

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }
}''' },
 {'name':'user-list.component.ts','lang':'ts','code':'''import { Component, inject, signal } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { UsersService, User } from './users.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [AsyncPipe],
  template: `
    @if (users(); as list) {
      <ul>
        @for (u of list; track u.id) {
          <li><b>{{ u.name }}</b> — {{ u.email }}</li>
        }
      </ul>
    } @else {
      <p>Loading…</p>
    }
  `,
})
export class UserListComponent {
  private service = inject(UsersService);
  users = signal<User[] | null>(null);

  constructor() {
    this.service.getUsers().subscribe((data) => this.users.set(data));
  }
}''' },
],'HttpClient needs provideHttpClient() in main.ts bootstrap.',stacks=['angular'])

add_code('astro-hero-section','Astro Hero Section','Landing Sections','Astro frontmatter + markup, zero JS shipped.','🚀','Beginner',['astro','hero','landing','static'],[
 {'name':'Hero.astro','lang':'astro','code':'''---
const title = 'Ship faster with Astro';
const stats = [
  { value: '0kb', label: 'JS by default' },
  { value: '100', label: 'Lighthouse score' },
  { value: '5min', label: 'To first deploy' },
];
---

<section style="text-align:center;padding:72px 20px;font-family:system-ui">
  <span style="background:#ffedd5;border-radius:999px;padding:7px 14px;font-weight:800;font-size:.82rem">
    ⚡ Islands architecture
  </span>
  <h1 style="font-size:clamp(2rem,6vw,3.6rem);margin:20px auto 12px;max-width:720px">{title}</h1>
  <p style="color:#64748b;max-width:520px;margin:0 auto 26px">
    Content-first sites with interactive islands only where they earn it.
  </p>
  <div style="display:flex;gap:24px;justify-content:center;flex-wrap:wrap">
    {stats.map((s) => (
      <div>
        <b style="display:block;font-size:1.6rem">{s.value}</b>
        <small style="color:#94a3b8;font-weight:800">{s.label}</small>
      </div>
    ))}
  </div>
</section>''' },
],'Frontmatter runs at build time — map() renders static HTML.',stacks=['astro'])
add_code('astro-counter-island','Astro Counter Island','Developer Tools','Static page + one hydrated island via client:visible.','🏝️','Intermediate',['astro','island','hydration','counter'],[
 {'name':'index.astro','lang':'astro','code':'''---
import Counter from '../components/Counter.vue';
---

<html lang="en">
  <body style="font-family:system-ui;text-align:center;padding:60px 20px">
    <h1>This page ships almost no JavaScript…</h1>
    <p>…until the counter island scrolls into view.</p>
    <!-- client:visible hydrates only when visible -->
    <Counter client:visible />
  </body>
</html>''' },
 {'name':'Counter.vue','lang':'vue','code':'''<script setup>
import { ref } from 'vue';
const count = ref(0);
</script>

<template>
  <div>
    <h2>{{ count }}</h2>
    <button @click="count++">Increment</button>
  </div>
</template>''' },
],'Islands: static HTML everywhere, JS only inside client:* directives.',stacks=['astro'])

add_code('lit-counter','Lit Counter Element','Developer Tools','Web component with LitElement and reactive properties.','💡','Intermediate',['lit','web-components','counter','custom-element'],[
 {'name':'khazana-counter.js','lang':'js','code':'''import { LitElement, html, css } from 'lit';

export class KhazanaCounter extends LitElement {
  static properties = { count: { type: Number } };
  static styles = css`
    button { border-radius: 999px; padding: 10px 16px; font-weight: 900; cursor: pointer; }
  `;
  constructor() {
    super();
    this.count = 0;
  }
  render() {
    return html`
      <h3>Count: ${this.count}</h3>
      <button @click=${() => this.count--}>-</button>
      <button @click=${() => this.count = 0}>Reset</button>
      <button @click=${() => this.count++}>+</button>
    `;
  }
}
customElements.define('khazana-counter', KhazanaCounter);

// Usage anywhere: <khazana-counter></khazana-counter>
'''} ,
],'Framework-agnostic: works in React, Vue, or plain HTML.',stacks=['lit'])

out = 'window.CODEKHAZANA_SNIPPETS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ';\n'
with open(P, 'w', encoding='utf-8') as f:
    f.write(out)
ids = [s['id'] for s in items]
assert len(ids) == len(set(ids)), 'duplicate ids'
for s in items:
    assert s.get('files'), s['id']
print('total:', len(items))
from collections import Counter
print(Counter(s['category'] for s in items))
print('previews:', sum(1 for s in items if s.get('preview')))
