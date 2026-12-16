# Sova Cloud Phone — Alpha 0.3 backend scaffold

This is the first backend scaffold for Sova. It is **not** an Android emulator.
It provides a health endpoint and a device-status API so the website can later
read a real Android host's state.

## Endpoints

- `GET /health` — service health
- `GET /api/device` — current device status
- `POST /api/device/status` — protected status update

## Run locally on a compatible server

Requires Node.js 22+ or Docker.

```bash
cd server
npm install
SOVA_ADMIN_TOKEN="replace-with-a-long-random-secret" npm start
```

Or build the API container:

```bash
docker build -t sova-api ./server
docker run --rm -p 3000:3000 \
  -e SOVA_ADMIN_TOKEN="replace-with-a-long-random-secret" sova-api
```

## Android host requirement

The Android runtime is planned to use redroid. redroid needs a compatible Linux
host kernel with Android Binder support and a privileged/rootful container setup.
A generic free web-hosting container usually cannot provide these host-kernel
features. Do not deploy a privileged Android container to an untrusted service.

The API does not start, install, or stream Android yet. Those functions require
a verified compatible host and a separate authenticated streaming gateway.
Do not put the admin token in the public website or commit it to GitHub.
