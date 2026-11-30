# Camera Clip

A single-file iPhone-style camera prototype designed for Aura Browser and AuraClip.

## Run

Serve this folder over HTTPS. On iPhone, open it in Aura Browser or as the page launched by AuraClip. The camera requires HTTPS and user-granted camera permission.

## Photo uploads

Each capture is sent immediately with `POST` as `multipart/form-data`, using the `photo` file field, to `https://api.svenweb.cc/api/images/uploaded?link_id=RMT`. The API must allow CORS from the hosted site.

Tap the lower-left thumbnail to view the latest photo full-screen. Swipe down to return to the live camera. A web page can’t silently write directly into the iOS Photos library; that requires a native iOS app with PhotoKit permission.

While a photo is full-screen in AuraClip, either hardware volume button triggers a brief glitch and calls AuraKit to close the App Clip. Aura 1.9 or later is required for volume-button events. AuraKit notes that closing may fail unless Bluetooth is enabled and allowed. The trigger is inactive outside AuraClip.

## GitHub Pages

This static site is published from the repository root on `main` with GitHub Pages.

