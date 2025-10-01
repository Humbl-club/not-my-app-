# Technical Photo Handling (No Client-side Validation)

Photo evaluation has been removed from the client entirely. The browser only handles capture or file selection and displays a preview for the user. There is no face detection, scoring, or quality gating.

## Client behavior
- Accepts JPEG/JPG and PNG files
- Optional camera capture with preview
- Strips EXIF metadata client‑side before passing to the app state
- All UI text is provided by i18n; no hardcoded strings

## Security and privacy
- EXIF data is removed client‑side to protect location/device metadata
- No model downloads, no AI, no large client bundles
- Optional server‑side checks are recommended:
  - Antivirus scanning (e.g., ClamAV) before persisting
  - Content‑type validation and size limits
  - Signed URLs for retrieval

## Server‑side recommendations (optional)
- Run virus scans on upload
- Normalize images if needed (format/quality)
- Enforce storage bucket access via signed URLs and RLS

This approach keeps the UI fast and simple while meeting your requirement: no AI, no client‑side validation.
