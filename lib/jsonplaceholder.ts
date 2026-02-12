export type JsonPlaceholderPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type JsonPlaceholderUser = {
  id: number;
  name: string;
  username: string;
  email: string;
};

export type JsonPlaceholderTodo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

const API_BASE = "https://jsonplaceholder.typicode.com";

type FetchJsonOptions = {
  cache?: RequestCache;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson<T>(path: string, options?: FetchJsonOptions): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    cache: options?.cache,
    next: options?.next,
  });

  if (!res.ok) {
    throw new Error(`JSONPlaceholder request failed: ${res.status} ${res.statusText} (${path})`);
  }

  return (await res.json()) as T;
}

export async function getPosts(limit = 5): Promise<JsonPlaceholderPost[]> {
  await wait(1000);
  return fetchJson<JsonPlaceholderPost[]>(`/posts?_limit=${limit}`);
}

export async function getUser(id: number): Promise<JsonPlaceholderUser> {
  await wait(1000);
  return fetchJson<JsonPlaceholderUser>(`/users/${id}`);
}

export async function getTodosNoStore(limit = 5): Promise<JsonPlaceholderTodo[]> {
  await wait(1000);
  return fetchJson<JsonPlaceholderTodo[]>(`/todos?_limit=${limit}`, {
    cache: "no-store",
  });
}
