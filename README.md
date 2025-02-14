# Monthly 2025-05: Contested Territory
<img alt="Contested Territory icon" src="/static/icon.svg" height="128" align="right">

> In a desperate conflict with a ruthless enemy…

Made for Arcaea Community Tournaments[^act].<br>
The live version can be found @ https://act.glasseater.moe/contested-territory/.

> [!NOTE]
> Arcaea Community Tournaments, this project, and myself, are neither affiliated or endorsed by lowiro. Arcaea belongs to lowiro and can be found @ https://arcaea.lowiro.com.

> [!WARNING]
> This README is still a work-in-progress! Expect missing (and perhaps nonsensical) information.

# Setup
Netlify, SvelteKit, and the Google Sheets API[^1]. (Ew.)

```js
/* TODO: Provide a template spreadsheet. */
```

The Google Sheets API authenticates with service account JSON. 

The `.env` structure is:
```env
SHEET_ID=[spreadsheet id here]
CREDS=[full acccount json here... yes it's messy]
```


Site hosted on Netlify, assets hosted on Cloudflare R2.

# License
Currently unlicensed, check back later.

[^act]: We do Arcaea challenges and Arcaea tournaments. Check a look, maybe? https://discord.gg/AWpMV67ud6
[^1]: Yes, the backend is all Google Sheets. I didn't want to learn SQL. The sanity I lost from trying to figure out authentication made me regret that.
