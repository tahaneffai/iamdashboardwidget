/**
 * Development-only mock of window.ZOHO so the app can run outside of Zoho Creator.
 * Returns code 3000 (success) responses with empty/default data.
 */
export const installZohoMock = (): void => {
  if (import.meta.env.VITE_DEV_MODE !== 'true') return
  if ((window as any).ZOHO) return // real SDK already injected

  ;(window as any).ZOHO = {
    CREATOR: {
      UTIL: {
        getInitParams: () => ({
          appLinkName: (import.meta.env.VITE_APP_LINK_NAME as string) || 'iam-app',
          ownerName: (import.meta.env.VITE_OWNER_NAME as string) || 'youtlou',
        }),
        getQueryParams: async () => ({}),
      },
      DATA: {
        getRecords: async () => ({ code: 3000, data: [] }),
        getRecordById: async () => ({ code: 3000, data: {} }),
        addRecords: async () => ({ code: 3000, data: { ID: '999999999999' } }),
        updateRecordById: async () => ({ code: 3000 }),
        deleteRecordById: async () => ({ code: 3000 }),
        invokeCustomApi: async () => ({ code: 3000, data: {} }),
      },
    },
  }
  console.log('🧪 Zoho SDK mock installed for dev mode')
}
