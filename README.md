# Camera Clip

A single-file iPhone-style camera prototype designed for Aura Browser and AuraClip.

## Run

Serve this folder over HTTPS. On iPhone, open it in Aura Browser or as the page launched by AuraClip. The camera requires HTTPS and user-granted camera permission.

## Photo uploads

Open the gear button, set an HTTPS API endpoint, and save it. Each capture is sent immediately as `multipart/form-data`; the file field defaults to `photo`. An optional bearer token is kept in the current tab only. The API must allow CORS from the hosted site. Avoid putting long-lived credentials in a public client application.

## GitHub Pages

This static site can be published from the repository root with GitHub Pages. The workflow will deploy every push to `main`.

