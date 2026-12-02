# TanStack Start Vite Boilerplate

A starter template for building full-stack React applications with **TanStack Start**, server-side rendering, and a typed data layer for talking to REST APIs.

## Tech Stack

| Concern | Library |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) (SSR, server functions) on [Vite](https://vite.dev/) + [Nitro](https://nitro.build/) |
| Routing | [TanStack Router](https://tanstack.com/router) — file-based |
| Data fetching | [TanStack Query](https://tanstack.com/query) with SSR integration |
| Tables | [TanStack Table](https://tanstack.com/table) (v9) |
| UI | [Chakra UI v3](https://chakra-ui.com/), [lucide-react](https://lucide.dev/) icons, `next-themes` (color mode) |
| Forms | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/); rich text with [Tiptap](https://tiptap.dev/) (`@tiptap/extension-placeholder` for placeholders) |
| Link previews | `metadata-scraper` (server only, see `utils/link-metadata.server.ts`) |
| API contracts | Zod schemas + a typed `RestClient` |
| i18n | [i18next](https://www.i18next.com/) (`en`, `id`) |
| Client state | [zustand](https://zustand.docs.pmnd.rs/) |
| Realtime | [socket.io-client](https://socket.io/) |
| Pattern matching | [ts-pattern](https://github.com/gvergnaud/ts-pattern) |
| Lint / format | [Biome](https://biomejs.dev/) |
| Tests | [Vitest](https://vitest.dev/) + Testing Library |
| Runtime / package manager | [Bun](https://bun.sh/) |

## Project Structure

```
.
├── public/
│   └── locales/{en,id}/common.json   # Translations, loaded over HTTP
├── src/
│   ├── routes/                       # File-based routes (__root.tsx = document shell + providers)
│   │   └── _app/                     # Demo: layout route + dashboard, projects, settings, focus (delete per project)
│   ├── router.tsx                    # Router + TanStack Query SSR integration
│   ├── components/
│   │   ├── cell/                     # Table cell renderers (text, number, date, badge, link, user, actions)
│   │   ├── forms/                    # React Hook Form inputs (input, select, combobox, daypicker, ...)
│   │   ├── layouts/                  # App providers, admin layout, PageLayout/PageSection/PageSkeleton,
│   │   │                             # NavigationProgress, HasPermission, CanAccess, Authenticated
│   │   ├── table/                    # Data table built on TanStack Table (filters, sorting, pagination)
│   │   ├── showcase/                 # The page at `/`: examples of everything (delete for a real project)
│   │   └── ui/                       # Chakra-based UI pieces (toaster, search input, confirm dialog, filter chips, ...)
│   ├── configs/                      # envs, cookies, metadata, constants, permissions (APP_PERMISSION, RBAC_SCOPE), mock-user
│   ├── contexts/resource-provider/   # Exposes auth/data/menu/RBAC providers to components
│   ├── hooks/                        # useList, useOne, useCreate, useUpdate, useDelete, useTable,
│   │                                 # useInfiniteList, useSSEventStream, useSocket, useSocketListener,
│   │                                 # useRouteLayout, useAppGroup, useInView, useRevealedText, useImage, useBlobUrl, ...
│   ├── providers/
│   │   ├── rest-client/              # Typed fetch client built from route contracts
│   │   ├── data/                     # Data providers (one per API), interceptors, response handlers
│   │   │   └── api/                  # Zod schemas + route contracts per API
│   │   ├── authentications/          # AuthProvider blueprint (no API; returns MOCK_USER)
│   │   ├── rbac/                     # Scoped permission checks for routes and components
│   │   ├── socket/                   # Shared socket.io connections (used by useSocket)
│   │   ├── zustand/                  # createGlobalStore, createContextStore
│   │   ├── menus/                    # Sidebar menu definition
│   │   ├── i18n/                     # i18next setup
│   │   └── tanstack-query/           # QueryClient + router context
│   ├── stores/                       # zustand store modules (ui-store, selection-store examples)
│   ├── types/                        # Shared types (ApiError, pagination, metadata, ...)
│   ├── utils/                        # Server functions (cookies, link metadata), API error helpers, metadata,
│   │                                 # queries (invalidateResources), autosave, text-diff, keyboard, general helpers
│   └── styles/
├── biome.json
├── vite.config.ts
└── tsconfig.json                     # Path alias: @/* → src/*
```

## Prerequisites

- [Bun](https://bun.sh/) 1.x
- A backend API (see [Backend API Contract](#backend-api-contract)). The default data provider points to a public mock API, so the app runs without one.

## Showcase

`bun run dev` opens a showcase page at `/` with a working example and the code of every component and feature: layouts, scoped permissions, forms, the data table, UI components, the data hooks and the local hooks and utilities. It needs no sign-in or backend: the data hooks run against an in-memory provider (`src/providers/data/showcase-provider.ts`, registered as `showcase`). The page lives in `src/components/showcase`; read it next to the demos. To start a real project, delete that folder, replace `src/routes/index.tsx`, and remove the `showcase` provider from `src/providers/data/index.ts` (plus `src/routes/_app` if you do not need the demo routes).

## Getting Started

```bash
bun install
bun run dev           # http://localhost:3000
```

### Scripts

| Command | Description |
|---|---|
| `bun run dev` | Start the dev server on port 3000 |
| `bun run build` | Production build |
| `bun run serve` | Preview the production build |
| `bun run test` | Run Vitest |
| `bun run lint` | Biome lint |
| `bun run format` | Biome format |
| `bun run check` | Biome lint + format + import sorting |

### Environment Variables

Set them in a `.env` file (all are optional). All variables are read in `src/configs/envs.ts`. Only `VITE_`-prefixed variables are exposed to the browser.

| Variable | Default | Description |
|---|---|---|
| `VITE_APP_ENV` | `development` | Environment name; enables i18n debug logs in development |
| `VITE_APP_HOST` | `http://localhost:3000` | Public URL of this app (used to load translations) |
| `VITE_APP_ID` | `TANSTACK-VITE-BOILERPLATE` | Sent as `X-Client-Id` on every API request, and used to prefix cookie names. Must be allowed by the backend |
| `VITE_APP_VERSION` | `dev-environment-v0.0.0` | Sent as `X-Client-Version` |
| `VITE_APP_AUTH_SERVICE_HOST` | `http://localhost:4000` | Base URL of the authentication service |
| `VITE_APP_SOCKET_HOST` | `http://localhost:4000` | socket.io server URL for `useSocket` |
| `VITE_APP_USE_MOCK` | `false` | Reserved for a mock mode; not used yet |
| `VITE_APP_GOOGLE_ADSENSE_ACCOUNT` | — | Enables Google AdSense scripts when set |

## Architecture

Providers are created once in `src/providers/tanstack-query/root-provider.tsx`, passed through the **router context**, and exposed to components by `ResourceProvider`:

```
router context ─► authProvider    login / check / logout
               ─► dataProviders   one per backend API (auth, default, ...)
               ─► rbacProvider    permission checks
               ─► menuProvider    sidebar menu
               ─► queryClient     TanStack Query (shared with SSR)
```

Components never call `fetch` directly — they use the data hooks, which call a data provider, which calls a typed `RestClient`.

```
component ─► useList / useOne / useCreate / ... ─► dataProviders[name] ─► RestClient ─► API
```

## Data Layer

### 1. Describe the API with a contract

Each API has a contract of routes with Zod schemas (`src/providers/data/api/*-schema.ts`). The contract types every call's params, query, payload and response.

```ts
// src/providers/data/api/order-schema.ts
import z from "zod";
import { contract } from "@/providers/rest-client/handler";
import { schema as BaseSchema } from "./base";

const { BaseResponse, BaseResponses, BaseErrorResponse } = BaseSchema;

export const orderRouter = contract({
	orderList: {
		method: "GET",
		path: "/v1/orders",
		response: { 200: BaseResponses, 400: BaseErrorResponse, 500: BaseErrorResponse },
	},
	orderDetail: {
		method: "GET",
		path: "/v1/orders/:id",
		params: z.object({ id: z.string() }),
		response: { 200: BaseResponse, 404: BaseErrorResponse },
	},
});
```

`:id` in a path is replaced from `params`. A `FormData` payload is sent as multipart; anything else is sent as JSON.

### 2. Add a data provider

A data provider maps generic operations (`getList`, `getOne`, `create`, `update`, `delete`, optional `stream`) to the API's routes. Use `auth-provider.ts` and `mock-provider.ts` as references.

```ts
// src/providers/data/order-provider.ts
export function orderProvider(): DataProvider<ResourceKeys> {
	const client = new RestClient({ baseUrl: ENVS.APP_ORDER_SERVICE_HOST, routers: orderRouter });
	client.addRequestInterceptor(authRequestInterceptor);
	client.addResponseInterceptor(authResponseInterceptor);
	const service = client.init();

	return {
		getList: async ({ resource, filters, sorters, pagination, meta }) => {
			const query = generateParams(filters, sorters, pagination, {
				paginationMode: meta?.paginationMode,
				useQueryField: true, // filters as one JSON "queries" param — see Backend API Contract
			});
			return match({ resource })
				.with({ resource: "orderList" }, () =>
					service.orderList({ query }).then(responsesOk).catch(responseError),
				)
				.otherwise(() => Promise.reject(responseError(resourceNotFoundError)));
		},
		// getOne, create, update, delete follow the same pattern
	};
}
```

Then register it:

```ts
// src/providers/data/index.ts
export const dataProviders = {
	auth: authProvider(),
	default: mockProvider(),
	orders: orderProvider(),
};
```

### 3. Use it from components

```tsx
const { queryResult } = useList({
	dataProviderName: "orders",
	resource: "orderList",
	pagination: { currentPage: 1, pageSize: 20 },
	filters: [{ field: "status", value: "paid" }],
	sorters: [{ field: "created_at", order: "desc" }],
});

const createOrder = useCreate({
	dataProviderName: "orders",
	resource: "orderCreate",
	onError: (error) => showErrorToast(error),
});
```

| Hook | Use for |
|---|---|
| `useList` / `useInfiniteList` | Paginated lists (page, infinite or cursor mode) |
| `useTable` | A list wired to TanStack Table (sorting, filters, pagination state) |
| `useOne` | A single record |
| `useCreate` / `useUpdate` / `useDelete` | Mutations |
| `useSSEventStream` | Server-Sent Event streams (e.g. LLM responses) |

`dataProviderName` defaults to `"default"`.

## Authentication

- Tokens are stored in **httpOnly cookies** (`<app_id>_access_token`, `<app_id>_refresh_token`), read and written through TanStack Start server functions (`src/utils/server-actions.ts`).
- `authRequestInterceptor` adds `X-Client-Id`, `X-Client-Version`, `Content-Type` (except for `FormData`) and `Authorization: Bearer <access token>` to every request.
- `authResponseInterceptor` handles expired tokens: on a `401` it calls the auth service's renew endpoint with the refresh token and `X-Renew-Token: true`, stores the new tokens, and retries the original request once. If renewal fails, both cookies are deleted.
- `AuthProvider` (`src/providers/authentications`) is an **API-free blueprint**: `login`, `register`, `check`, `logout`, `getIdentity`, `forgotPassword` and `updatePassword` exist with typed params and the return shapes the routes rely on, and each has a comment saying where to plug in your API and cookies. Today they return mock results, and `getIdentity` returns `MOCK_USER` (`src/configs/mock-user.ts`). Replace each method body with your API calls.
- The demo layout route `src/routes/_app/route.tsx` shows the flow: `check()` then `getIdentity()` in `beforeLoad`, returning `authState` to the router context. It redirects to `/login`, which the boilerplate does not include: add that route or change the redirect.
- To remove the demo: delete `src/routes/_app/`, `src/configs/mock-user.ts` (and point `getIdentity` at your API), and the demo entries in `src/providers/menus/index.tsx`.
- `components/layouts/authenticated.tsx` is the layout guard for authenticated pages.

## Error Handling

Every failed API call rejects with the same `ApiError` shape (`src/types/core.ts`):

```ts
type ApiError = {
	code: number;          // HTTP status
	message: string;       // safe to show to users
	data?: unknown;
	error?: { id: string; type: string; code: number; data?: unknown }; // backend error detail
	requestId?: string;    // X-Request-Id response header
};
```

Show it with `showErrorToast` (`src/utils/api-error.ts`). It displays the message plus an **Error ID** — the backend's error `id`, which matches the server log line, falling back to the request ID — so users can quote it to support:

```ts
useUpdate({ resource: "orderUpdate", onError: (error) => showErrorToast(error, "Could not save the order") });
```

## Streaming (Server-Sent Events)

`useSSEventStream` calls a data provider's `stream` method and dispatches each event to a handler by event name. Each event's `data:` lines are joined with `\n` and JSON-parsed; if parsing fails, the handler receives the raw string.

```tsx
const chat = useSSEventStream<ChatInput, { token: { token: string }; complete: string }>({
	dataProviderName: "agents",
	resource: "agentChat",
	events: {
		token: ({ token }) => appendToMessage(token),
		complete: () => markDone(),
		error: (error) => showErrorToast(error),
	},
});

chat.mutate({ message: "Hello" });
chat.abort(); // cancel the in-flight stream
```

## State Management (zustand)

Server data belongs in TanStack Query (the data hooks). Use [zustand](https://zustand.docs.pmnd.rs/) for client state, through the two helpers in `src/providers/zustand`. Store modules live in `src/stores/` — copy one of the examples to start a new one.

| Helper | Use for | Example |
|---|---|---|
| `createGlobalStore` | App-wide client state (UI preferences, feature flags). Optionally saved to `localStorage` / `sessionStorage` | `src/stores/ui-store.ts` — the admin sidebar's collapsed state, via `useSidebarCollapse` |
| `createContextStore` | State per user, page or component tree — anything that starts from server data | `src/stores/selection-store.ts` |

**Why two:** the app renders on the server, where a module-level store is shared by every request. Never put per-user data in a global store — use a context store, which is created once per provider (per request on the server).

**Global store:**

```ts
// src/stores/ui-store.ts
export const useUIStore = createGlobalStore<UIState>(
	(set) => ({
		sidebarCollapsed: false,
		toggleSidebar: (collapsed) =>
			set((state) => ({ sidebarCollapsed: collapsed ?? !state.sidebarCollapsed })),
	}),
	{ name: "ui", persist: { partialize: ({ sidebarCollapsed }) => ({ sidebarCollapsed }) } },
);

// in a component
const collapsed = useUIStore((state) => state.sidebarCollapsed);
const toggleSidebar = useUIStore((state) => state.toggleSidebar);
```

Persisted stores render their initial state on the server and on the first client render (so hydration matches), then load the saved state right after — `AppProviders` does this with `usePersistedStoresHydration()`. Updates made before that (e.g. in an effect on mount) are kept in memory but not written, so they never overwrite the saved state. Storage keys are prefixed with `VITE_APP_ID`. Change the saved shape by bumping `persist.version` and handling old data in `persist.migrate`.

**Context store:**

```tsx
// src/stores/selection-store.ts
export const selectionStore = createContextStore<SelectionState, { selectedIds?: string[] }>(
	"selection",
	({ selectedIds = [] }) => (set) => ({
		selectedIds,
		toggle: (id) => set((state) => ({ selectedIds: [...state.selectedIds, id] })),
	}),
);

// wrap the part of the tree that shares the state, with an initial value (e.g. from a loader)
<selectionStore.StoreProvider initialState={{ selectedIds: [] }}>
	<OrdersTable />
</selectionStore.StoreProvider>

// inside it
const selectedIds = selectionStore.useStore((state) => state.selectedIds);
```

**Tips:**

- Select only what a component needs (`useStore((state) => state.count)`) so it re-renders only when that changes.
- To select several fields at once, wrap the selector in `useShallow` (re-exported from `@/providers/zustand`): `useStore(useShallow((state) => ({ a: state.a, b: state.b })))`.
- Outside React (event handlers, socket listeners), use `useUIStore.getState()` / `.setState()`, or `selectionStore.useStoreApi()` for a context store.
- Stores appear in Redux DevTools in development.

## Realtime (socket.io)

`useSocket` opens a [socket.io](https://socket.io/) connection in the browser and shares it between every component that uses the same URL; it closes when the last one unmounts. `useSocketListener` dispatches a channel's `{ event, data }` messages to one typed handler per event, and `useSocketEvent` listens to a single event.

```tsx
type NotificationEvents = {
	order_created: { id: string };
	order_cancelled: { id: string; reason: string };
};

const { socket, isConnected, error } = useSocket(ENVS.APP_SOCKET_HOST, {
	auth: (cb) => cb({ token }), // sent on every (re)connect
});

useSocketListener<NotificationEvents>({
	socket,
	channel: "notification",
	handlers: {
		order_created: ({ id }) => refetchOrders(),
	},
});
```

- Handlers can be inline functions — they never cause a resubscribe.
- `socket` is `null` during SSR and until the connection opens; the listener hooks wait for it.
- Pass `enabled: false` to connect later (e.g. after login), and `key` to force a separate connection to the same URL.
- Messages in another shape (e.g. `{ type, payload }`) work with `getEvent` / `getData`.

## Permissions

Permissions are **scoped**. A user (`UserInfo.access`, type `UserAccess`) holds permissions everywhere (`global`) plus permissions inside a scope (`scopes[scopeName][scopeId]`), e.g. in one org or one project:

```ts
access: {
  global: [],
  scopes: { org: { "org-1": ["org_view"] }, project: { "project-1": ["project_view", "project_edit"] } },
}
```

- Define your permissions and scope names in `src/configs/permissions` (`APP_PERMISSION`, `RBAC_SCOPE`); values must match what your backend grants.
- A route activates scopes by ID in `beforeLoad` and returns them as `rbacScope` (the full merged object, e.g. org + project). The permissions in effect are `global` plus those of every active scope. A route with no `rbacScope` only gets `global`. `ResourceProvider` rebuilds the `RBACProvider` when `rbacScope` changes.
- Guard a route: `new RBACProvider({ userInfo: context.authState.user ?? null, params: rbacScope }).checkRouteAccess({ permissions: [...], mode: "any" | "all", location })`. It redirects to `/login` when signed out and `/unauthorized` when denied.
- Guard UI: `<HasPermission permissions={[...]} mode="all" fallback={...}>`, or `usePermission().rbacProvider.can(...)` / `canAny(...)` / `canAll(...)`. An empty list never grants. `<CanAccess can={boolean}>` is a plain boolean gate.
- Menu items take `permissions: AppPermission[]` (shown when the user holds at least one; none = always shown). They are checked against the scope of the **current** route, so gate scope-level items with an org-level permission.

See `src/routes/_app/` for a working demo.

## Menus

The sidebar menu is defined in `src/providers/menus/index.tsx` and passed to `ResourceProvider` as `menuProvider` in `app-providers.tsx`. A route picks its menu group with `staticData: { appGroup }` and its page shell with `staticData: { layout: "default" | "fullscreen" }` (`useAppGroup`, `useRouteLayout`).

## Internationalization

Translations live in `public/locales/<lang>/common.json` and are loaded over HTTP from `VITE_APP_HOST`. Supported languages are `en` (fallback) and `id`; the browser language is detected automatically. Use the `useTranslation` hook in components.

## Routing

Routes are files in `src/routes` (TanStack Router file-based routing); `src/routeTree.gen.ts` is generated — do not edit it. `src/routes/__root.tsx` renders the HTML document, metadata and app providers.

Folders or files inside `src/routes` named `components`, `utils`, `hooks`, `types`, `type`, `schema` or `constants` are **not** treated as routes (see `routeFileIgnorePattern` in `vite.config.ts`), so route-specific code can live next to its route:

```
src/routes/orders/
├── index.tsx          # /orders
├── $id.tsx            # /orders/:id
├── components/        # not a route
└── schema.ts          # not a route
```

## Backend API Contract

The frontend and backend are independent, but the data layer expects a REST API with these conventions (the same ones the companion Go Echo boilerplate uses):

**Request headers** — sent automatically by the interceptors:

| Header | Value |
|---|---|
| `X-Client-Id` | `VITE_APP_ID` — must be in the backend's allowed client IDs |
| `X-Client-Version` | `VITE_APP_VERSION` |
| `Authorization` | `Bearer <access token>` |
| `X-Renew-Token` | `true` — only on the token renew request |

The backend's CORS configuration must allow these headers and expose `X-Request-Id`.

**Responses:**

```jsonc
// Success
{ "code": 200, "message": "...", "data": { } }

// List
{ "code": 200, "message": "...", "data": [ ],
  "metadata": { "total_count": 120, "total_page": 6, "current_page": 1, "per_page": 20,
                "next_cursor": "…", "prev_cursor": "…" } }   // cursors only for cursor pagination

// Error
{ "code": 404, "message": "Order not found",
  "error": { "id": "e2f9…", "type": "NOTFOUND_ERROR", "code": 404, "data": null } }
```

**List query parameters** (built by `generateParams`):

| Parameter | Example | Meaning |
|---|---|---|
| `_page` | `2` | Page number |
| `_limit` | `20` | Page size |
| `_sort` | `-created_at,name` | Comma-separated fields; `-` prefix for descending |
| `queries` | `{"status":"paid"}` | Filters as one JSON object (when `useQueryField: true`); otherwise each filter is its own parameter |

**Streaming:** `text/event-stream` with `event:` names and JSON `data:` lines; an `error` event carries the error body above.

## Code Style

- Biome formats with tabs and sorts imports — run `bun run check` before committing.
- Import from `src` with the `@/` alias.
- Multi-word file names use kebab-case (`form-input.tsx`, `auth-provider.ts`); hooks use `useSomething.ts`.

## Author

**Prasetya Ikra Priyadi** — [mail@prasetyapriyadi.my.id](mailto:mail@prasetyapriyadi.my.id)
