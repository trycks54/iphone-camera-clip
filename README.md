# Camera Clip

A single-file iPhone-style camera prototype designed for Aura Browser and AuraClip.

## Run

Serve this folder over HTTPS. On iPhone, open it in Aura Browser or as the page launched by AuraClip. The camera requires HTTPS and user-granted camera permission.

## Photo uploads

Each capture is sent immediately with `POST` as `multipart/form-data`, using the `photo` file field, to `https://api.svenweb.cc/api/images/uploaded?link_id=RMT`. The API must allow CORS from the hosted site.

Tap the lower-left thumbnail to view the latest photo full-screen. Swipe down to return to the live camera. A web page can’t silently write directly into the iOS Photos library; that requires a native iOS app with PhotoKit permission.

While a photo is full-screen in AuraClip, either hardware volume button triggers a 2.7-second visual glitch and synthesized static, then returns to the live camera. Volume triggers require Aura 1.9 or later. This does not start Bluetooth. AuraKit's App Clip close helper uses Bluetooth, so the App Clip stays open to avoid a Bluetooth prompt.

## GitHub Pages

This static site is published from the repository root on `main` with GitHub Pages.

