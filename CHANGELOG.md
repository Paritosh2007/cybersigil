# Changelog

## 1.2.0
- **Offline Vault**: download single tracks, or a whole playlist / album / Liked Sigils with one button, and play them
  with no internet. Saved cover art, offline search of your downloads, auto-skip of non-downloaded tracks when offline.
- **Android app** (APK) with the UI bundled; connects to your own CYBERSIGIL server, downloads live on the phone.
- **Phone access** switch in the Windows app (Wi-Fi, protected by a random access key).
- **Self-hosting**: Dockerfile + docker-compose, optional `CYBERSIGIL_TOKEN` access key, `CYBERSIGIL_HOST`.
- Visual overhaul (v9): per-track accent colours, beat-reactive sigil, thorn spectrum, glitch titles, cursor FX,
  and a large performance pass (no backdrop-filter / canvas shadowBlur, memoised waveform, O(1) like lookups).
- GitHub Actions: one workflow builds the Windows installer + Android APK and publishes a Release on a version tag.
