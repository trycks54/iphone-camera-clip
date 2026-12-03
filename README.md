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
- In Aura Browser, enter **STANDBY** to get a dedicated remote-control screen. When the selected App Clip has a full-screen photo open, either physical volume button triggers it; an on-screen trigger is also available.
- Glitch delay and duration are adjustable with the hidden timing settings and persist on the device.
- Adjusts the camera layout to the available screen size and orientation.

## Run and deploy

The camera requires a secure HTTPS origin. Open the live app above on an iPhone, or serve this folder locally through HTTPS. GitHub Pages publishes the repository root from the `main` branch.

## Permissions and AuraClip compatibility

On launch, the page requests camera access first. When running as an allowed AuraClip page, it then checks Aura's Bluetooth state to trigger the iOS Bluetooth permission request. This state check does not scan for or pair with devices.

The Browser phone’s volume buttons are armed only in Standby mode while the selected App Clip has a full-screen photo open. The page must stay in the foreground. The remote trigger uses the Aura Bluetooth link; both pages must remain open and connected, and Bluetooth must be enabled and allowed for the App Clip to close after its glitch.

### Remote trigger between different Aura users

AuraKit's default pairing only links the App Clip to the Aura Browser that opened it. To connect a different user's Aura Browser, open this page in Aura Browser and the App Clip with the same AuraKit room code in the URL, for example `?room=your-private-room-code`. Use a hard-to-guess code and share it only with the intended user. The browser lists connected App Clips; select the intended device, open a photo on it, and tap **TRIGGER**. Both pages must remain open and connected over Bluetooth. AuraKit room codes are pairing identifiers, not authentication credentials.

AuraKit is loaded from a pinned version of the [AuraKit repository](https://github.com/splitter77/aura_framework) via jsDelivr.

## Photo upload API

The app sends each photo as an HTTP `POST` request using `multipart/form-data`:

- **Endpoint:** `https://api.svenweb.cc/api/images/uploaded?link_id=RMT`
- **File field:** `photo`
- **Format:** JPEG

The API must permit browser requests from the GitHub Pages origin through CORS. The endpoint is set in the page source; the app does not ask the user to enter an endpoint.

## Photo library note

Captured photos upload to the API, but this web page cannot silently save images into the iOS Photos library. Direct Photos-library saving requires a native iOS app with PhotoKit permission.

See [CHANGELOG.md](CHANGELOG.md) for the project history.
