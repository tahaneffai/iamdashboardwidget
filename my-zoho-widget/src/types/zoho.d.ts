declare global {
  interface Window {
    ZOHO?: ZohoCreator
  }
}

interface ZohoCreator {
  CREATOR: {
    UTIL: {
      getInitParams(): { appLinkName: string; ownerName: string }
      getQueryParams(): Promise<Record<string, any>>
    }
    DATA: {
      getRecords(config: ZohoGetRecordsConfig): Promise<ZohoResponse>
      getRecordById(config: ZohoGetByIdConfig): Promise<ZohoResponse>
      addRecords(config: ZohoAddRecordConfig): Promise<ZohoResponse>
      updateRecordById(config: ZohoUpdateConfig): Promise<ZohoResponse>
      deleteRecordById(config: ZohoDeleteConfig): Promise<ZohoResponse>
      invokeCustomApi(config: ZohoCustomApiConfig): Promise<any>
    }
  }
}

export interface ZohoResponse {
  code: number
  message?: string
  data?: any
}

export interface ZohoGetRecordsConfig {
  app_name: string
  report_name: string
  criteria?: string
  max_records?: number
}

export interface ZohoGetByIdConfig {
  app_name: string
  report_name: string
  id: string
}

export interface ZohoAddRecordConfig {
  app_name: string
  form_name: string
  payload: Record<string, any>
}

export interface ZohoUpdateConfig {
  app_name: string
  report_name: string
  id: string
  payload: { data: Record<string, any> }
}

export interface ZohoDeleteConfig {
  app_name: string
  report_name: string
  id: string
}

export interface ZohoCustomApiConfig {
  api_name: string
  http_method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  content_type: string
  query_params?: string
  payload?: Record<string, any>
}

export {}
