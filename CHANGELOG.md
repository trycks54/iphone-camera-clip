# Changelog

## 2026-12-05

### Updated

- Kept normal phone rotation enabled. The App Clip now rotates its live feed only when the camera stream and screen orientations differ, for both front and rear cameras; captured images use the same orientation. Aura Browser camera rendering is unchanged.
- Reversed only the App Clip front-camera rotation direction to match its sensor orientation; the rear camera and Aura Browser are unchanged.

## 2026-12-04

### Updated

- Corrected front-camera orientation per iPhone sensor layout: apply 180° only on the opposite landscape side for older landscape-left front sensors; never mirror the video.

- Removed forced front-camera rotation and mirroring; the App Clip preview and captures now retain the camera stream’s native orientation.


- Hides iOS WebKit’s center video playback controls on the live camera preview while keeping inline autoplay.

- Added PeerJS/WebRTC as an internet backup for cross-distance remote triggers; Bluetooth remains primary, and Aura Browser still starts in standby.

- Added PeerJS/WebRTC internet backup for remote App Clip control: Bluetooth stays primary, and internet signaling pairs devices by shared `?room=` (defaults to `RMT`).

- Plays a long 1.2-second Aura haptic when standby polling detects a changed photo from the API; unchanged polling results do not vibrate.

- Disabled browser pinch, double-tap, and page zoom while retaining the camera zoom buttons.

- Raised shutter sound playback gain to about 40% and lengthened the screen blink from 0.14 to 0.20 seconds; device volume still does not control playback gain.

- Keeps the shutter graphic backed by a CSS drawn button, so the control remains visible if the reference image fails to load.

- Uses the exact shutter button graphic cropped from the supplied reference in both App Clip and Aura Browser camera modes; shutter capture behavior is preserved.

- Removed the top remote-control pill; hold the nine-dot camera control to enter standby.

- Replaced the camera-switch glyph with the exact icon cropped from the supplied reference.

- Aura Browser opens directly to black standby with a lower-right hold gesture to return to camera; the browser camera stays off until then.
- The pre-glitch delay now defaults to 3 seconds and upgrades the previous saved zero-second default.

- Standby dot is 4 px: red while waiting, white only when 2-second API polling detects changed image data, and green when the Aura Browser volume watcher is armed; the browser camera stream stops during standby.
- Simplified Aura Browser standby to a black screen with an upper-right red/green dot reflecting whether the volume watcher is armed; tap the screen to exit.
- Matched the supplied camera reference with translucent safe-area bars, the white ƒ icon, nine-dot control, and ringed shutter button.
- Lowered the shutter sound playback gain without altering the supplied MP3.

### Added

- Bundled the supplied iPhone shutter sound MP3 for local preloading and a quick capture blink.

## 2026-12-01

### Added

- Capped the top and bottom safe-area heights and changed their overlays to translucent black so the live camera extends behind them.
- Thinner clear top safe area with the four camera controls positioned beneath it; reduced the bottom glass bar's tint and height.
- Translucent safe-area glass bars at the top and bottom, with the four camera controls raised higher.
- Glass-material camera controls based on the supplied iOS camera reference, including a frosted mode bar, translucent circular controls, and a reflective shutter button.
- Dedicated Aura Browser remote standby screen with target status, selected App Clip, on-screen trigger, and physical volume buttons armed only while standby is active and the target photo is open.
- Aura Browser physical volume buttons now trigger the selected connected App Clip when its photo is open; the listener arms only while the remote photo is ready.
- Aura Browser remote trigger for a connected App Clip while its latest photo is open full-screen. The browser can select a specific App Clip when multiple peers are connected; use the same `?room=` value on both devices to connect different Aura users.

## 2026-11-30

### Added

- Automatic camera access request when the page opens, followed by an AuraClip Bluetooth-state permission request.
- Aura volume-button trigger in full-screen photo view, with a 2.7-second visual glitch and synthesized static before attempting to close the App Clip.
- Responsive viewport sizing for different phone screen sizes and orientations.
- Default JPEG upload to the configured API endpoint using the `photo` multipart field.
- Hidden timing settings for the pre-glitch delay and glitch duration, stored on the device.

### Changed

- The lower-left thumbnail opens the latest photo full-screen; swipe down returns to the camera.
- Upload success is quiet; upload failures remain visible.
- Disabled text selection and iOS text callouts across the camera UI while keeping settings fields editable.

### Removed

- API endpoint setup prompt, upload progress prompt, and success prompt.
- The upper-right App Clip badge, decorative green dot, full-screen photo close button, and Save to Photos button.
