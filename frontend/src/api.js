const API_BASE_URL = 'http://localhost:8001';

export const api = {
  async analyzeTranscript(transcript) {
    const response = await fetch(`${API_BASE_URL}/api/analyze-transcript`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript }),
    });
    if (!response.ok) throw new Error('Failed to analyze transcript');
    return response.json();
  },

  async createIncident(incident) {
    const response = await fetch(`${API_BASE_URL}/api/incidents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(incident),
    });
    if (!response.ok) throw new Error('Failed to create incident');
    return response.json();
  },

  async getIncidents(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    const url = `${API_BASE_URL}/api/incidents${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch incidents');
    return response.json();
  },

  async getIncident(id) {
    const response = await fetch(`${API_BASE_URL}/api/incidents/${id}`);
    if (!response.ok) throw new Error('Failed to fetch incident');
    return response.json();
  },

  async getDashboardStats(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    const url = `${API_BASE_URL}/api/dashboard/stats${params.toString() ? '?' + params.toString() : ''}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch stats');
    return response.json();
  },
};
