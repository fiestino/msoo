const API_BASE = '/api';

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = JSON.parse(localStorage.getItem('msosi-auth') || '{}')?.state?.token;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const api = {
  auth: {
    login: (payload: { email?: string; phone?: string; password: string }) =>
      request<{ user: any; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    register: (payload: { name: string; email: string; phone: string; password: string; role?: string }) =>
      request<{ user: any; token: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    googleLogin: (payload: { credential: string }) =>
      request<{ user: any; token: string }>('/auth/google', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    me: () => request<{ user: any }>('/auth/me'),
  },

  foods: {
    list: (params?: { q?: string; category?: string; sort?: string }) => {
      const query = new URLSearchParams(params as Record<string, string>).toString();
      return request<{ foods: any[] }>(`/foods${query ? `?${query}` : ''}`);
    },
    get: (id: string) => request<{ food: any }>(`/foods/${id}`),
    create: (data: any) =>
      request<{ item: any }>('/admin/foods', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request<{ item: any }>(`/admin/foods/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/admin/foods/${id}`, { method: 'DELETE' }),
  },

  restaurants: {
    list: () => request<{ restaurants: any[] }>('/restaurants'),
    get: (id: string) => request<{ restaurant: any; menu: any[] }>(`/restaurants/${id}`),
    create: (data: any) =>
      request<{ restaurant: any }>('/admin/restaurants', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) =>
      request<{ restaurant: any }>(`/admin/restaurants/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) =>
      request<{ success: boolean }>(`/admin/restaurants/${id}`, { method: 'DELETE' }),
  },

  orders: {
    list: () => request<{ orders: any[] }>('/orders'),
    get: (id: string) => request<{ order: any }>(`/orders/${id}`),
    create: (data: any) =>
      request<{ order: any }>('/orders', { method: 'POST', body: JSON.stringify(data) }),
    updateStatus: (id: string, status: string) =>
      request<{ order: any }>(`/orders/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),
  },

  admin: {
    stats: () => request<{ stats: any }>('/admin/stats'),
    users: () => request<{ users: any[] }>('/admin/users'),
    toggleUser: (id: string, action: 'ban' | 'unban') =>
      request<{ user: any }>(`/admin/users/${id}/${action}`, { method: 'POST' }),
  },
};
