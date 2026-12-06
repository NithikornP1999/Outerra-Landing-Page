# Edit trips and dates with Google Sheets

The website reads trips and departure dates from a Google Sheet. Change the sheet, and the website updates within a few minutes. No code is needed.

## One-time setup (about 5 minutes)

The sheet already exists in your Google Drive: [Outerra Website Trips](https://docs.google.com/spreadsheets/d/1O-A_L_eN0ksWdhqNPK5OyXRSSr26fIMZaD4800Y6stQ/edit). It has a **Trips** tab, a **Departures** tab and a **How to edit** tab. To link it to the website:

1. Open the sheet.
2. Choose **File → Share → Publish to web**.
   - Pick the **Trips** tab and **Comma-separated values (.csv)**, then click **Publish**. Copy the link.
   - Do the same for the **Departures** tab and copy that link.
3. Open `js/data.js` and paste the two links:

   ```js
   googleSheet: {
     tripsCsv: "https://docs.google.com/spreadsheets/d/e/…/pub?gid=0&single=true&output=csv",
     departuresCsv: "https://docs.google.com/spreadsheets/d/e/…/pub?gid=123456&single=true&output=csv"
   },
   ```

4. Upload `js/data.js` to your web host again. You only need to do this once.

> "Publish to web" makes these two tabs readable by anyone with the link. That's fine for trip info, but don't put private data (customer names, costs) in this sheet.

## Day-to-day editing

### Trips tab: one row per trip

| Column | What to put | Example |
|---|---|---|
| id | A short code with no spaces. **Don't change it after launch.** | `italy` |
| show | `yes` to show the trip, `no` to hide it | `yes` |
| country_en / country_th | Country name | `Italy` / `อิตาลี` |
| region_en / region_th | Short area label shown on the photo | `Cinque Terre · Tuscany` |
| name_en / name_th | Full trip name | `Italy: Cinque Terre & Tuscany` |
| blurb_en / blurb_th | One-sentence description | |
| days / nights | Numbers | `10` / `8` |
| price_thb | "From" price per person, numbers only | `149000` |
| styles | Any of `hiking, history, photo, shopping, backpacker, comfort`, separated by commas | `hiking, photo` |
| image_url | Link to a photo, or a file in `assets/img/` | `assets/img/oman-800.jpg` |

### Departures tab: one row per departure date

| Column | What to put | Example |
|---|---|---|
| trip_id | The trip's `id` from the Trips tab | `italy` |
| start_date | Date as `YYYY-MM-DD` (`14/01/2027` and Thai years like `14/01/2570` also work) | `2027-04-22` |
| seats_left | Seats left. `0` shows **Sold out**, 1–4 shows **Only N left**, empty shows **Available** | `12` |
| price_thb | *Optional.* A different price for this date only | `155000` |
| note_en / note_th | *Optional.* A short note shown under the date | `Cherry blossom season` |

- To **add a date**, add a row.
- To **remove a date**, delete its row.
- To **change seats**, edit `seats_left`.

## Good to know

- Google takes up to about 5 minutes to update the published copy after you edit.
- If the sheet can't be reached, the website falls back to the last copy it loaded. On a first visit it uses the backup trips in `js/data.js`.
- Photos: put your own photos in `assets/img/` (about 900 px wide) and enter `assets/img/yourphoto.jpg` in `image_url`.
