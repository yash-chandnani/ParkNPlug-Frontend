# ParkNPlug Frontend (Next.js)

Next.js 15 (App Router, JavaScript). The original design is kept unchanged (`src/app/globals.css`); new screens use only the same tokens (`src/app/additions.css`).

## Quick start

```bash
cp .env.example .env.local   # same API_KEY and JWT_SECRET as the backend
npm install
npm run dev                  # http://localhost:3000
```
The backend must be running on `BACKEND_URL` (default http://localhost:4000).

## How it connects

- `src/app/api/[...path]/route.js` is a proxy. The browser calls `/api/*` on this app, and the proxy adds the secret `x-api-key` server-side and forwards cookies. The key is never shipped to the browser.
- `src/services/api.js` is the only file that calls the API.
- `src/context/SocketContext.js` holds one Socket.IO connection for signed-in, verified users, authenticated with a short-lived token from `/api/auth/socket-token`.
- `src/middleware.js` runs **adminAuth** (`src/lib/adminAuth.js`) before `/admin` loads. It verifies the JWT cookie and the admin role, and redirects everyone else to `/login`. The backend checks again on every admin call.

## Pages

| Route | What |
|---|---|
| `/`, `/explore`, `/ev`, `/space/[id]`, `/workspace`, `/sell` | original site, now with live data |
| `/login`, `/register`, `/verify`, `/forgot-password` | accounts with email verification |
| `/messages` | real-time chat between driver and owner |
| `/admin` | admin panel: overview, listing requests (approve / needs changes / reject), enquiries with both contacts, spaces, users (block), chats (read, reply as ParkNPlug, close) |
| "Ask AI" button (every page) | AI assistant: "covered parking near me under ₹80" |

## Folders
```
src/app/            routes, proxy, globals.css (original), additions.css (new screens)
src/components/
  ui/ layout/ home/ browse/ space/ workspace/ sell/   original site components
  auth/             LoginForm, RegisterForm, VerifyForm, ForgotForm, Turnstile, AuthShell
  chat/             MessagesView, ConversationList, ChatWindow, MessageBubble
  admin/            AdminView + one component per tab
  ai/               AiAssistant, AiResultCard
src/context/        AppContext (data + session), SocketContext, ToastContext
src/services/api.js all API calls
src/lib/            adminAuth (middleware), format, browse filters, safeNext, serverApi
```
