# Monthly 2025-05: Contested Territory
<img alt="Contested Territory icon" src="/static/icon.svg" height="256" width="256" align="right">

> In a desperate conflict with a ruthless enemy…

Made for Arcaea Community Tournaments[^act].<br>
The live version can be found @ https://act.glasseater.moe/contested-territory/.

> [!NOTE]
> Arcaea Community Tournaments, this project, and myself, are neither affiliated or endorsed by lowiro. Arcaea belongs to lowiro and can be found @ https://arcaea.lowiro.com.

> [!WARNING]
> The code for this project was not designed to be maintainable. It was thrown together with a self-imposed deadline. Additionally, the Google Sheets API is extremely slow, and I would not recommend it.
> If, for *some* reason you want to run something like this for yourself, I can be reached at `@12beesinatrenchcoat` on Discord.

# Setup
This project is hosted on Netlify. It was built using SvelteKit and the Google Sheets API[^1]. (Ew.)<br>
It also uses `pnpm` for packages.

## The Sheet

The sheet for this project can be found on [here (Google Sheets)](https://docs.google.com/spreadsheets/d/1_4qxrtKmQRhvlFSP0CI4wg8uCvzdEGJ-EHRa_36jql4/edit?usp=sharing).
Any tab starting with an underscore is automated and usually should not be changed. Any tab starting with a capital letter involves manual input.
- `Tiles` stores the names of the tiles.
- `_data` stores some data of each tile on the grid.
- `_data2` is just a count of how many tiles each team has.
- `Teams` contains the list of players and what teams they're on. (Manually input.)
- `Plays` is a list of each play on each tile by each player during the event.
  - There is no automatic checking on whether a tile could be played, this was manual…
- `Credits` was just a helper sheet for credit count for each team.
- `_scoremap_delta` is `_scoremap_light` minus `_scoremap_conflict`. This just shows which team has an advantage on which tile, in the same arrangement as `Tiles`.
- `_scores_light` and `_scores_conflict` are what they say on the tin.
	- `_charts` was a helper sheet to provide chart names for the columns of the `_scores_\*` sheets.

## The Rest of the Project

The Google Sheets API authenticates with service account JSON.

The `.env` structure is:
```env
SHEET_ID=[spreadsheet id here]
CREDS=[full acccount json here... yes it's messy]
```

Then after that, you can `pnpm ci`, `pnpm dev`.

Swap the adapter in [/svelte.config.js](/svelte.config.js) if you want to make it dynamic (as the event is long over, all endpoints are static).



# License
[Arcaea](https://arcaea.lowiro.com) belongs to [lowiro](https://lowiro.com). Arcaea and all images on the site belong to them (and are also not in this repository).<br>
All code is written by me (12beesinatrenchcoat) and is under the [WTFPL](/LICENSE.txt). All of this is provided as-is with *no* warranty, yadda yadda, please don't sue me, thanks.

[^act]: We do challenges and tournaments for Arcaea. Check a look, maybe? https://discord.gg/AWpMV67ud6
[^1]: Yes, the backend is all Google Sheets. I didn't want to learn SQL. The sanity I lost from trying to figure out authentication made me regret that.
