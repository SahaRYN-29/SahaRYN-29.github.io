# Photos

These are placeholder images (`photo-1.svg` … `photo-4.svg`). To use your real photos:

1. Save/copy your photos into this `photos/` folder, e.g. `my-photo-1.jpg`.
   - Tip: resize large photos first (ideally ≤ 1600px wide, JPG/PNG/WebP) so the site stays fast.
   - Avoid uploading sensitive documents or screenshots with private info.
2. In `index.html`, find the gallery `<img>` tags and update:
   - `src="photos/photo-1.svg"` → `src="photos/my-photo-1.jpg"`
   - the button's `data-full="photos/photo-1.svg"` → your new file path
   - the `alt` text and `data-caption` to describe the photo
   - To add more photos, copy a whole `<figure class="gallery-item">…</figure>` block and change its paths.
3. Delete the placeholder `.svg` files you no longer use (optional).

Example:

```html
<button type="button" class="gallery-btn" data-full="photos/my-photo-1.jpg" data-caption="My first photo">
  <img src="photos/my-photo-1.jpg" alt="Description of my photo" loading="lazy" width="800" height="600">
</button>
```
