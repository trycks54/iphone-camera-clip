# Home Screen Swap for AuraClip

- Configure your AuraClip bookmark to open the published page with `?role=spectator`.
- On the magician’s phone, open the same page with `?role=magician` in Aura Browser. Select and save a Home Screen screenshot, then start a session.
- The spectator enters the pairing code, takes a Home Screen screenshot using the iPhone controls, returns to the Clip, and chooses **Share screenshot**. Each preview then shows the other phone’s Home Screen.
- Tap the magician’s preview to open its controls, then tap **Reveal**. Both pages receive a synchronized cue to go Home. Swipe up from the bottom or press the Home button to reveal the real Home Screen. Test the full sequence with both devices in the foreground.

GitHub Pages serves the HTML. The WebRTC data channel carries the images and reveal signal. PeerJS Cloud brokers pairing. If pairing fails across networks, try the same Wi-Fi. The magician’s screenshot is saved in that browser. Spectator screenshots are held in memory for the round.

For an Aura integration, the magician page exposes `window.transpositionSwap()` for a native volume action. At reveal time, both pages dispatch the cancelable `transpositionclose` event. A native integration may handle this event and call `preventDefault()` to suppress the Home cue. These names are hooks provided by this page. Automatic closing and the volume trigger require compatible native actions from Aura. See [Apple’s guidance on leaving apps](https://developer.apple.com/forums/thread/768019).
