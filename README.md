# Bird Operations Center

A ServiceNow demo app that runs a backyard bird feeder like an operations team would.

![The operations screen during a squirrel incident](docs/screenshot.png)

- **Every visit is a record**, with the species, the AI's confidence, the time and the still photo.
- **Birds the AI can't name go to a review queue.** A person settles it on the operations screen or the review form. The answer stays in ServiceNow.
- **A squirrel opens a priority 1 security incident**, with SLAs of 2 minutes to respond and 15 minutes to evict. More squirrels while it is open count as further breaches.
- **Replay buttons** send in a songbird, a mystery bird or a squirrel when the real feeder is quiet. Replays use recent real photos when there are any.
- **Sample visits** make a fresh install ready to demo.

> **Not yet run on an instance.** The app compiles with the ServiceNow SDK, and its server code is tested against a small in-memory stand-in for the Glide API. Access rules, SLAs, forms and the install itself still need a first run on a real instance.

## Install

You need Node 20 or later and an admin login for the instance.

```bash
npm install
npx now-sdk auth --add https://YOUR-INSTANCE.service-now.com --type basic --alias demo
npm run build
npm run deploy -- --auth demo
```

Then open **Bird Operations Center > Operations Center** in the navigator (or `/x_bird_ops_center.do`) and choose **Load sample visits**. If the menu isn't there yet, refresh the browser.

The same code installs on as many instances as you like. Run `auth --add` with another alias for each one. Admins can use everything. Anyone else needs the `x_bird_ops.operator` role.

## Connect a bird server

Open **Operations Center** as an admin, paste the feeder key and choose **Connect**. ServiceNow then reads the bird server once a minute, over HTTPS. Nothing has to be let into the instance, and the bird server never learns its address.

The feeder key is the bird server's address and API key in one string: the base64 of `{"url": "https://...", "key": "..."}`. ServiceNow stores the key encrypted.

### What the bird server has to answer

Both calls carry `Authorization: Bearer <key>`.

| Call | Answer |
| --- | --- |
| `GET /api/v1/servicenow/feed?known=<version>` | `{"version", "unchanged": true}` when `known` is still current. Otherwise `{"version", "unchanged": false, "species": [...], "days": [{"day": "2026-12-22", "visits": [...]}]}`, with every visit of each day. |
| `GET /api/v1/servicenow/photos/<photo_clip>.jpg` | The JPEG, or 404 if it is gone for good |

A species has `id`, `common_name` and `scientific_name`. A visit has `id`, `started_at` (ISO 8601), `duration_s`, `clip_count`, `label_state` (`ai`, `unknown` or `corrected`), `species`, `confidence`, `sex`, `alternatives` (`[{"species", "confidence"}]`) and `photo_clip`. An earlier visit missing from its day is marked as no longer at the feeder.

## Develop

```bash
npm test           # server logic against the stand-in
npm run simulate   # the operations screen at http://127.0.0.1:8790, no instance needed
```

| Folder | What is in it |
| --- | --- |
| `src/fluent` | Tables, roles, business rules, SLAs, REST routes, menus and forms |
| `src/server` | The logic they call |
| `src/client` | The operations screen |
| `dev` | The stand-in instance. If you change a business rule or a route in `src/fluent`, mirror it in `dev/simulate.mjs`. |

Commit `src/fluent/generated/keys.ts` whenever a build changes it. It keeps record IDs the same on every instance.

**Settings:** `x_bird_ops.alert_window_hours` (24) limits reviews and incidents to recent visits. To raise the alarm for another species, tick **Raises a security incident** on its record.
