const baseUrl = process.env.NEXT_PUBLIC_API_URL;

const errorHandler = async (res: Response) => {
  if (!res.ok) {
    let errorMessage;
    try {
      const text = await res.text();
      if (text) {
        errorMessage = text.trim();
      } else {
        errorMessage = `HTTP ${res.status}: ${res.statusText}`;
      }
    } catch {
      errorMessage = `HTTP ${res.status}: ${res.statusText}`;
    }
    throw new Error(errorMessage);
  }
};

class ApiService {
  async get<T, U>(url: string, options: { signal?: AbortSignal } = {}, params: U) {
    const queryString = params
      ? '?' +
        new URLSearchParams(
          Object.entries(params).reduce(
            (acc, [key, value]) => {
              if (value !== undefined && value !== null) acc[key] = String(value);
              return acc;
            },
            {} as Record<string, string>,
          ),
        ).toString()
      : '';

    const res = await fetch(`${baseUrl}/${url}${queryString}`, {
      method: 'GET',
      credentials: 'include',
      signal: options.signal,
    });

    await errorHandler(res);

    return (await res.json()) as Promise<T>;
  }

  async post<T>(
    url: string,
    options: { signal?: AbortSignal; body?: Record<string, unknown> } = {},
  ) {
    const res = await fetch(`${baseUrl}/${url}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
    await errorHandler(res);

    return (await res.json()) as Promise<T>;
  }

  async put<T>(
    url: string,
    options: { signal?: AbortSignal; body?: Record<string, unknown> } = {},
  ) {
    const res = await fetch(`${baseUrl}/${url}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
    await errorHandler(res);

    return (await res.json()) as Promise<T>;
  }

  async delete<T>(
    url: string,
    options: { signal?: AbortSignal; body?: Record<string, unknown> } = {},
  ) {
    const res = await fetch(`${baseUrl}/${url}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });
    await errorHandler(res);

    return (await res.json()) as Promise<T>;
  }
}

export const apiService = new ApiService();
