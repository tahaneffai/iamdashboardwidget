# Zoho Creator Widget

A Zoho Creator Widget built with React + TypeScript + Vite that compiles to a single JS bundle for deployment to Zoho Creator.

## Features

- **Single JS Bundle**: Builds to `widget.js` for easy Zoho Creator upload
- **Local Development Mode**: Works standalone with mocked `window.ZOHO` SDK
- **TypeScript**: Full type safety with Zoho Creator API types
- **Hot Module Replacement**: Fast development with Vite HMR
- **ESLint + Prettier**: Code quality and consistent formatting

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

Run the local dev server:

```bash
npm run dev
```

This starts Vite on `http://localhost:5173` with the mocked Zoho SDK. The app displays:
- `✅ Zoho SDK ready` when initialization succeeds
- Logs of `appLinkName` and `ownerName` from environment variables

### Type Checking

Check for TypeScript errors:

```bash
npm run type-check
```

### Linting

Lint the source code:

```bash
npm run lint
```

Fix linting issues automatically:

```bash
npm run lint:fix
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

## Building for Production

### Build the Widget

```bash
npm run build
```

This produces:
- `dist/widget.js` — Single bundled JavaScript file
- `dist/index.html` — HTML entry point
- `dist/widget.css` — Bundled styles

### Watch Build (Continuous Build)

For development with file watchers:

```bash
npm run build:watch
```

### Package for Zoho Creator

Create a zip file ready for upload:

```bash
npm run package
```

This produces `widget.zip` containing the entire `dist/` folder.

## Uploading to Zoho Creator

1. Go to **Zoho Creator** → **Settings** → **Widgets**
2. Click **Upload Widget**
3. Select `widget.zip`
4. Configure widget settings in the Zoho Creator admin panel

## Configuration

All widget configuration lives in **Zoho Creator**, not in code:

- **App Link Name**: Set in Zoho Creator admin (passed via SDK)
- **Form/Report Link Names**: Used when calling `getAllRecords()`, `createRecord()`, etc.
- **Initialization Params**: Retrieved via `ZOHO.CREATOR.UTIL.getInitParams()`

For local development, environment variables in `.env.development` provide defaults:

```env
VITE_APP_LINK_NAME=adplus-erp
VITE_OWNER_NAME=user1_demo466
VITE_DEV_MODE=true
```

## Project Structure

```
src/
├── types/
│   └── zoho.d.ts          # Zoho Creator API TypeScript definitions
├── mocks/
│   └── zohoSDK.mock.ts    # Development-mode SDK mock
├── services/
│   └── zohoService.ts     # Zoho Creator REST API client
├── hooks/                  # Custom React hooks (empty, for future use)
├── components/             # React components (empty, for future use)
├── App.tsx                # Main app component
└── main.tsx               # Entry point
```

## Zoho Creator API Reference

All API calls are handled via `src/services/zohoService.ts`:

### Get All Records

```typescript
import { getAllRecords } from './services/zohoService'

const records = await getAllRecords('Report_LinkName', undefined, 0, 100)
```

### Get Single Record

```typescript
import { getRecord } from './services/zohoService'

const record = await getRecord('Form_LinkName', '123456789')
```

### Create Record

```typescript
import { createRecord } from './services/zohoService'

const { recordId } = await createRecord('Form_LinkName', { Name: 'John' })
```

### Update Record

```typescript
import { updateRecord } from './services/zohoService'

await updateRecord('Form_LinkName', '123456789', { Name: 'Jane' })
```

### Delete Record

```typescript
import { deleteRecord } from './services/zohoService'

await deleteRecord('Form_LinkName', '123456789')
```

### Invoke Custom API

```typescript
import { invokeCustomApi } from './services/zohoService'

const result = await invokeCustomApi('api_name', 'GET')
```

## Important Notes

- **Large ID Handling**: All ID fields (`ID`, `*_ID`) are converted to strings to prevent JavaScript number precision loss
- **Error Handling**: In dev mode, API calls throw errors with descriptive messages
- **Mock SDK**: In dev mode, mock data is returned with success code 3000
- **Entry Point**: Zoho Creator expects `index.html` as the widget entry point

## Development Tips

- **Debugging**: Check browser console for Zoho SDK logs (prefixed with `✅` or `🧪`)
- **Mock Data**: Modify `src/mocks/zohoSDK.mock.ts` to adjust dev defaults
- **Type Safety**: All Zoho API types are in `src/types/zoho.d.ts`
- **Adding Hooks**: Create files in `src/hooks/` and export them
- **Adding Components**: Create files in `src/components/` and import in `App.tsx`

## Troubleshooting

### `ZOHO SDK not available` Error

This is normal in development mode. The mock SDK will provide default data. To test with real Zoho data, upload the widget to Zoho Creator.

### Build Size Too Large

Ensure tree-shaking is working by checking `dist/widget.js`. Unused imports should be removed. Vite handles this automatically.

### TypeScript Errors After Build

Run `npm run type-check` to verify all types are correct before building.

## License

MIT
