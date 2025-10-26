# Auth0 Authorization Project

Full-stack application with React client and Express server.

## Structure

```
auth0-authz/
├── client/          # React frontend
├── server/          # Express backend
└── package.json     # Root workspace configuration
```

## Setup

```bash
npm install
```

## Development

Run both client and server:
```bash
npm run dev
```

Run individually:
```bash
npm run dev:client
npm run dev:server
```

## URLs

- Client: http://localhost:3000
- Server: http://localhost:5000
- Health Check: http://localhost:5000/health

## Environment Variables

Create `server/.env` based on `server/.env.example`
