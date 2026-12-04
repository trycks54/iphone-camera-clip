# iPhone Camera Clip

A static, mobile-first camera page styled after the supplied iPhone Camera reference. It runs over HTTPS in Aura Browser and can be opened as an AuraClip App Clip.

**Live app:** <https://trycks54.github.io/iphone-camera-clip/>

## Features

- Opens the live camera view on launch, with rear/front camera switching.
- Provides capture, zoom, torch where supported, and a framing grid.
- Uses translucent glass-style controls, a white shutter button with a black inner border and white outer ring, and a frosted mode selector based on the supplied references.
- Preloads the selected MyInstants iPhone shutter sound from the app’s local assets, then briefly blinks the camera screen black when taking a photo. Adds translucent safe-area bars at the top and bottom, with the top camera controls raised clear of the island area.
- Uploads each captured JPEG immediately to the configured API.
- Opens the latest captured photo full-screen from the lower-left thumbnail. Swipe down to return to the camera.
- In AuraClip, either hardware volume button starts the configured visual glitch and synthesized static effect, then asks AuraKit to close the App Clip.
- In Aura Browser, launch into **STANDBY**. When an App Clip has a full-screen photo open, either physical volume button triggers it through Bluetooth when connected, with an automatic internet backup.
- Glitch delay and duration are adjustable with the hidden timing settings and persist on the device.
- Adjusts the camera layout to the available screen size and orientation.

## Run and deploy

The camera requires a secure HTTPS origin. Open the live app above on an iPhone, or serve this folder locally through HTTPS. GitHub Pages publishes the repository root from the `main` branch.

## Permissions and AuraClip compatibility

On launch, the page requests camera access first. When running as an allowed AuraClip page, it then checks Aura's Bluetooth state to trigger the iOS Bluetooth permission request. This state check does not scan for or pair with devices.

The Browser phone’s volume buttons are armed only in Standby mode while the selected App Clip has a full-screen photo open. The page must stay in the foreground. The remote trigger uses the Aura Bluetooth link; both pages must remain open and connected, and Bluetooth must be enabled and allowed for the App Clip to close after its glitch.

### Remote trigger and internet backup

AuraKit Bluetooth remains the primary connection. The app also opens a PeerJS/WebRTC connection as a backup, so the Aura Browser and App Clip can pair over the internet when Bluetooth is unavailable. The browser volume buttons are armed only in Standby while the App Clip has a full-screen photo open. The browser sends the volume trigger over Bluetooth first when that peer is ready, then uses the internet connection if Bluetooth is not ready.

Both devices must use the same room code. The default is `RMT`; add the same `?room=your-private-room-code` to both URLs to isolate your pair or avoid room collisions. Use a hard-to-guess room value and share it only with the intended person. A room code is a pairing identifier, not authentication.

PeerJS Cloud provides signaling. After peers connect, trigger messages travel directly between phones over WebRTC; they do not send photos through PeerJS. PeerJS's default STUN setup can fail on restrictive symmetric NATs, and this app does not configure a TURN relay, so some networks may still prevent the backup connection. See the [PeerJS FAQ](https://peerjs.com/client/faq) and [PeerServer Cloud docs](https://peerjs.com/server/cloud).

PeerJS client v1.5.5 (MIT) loads from [jsDelivr](https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js). AuraKit loads from a pinned version of the [AuraKit repository](https://github.com/splitter77/aura_framework) via jsDelivr.

## Photo upload API

The app sends each photo as an HTTP `POST` request using `multipart/form-data`:

- **Endpoint:** `https://api.svenweb.cc/api/images/uploaded?link_id=RMT`
- **File field:** `photo`
- **Format:** JPEG

The API must permit browser requests from the GitHub Pages origin through CORS. The endpoint is set in the page source; the app does not ask the user to enter an endpoint.

## Photo library note

Captured photos upload to the API, but this web page cannot silently save images into the iOS Photos library. Direct Photos-library saving requires a native iOS app with PhotoKit permission.

See [CHANGELOG.md](CHANGELOG.md) for the project history.
