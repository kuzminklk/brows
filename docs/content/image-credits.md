# Image credits

All photographs on the «Ох Брови» website are the studio's own material, published on its
public Instagram profile and DIKIDI booking profile, and are used with the studio's permission.
Salon photography belongs to «Ох Брови» and may not be reused elsewhere. The site serves local,
optimised copies; it never hotlinks the Instagram CDN or embeds third-party scripts.

## Verification

Verified 2026-12-10 by the content owner against the gitignored raw capture
`.cache/raw-assets/posts.json` (perceptual-hash match of every processed file to its source
post, permalink and like count) and against the seeds in `src/content/gallery.ts`. Every one
of the 39 published image files is listed below; `tests/content.test.ts` keeps the gallery,
Instagram strip and specialist rows in sync with the seeds. 31 files come from 23 distinct
Instagram posts — eight posts are reused across the hero, studio, gallery or Instagram strip —
and 8 files come from the DIKIDI profile.

## Instagram photography (@oh_bro.vi, captured 2026-12-10)

| Site asset                                   | Instagram post                           | Likes |
| -------------------------------------------- | ---------------------------------------- | ----- |
| `public/images/hero/hero-lash.jpg`           | https://www.instagram.com/p/DghcMXdIi-S/ | 3     |
| `public/images/hero/hero-brow.jpg`           | https://www.instagram.com/p/DfJ1U6xtNlt/ | 8     |
| `public/images/hero/hero-nails.jpg`          | https://www.instagram.com/p/DWIt8_bjR9s/ | 3     |
| `public/images/hero/hero-portrait.jpg`       | https://www.instagram.com/p/De31GK1us9c/ | 35    |
| `public/images/hero/hero-portrait-2.jpg`     | https://www.instagram.com/p/DYhLbYijWrA/ | 24    |
| `public/images/studio/studio-pink-table.jpg` | https://www.instagram.com/p/DcEEL28tSxY/ | 116   |
| `public/images/studio/studio-lounge.jpg`     | https://www.instagram.com/p/DYw0sx0tqUA/ | 3     |
| `public/images/studio/studio-mirror.jpg`     | https://www.instagram.com/p/DXRccQVDM6y/ | 36    |
| `public/images/studio/studio-dark.jpg`       | https://www.instagram.com/p/DgM2ocnN4aa/ | 3     |
| `public/images/studio/pink-heart-hands.jpg`  | https://www.instagram.com/p/DgplZMkowGm/ | 3     |
| `public/images/studio/studio-window.jpg`     | https://www.instagram.com/p/DXbblKnDRwu/ | 3     |
| `public/images/gallery/brows-01.jpg`         | https://www.instagram.com/p/DYNFrYwsYGN/ | 48    |
| `public/images/gallery/lashes-01.jpg`        | https://www.instagram.com/p/DZZ0VorNSwW/ | 11    |
| `public/images/gallery/nails-01.jpg`         | https://www.instagram.com/p/Dfznv2hNe48/ | 3     |
| `public/images/gallery/lashes-02.jpg`        | https://www.instagram.com/p/DW6NmD2DVff/ | 3     |
| `public/images/gallery/portrait-01.jpg`      | https://www.instagram.com/p/Dbfi9ejNh2g/ | 25    |
| `public/images/gallery/brows-02.jpg`         | https://www.instagram.com/p/De1FJ2RtptD/ | 3     |
| `public/images/gallery/hair-01.jpg`          | https://www.instagram.com/p/DZ9vYDptoup/ | 27    |
| `public/images/gallery/nails-02.jpg`         | https://www.instagram.com/p/DZH3zBwNewc/ | 29    |
| `public/images/gallery/lashes-03.jpg`        | https://www.instagram.com/p/DgIETAIjdY4/ | 18    |
| `public/images/gallery/portrait-02.jpg`      | https://www.instagram.com/p/DXgm_G7Djiv/ | 21    |
| `public/images/gallery/portrait-03.jpg`      | https://www.instagram.com/p/DWL5GfcjVbi/ | 3     |
| `public/images/gallery/studio-work.jpg`      | https://www.instagram.com/p/DYWez-ntYgD/ | 67    |
| `public/images/instagram/ig-01.jpg`          | https://www.instagram.com/p/DghcMXdIi-S/ | 3     |
| `public/images/instagram/ig-02.jpg`          | https://www.instagram.com/p/De31GK1us9c/ | 35    |
| `public/images/instagram/ig-03.jpg`          | https://www.instagram.com/p/DWIt8_bjR9s/ | 3     |
| `public/images/instagram/ig-04.jpg`          | https://www.instagram.com/p/DYhLbYijWrA/ | 24    |
| `public/images/instagram/ig-05.jpg`          | https://www.instagram.com/p/DcEEL28tSxY/ | 116   |
| `public/images/instagram/ig-06.jpg`          | https://www.instagram.com/p/DZZ0VorNSwW/ | 11    |
| `public/images/instagram/ig-07.jpg`          | https://www.instagram.com/p/DYNFrYwsYGN/ | 48    |
| `public/images/instagram/ig-08.jpg`          | https://www.instagram.com/p/DZ9vYDptoup/ | 27    |

## DIKIDI profile photography

| Site asset                                | Source                                          |
| ----------------------------------------- | ----------------------------------------------- |
| `public/images/masters/lyudmila.jpg`      | DIKIDI specialist avatar (Людмила)              |
| `public/images/masters/margarita.jpg`     | DIKIDI specialist avatar (Маргарита)            |
| `public/images/masters/oksana.jpg`        | DIKIDI specialist avatar (Оксана)               |
| `public/images/masters/olga.jpg`          | DIKIDI specialist avatar (Ольга)                |
| `public/images/studio/studio-neon.jpg`    | DIKIDI interior photo 1                         |
| `public/images/studio/studio-shelf.jpg`   | DIKIDI interior photo 2                         |
| `public/images/studio/studio-hangers.jpg` | DIKIDI interior photo 3                         |
| `public/images/brand/studio-logo.jpg`     | DIKIDI profile avatar (pixel-heart studio logo) |

## Notes

- Reel covers are treated as stills; no video is embedded.
- Ксюша has no public DIKIDI avatar; her card uses a typographic initial tile.
- Guest photos/reviews are public, but written consent from the studio for republishing on the
  website should be confirmed before launch (see [sources.md](sources.md#needs-client-confirmation-before-launch)).
- The raw capture that this table was verified against is gitignored; this table plus the seeds
  in `src/content/gallery.ts` are the durable record of the mapping.
- Photo credit mapping is maintained by the content owner; `pnpm check:content` verifies the
  gallery, Instagram-strip and specialist rows against those seeds after changes.
