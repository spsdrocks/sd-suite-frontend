# sd-suite frontend

Serves `suite.simonduke.dev` and `auth.simonduke.dev` (see `src/proxy.ts`).

The gateway and deployment live in
[sd-suite-backend](https://github.com/spsdrocks/sd-suite-backend); clone it next
to this repo.

## Local development

```
npm install
npm run dev
```

With the backend's local stack running, open http://suite.sd.localhost:8080 or
http://auth.sd.localhost:8080.

## Home server

The backend's `make build-up` builds this repo's `Dockerfile`.
