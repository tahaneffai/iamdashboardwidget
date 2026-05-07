const API_BASE = '/server/zoho-api';

export const getAllRecordsFromAPI = async (
  reportLinkName: string,
  criteria?: string,
  _from?: number,
  limit?: number
): Promise<Record<string, any>[]> => {
  try {
    const params = new URLSearchParams({ report: reportLinkName });
    if (criteria) params.append('criteria', criteria);
    if (limit) params.append('max_records', String(limit));

    const response = await fetch(`${API_BASE}?${params.toString()}`);
    const data = await response.json();

    if (Array.isArray(data.data)) return data.data;
    if (data.code === 3000) return data.data || [];
    return [];
  } catch (error) {
    console.error('Catalyst API error:', error);
    return [];
  }
};
