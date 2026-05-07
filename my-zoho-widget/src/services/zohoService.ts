/**
 * Zoho Creator API Service
 * Main service for interacting with Zoho Creator REST API V2 via Widget SDK
 */
import { getAllRecordsFromAPI } from './catalystApiService';

const DEV_INIT_PARAMS = {
  appLinkName: 'iam-app',
  ownerName: 'youtlou',
}

const getZoho = () => ((typeof window !== 'undefined' ? window : {}) as any).ZOHO

const isInsideZohoCreator = (): boolean => {
  try {
    const ZOHO = (window as any).ZOHO;
    return !!(ZOHO && ZOHO.CREATOR);
  } catch { return false; }
};

export const getZohoQueryParams = async (): Promise<Record<string, any>> => {
  try {
    const ZOHO = getZoho()
    if (!ZOHO || !ZOHO.CREATOR) {
      const params = new URLSearchParams(window.location.search)
      return Object.fromEntries(params)
    }
    const params = await ZOHO.CREATOR.UTIL.getQueryParams()
    console.log('✅ Zoho query params:', params)
    return params || {}
  } catch (error) {
    console.warn('Failed to get query params:', error)
    return {}
  }
}

export const initZohoSDK = async (): Promise<void> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) {
    console.warn('ZOHO SDK not available - running in development mode with mock data')
    return
  }
  console.log('✅ Zoho Creator SDK initialized')
}

export const getInitParams = async () => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) {
    return DEV_INIT_PARAMS
  }
  try {
    return ZOHO.CREATOR.UTIL.getInitParams()
  } catch (error) {
    console.warn('Failed to get init params, using defaults:', error)
    return DEV_INIT_PARAMS
  }
}

const stringifyIds = (data: any): any => {
  const jsonString = JSON.stringify(data, (key, value) => {
    if ((key === 'ID' || key.endsWith('_ID')) && typeof value === 'number') {
      return String(value)
    }
    return value
  })
  return JSON.parse(jsonString)
}

export const createRecord = async (
  formLinkName: string,
  data: Record<string, any>
): Promise<{ success: boolean; recordId: string }> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) throw new Error('createRecord requires Zoho Creator SDK')
  const { appLinkName } = await getInitParams()
  const response = await ZOHO.CREATOR.DATA.addRecords({
    app_name: appLinkName,
    form_name: formLinkName,
    payload: data,
  })
  if (response.code === 3000) return { success: true, recordId: String(response.data.ID) }
  throw new Error(response.message || 'Failed to create record')
}

export const getRecord = async (
  formLinkName: string,
  recordId: string
): Promise<Record<string, any>> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) throw new Error('getRecord requires Zoho Creator SDK')
  const { appLinkName } = await getInitParams()
  const response = await ZOHO.CREATOR.DATA.getRecordById({
    app_name: appLinkName,
    report_name: formLinkName,
    id: recordId,
  })
  if (response.code === 3000) return stringifyIds(response.data)
  throw new Error(response.message || 'Failed to get record')
}

export const updateRecord = async (
  formLinkName: string,
  recordId: string,
  data: Record<string, any>
): Promise<{ success: boolean }> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) throw new Error('updateRecord requires Zoho Creator SDK')
  const { appLinkName } = await getInitParams()
  const response = await ZOHO.CREATOR.DATA.updateRecordById({
    app_name: appLinkName,
    report_name: formLinkName,
    id: recordId,
    payload: { data },
  })
  if (response.code === 3000) return { success: true }
  throw new Error(response.message || 'Failed to update record')
}

export const deleteRecord = async (
  formLinkName: string,
  recordId: string
): Promise<{ success: boolean; message: string }> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) throw new Error('deleteRecord requires Zoho Creator SDK')
  const { appLinkName } = await getInitParams()
  const response = await ZOHO.CREATOR.DATA.deleteRecordById({
    app_name: appLinkName,
    report_name: formLinkName,
    id: recordId,
  })
  if (response.code === 3000) return { success: true, message: 'Record deleted successfully' }
  throw new Error(response.message || 'Failed to delete record')
}

export const getAllRecords = async (
  reportLinkName: string,
  criteria?: string,
  _from?: number,
  limit?: number
): Promise<Record<string, any>[]> => {
  if (!isInsideZohoCreator()) return getAllRecordsFromAPI(reportLinkName, criteria, _from, limit);
  const ZOHO = getZoho()
  const { appLinkName } = await getInitParams()
  const config: any = { app_name: appLinkName, report_name: reportLinkName }
  if (criteria) config.criteria = criteria
  if (limit !== undefined) config.max_records = limit
  const response = await ZOHO.CREATOR.DATA.getRecords(config)
  if (response.code === 3000) return stringifyIds(response.data || [])
  if (response.code === 9280) return []
  throw new Error(response.message || 'Failed to get records')
}

export const invokeCustomApi = async (
  apiName: string,
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' = 'GET',
  queryParams?: Record<string, any>,
  payload?: Record<string, any>
): Promise<any> => {
  const ZOHO = getZoho()
  if (!ZOHO || !ZOHO.CREATOR) {
    console.warn('invokeCustomApi requires Zoho Creator SDK');
    return null;
  }
  const config: any = {
    api_name: apiName,
    http_method: method,
    content_type: 'application/json',
  }
  if (queryParams) {
    config.query_params = Object.entries(queryParams)
      .map(([key, value]) => `${key}=${value}`)
      .join('&')
  }
  if (payload) config.payload = payload
  const response = await ZOHO.CREATOR.DATA.invokeCustomApi(config)
  return response ? stringifyIds(response) : response
}
