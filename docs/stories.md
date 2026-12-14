# ESMAIRO homepage stories

The story manager is part of the ESMAIRO WordPress theme; the Next.js home page reads its public, active story feed through `/api/stories`.

## Connect the Next.js site to WordPress

Set the server-side environment variable `ESMAIRO_WORDPRESS_URL` to the WordPress site origin (scheme and host only), for example:

```env
ESMAIRO_WORDPRESS_URL=https://wordpress.example.com
```

Install/activate the current ESMAIRO theme on that WordPress site. The feed is available at `/wp-json/esmairo/v1/stories`; it contains only currently active stories and is read-only/public. The Next.js API proxies the feed server-side, so the browser does not need WordPress CORS access or WordPress credentials.

## Manage stories

In WordPress Admin, open the custom **ESMAIRO → داشبورد اختصاصی** control room, then choose **مدیریت استوری‌ها**. The first WordPress request seeds a one-time welcome story, “خوش آمدید به فروشگاه ما”, valid for 24 hours. It will not be re-created after deletion or expiry. Publish text-only, image (JPG/PNG/WebP/GIF), or video (MP4/WebM) stories; media uploads are limited to 25 MB. Delete a story immediately from the same panel.

The home page hides the story strip when the feed is empty. Expired stories are filtered from the public endpoint immediately, removed from storage on the next feed request, and purged by the hourly WordPress cron event (which runs on site activity unless the host supplies a real system cron). Story attachments uploaded for the story are deleted along with the story.
