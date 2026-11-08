# Blog photos

**Main photo:** name the file after the post slug (from `src/locales/nl/posts.json`):

    frozen-shoulder-fysiotherapie-enschede.webp

It is picked up automatically (.webp, .jpg, .jpeg, .png or .avif) and shown at the top
of the post, on the blog overview card, and as the social-sharing (og:image) photo.
Recommended: landscape 16:9, ~1600×900, WebP. Posts without a photo render as before.

Optional fields in `posts.json`:

- Post: `"imageAlt": "..."` (alt text, defaults to the title), `"image": "other-file.webp"` (use a different filename)
- Section: `"image": "file.webp"`, `"imageAlt": "..."`, `"imageCaption": "..."` — shown under that section's heading
