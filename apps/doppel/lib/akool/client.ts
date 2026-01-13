export interface AkoolClientConfig {
  apiKey: string;
  baseUrl?: string;
}

export interface AkoolSession {
  id: string;
  createdAt: string;
}

export interface AkoolUsage {
  minutes: number;
  rangeStart: string;
  rangeEnd: string;
}

const DEFAULT_BASE_URL = 'https://api.akool.com/v1';

export function createAkoolClient(config: AkoolClientConfig) {
  const baseUrl = config.baseUrl ?? DEFAULT_BASE_URL;

  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${config.apiKey}`,
        ...(init?.headers ?? {})
      }
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(`Akool request failed: ${message}`);
    }

    return response.json() as Promise<T>;
  }

  return {
    async createSession(): Promise<AkoolSession> {
      return request('/sessions', { method: 'POST' });
    },
    async endSession(sessionId: string): Promise<void> {
      await request(`/sessions/${sessionId}`, { method: 'DELETE' });
    },
    async getUsage(rangeStart: string, rangeEnd: string): Promise<AkoolUsage> {
      return request(`/usage?start=${rangeStart}&end=${rangeEnd}`);
    }
  };
}
