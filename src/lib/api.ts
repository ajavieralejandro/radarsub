type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type RequestConfig = {
  method?: HttpMethod
  body?: unknown
  headers?: Record<string, string>
}

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

export async function apiRequest<T>(
  path: string,
  config: RequestConfig = {},
): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: config.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
    body: config.body ? JSON.stringify(config.body) : undefined,
  })

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`)
  }

  return (await response.json()) as T
}
