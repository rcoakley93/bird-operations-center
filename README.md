# Bird Operations Center

A ServiceNow demo app that runs a backyard bird feeder like an operations team would.

![The operations screen during a squirrel incident](docs/screenshot.png)

- **Every visit is a record**, with the species, the AI's confidence, the time and the still photo.
- **Birds the AI can't name go to a review queue.** The answer goes back to the bird server, so the feeder's own app is corrected too.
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

The bird server makes all the connections, so nothing at home has to be reachable from ServiceNow. It signs in with an API key that can only use this app's feed.

1. **Make a user for it.** In **Users**, create `bird.feeder`, tick **Web service access only**, and give it the role `x_bird_ops.feed` and nothing else.
2. **Check the plugin** *API Key and HMAC Authentication* (`com.glide.tokenbased_auth`) is active.
3. **Inbound Authentication Profiles > New > Create API Key authentication profiles.** Name it `Bird feeder key` and set the auth parameter to the `x-sn-apikey` **header**.
4. **REST API Key > New.** Name it `Bird feeder` and choose the user `bird.feeder`. Save, then unlock the **Token** field to copy the key.
5. **REST API Access Policies > New.** Choose the REST API **Bird Operations Feed** and add the profile from step 3. Leave **Bird Operations Screen** without a policy, because browsers sign in to that one normally.

Steps 3 to 5 are under **System Web Services > API Access Policies**. ServiceNow's own guide is [Configure API key](https://www.servicenow.com/docs/r/platform-security/authentication/configure-api-key.html).

To check the key:

```bash
read -rs KEY   # paste the key and press Enter; it is not shown or saved
curl -H "x-sn-apikey: $KEY" https://YOUR-INSTANCE.service-now.com/api/x_bird_ops/feed/corrections
```

The answer should be `{"result":{"corrections":[]}}`.

### Feed API

All under `/api/x_bird_ops/feed`.

| Call | Body or answer |
| --- | --- |
| `POST /species` | `{"species": [{"id", "common_name", "scientific_name"}]}` |
| `POST /visits` | `{"day": "2026-12-22", "visits": [...]}`: every visit of that day. Answers `photos_needed`, a list of visit ids. |
| `POST /photo` | `{"visit_id", "clip_id", "image_base64"}`, a JPEG |
| `GET /corrections` | `{"corrections": [{"visit_id", "species_id"} or {"visit_id", "not_a_bird": true}]}` |
| `POST /corrections` | `{"results": [{"visit_id", "ok", "message"}]}` |

A visit has `id`, `started_at` (ISO 8601), `duration_s`, `clip_count`, `label_state` (`ai`, `unknown` or `corrected`), `species`, `confidence`, `sex`, `alternatives` (`[{"species", "confidence"}]`) and `photo_clip`. An earlier visit missing from a day that is sent again is marked as merged.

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
