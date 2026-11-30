# The Epistemic Balladeer

**Natural Classicism • Multi-Axis Satirical Verse & Single-Pass Song Engine**

**The Epistemic Balladeer** is a serverless poetic and lyrical generation engine powered by the Google Gemini API (defaulting to `gemini-4-hydrogen`, alongside `gemini-3.5-flash-lite`, `gemini-3.8-flash`, and `gemini-4-argon` via a declarative `MODEL_REGISTRY`). Expanding upon the prosody-telemetry and local-archival architecture of its sister limerick project, **[Fifth Line: Gemini Edition](https://github.com/owenkibel/fifth-line-gemini)**, this application transforms quips, self-referential paradoxes, and topical premises into metrically rigorous English ballads, limericks, and chorus-ready song lyrics in a single API pass. The app was originally developed in conversation with Gemini 4 Argon with Thinking High and later expanded to a multi-axis Schema v2 architecture.

---

## Rationale: Satirical Craft & Metrical Form

Many of the sharpest comic and philosophical observations rely on **epistemic recursion**—turning a normative, cognitive, or institutional concept back upon itself (*measuring how much certainty one is certain to possess*, *auditing the authority that authorizes one's authority*, or *doubting the degree of doubt one is permitted to hold*)—or on colliding grand pretension against stubborn physical and institutional reality.

When stated in prose, satirical irony can feel bloodless or abstract. **The Epistemic Balladeer** is grounded in the poetic philosophy of Frederick Turner's *Natural Classicism*:

- [An Ecopoetics of Beauty and Meaning](https://icus.org/wp-content/uploads/2017/05/Turner-Frederick-An-Ecopoetics-of-Beauty-and-Meaning.pdf)
- [The Birth of Natural Classicism](https://wilsonquarterly.com/quarterly/biology-destiny/birth-natural-classicism)

The app treats strict metrical form not as an artificial cage, but as an acoustic carrier wave. By routing a seed premise across independent comedic, regional, narrative, and formal axes—rather than locking every poem into one recurring stock plot—the punchline lands with rhythmic inevitability while preserving variety across large batches.

---

## The Six Comedic & Formal Axes (Schema v2)

Early versions of the engine relied heavily on a single comedic template (a first-person boaster corrected by a common-sense spouse using a forced recursive pivot or coined neologism). Schema v2 decouples invention, voice, setting, foil, form, and music into **six orthogonal axes**—each selectable manually or left on `AUTO` for weighted, non-formulaic variety.

### 1. Invention Branches (7 Satirical Engines)
In `AUTO` mode, the model inspects the seed premise and routes to the single strongest comedic engine rather than forcing recursion or neologisms on every prompt:

| Key | Branch | Mechanic |
|---|---|---|
| `RECURSIVE_PIVOT` | Recursive Paradox | Turns a cognitive, moral, or institutional standard back on itself using an echo or anadiplosis pivot. |
| `LEXICAL_MINT` | Lexical Mint | Coins 2–3 crisp univerbations (*"wherewithal"* / *"vitvot"* type) or haplological portmanteaux sharing a real phonetic hinge. (In all other branches, coinages are optional and organic only.) |
| `SCALE_INVERSION` | Scale Inversion | Applies solemn scholastic or cosmological gravity to a trivial mishap, or compresses a grandiose boast down to pub-slate arithmetic and busted hardware. |
| `FALSE_TAXONOMY` | False Taxonomy & Pedantic Catalog | Builds a hyper-precise guild, Linnaean, or bureaucratic classification until the final edge case exposes the whole system as nonsense. |
| `DEADPAN_COMPLIANCE` | Reductio / Deadpan Compliance | Accepts a dubious rule or claim with total earnestness and follows its logic three steps past the cliff edge without preaching. |
| `SELF_IMPEACHING_LEDGER` | Self-Impeaching Evidence | Cites concrete receipts, witnesses, measurements, or alibis intended to vindicate the subject that inadvertently prove the opposite. |
| `ANACHRONISTIC_TRANSPOSITION` | Anachronistic Transposition | Translates a modern mechanism into 17th-century natural philosophy, maritime law, or rural bushcraft—or renders ancient folly in modern compliance jargon. |

*(Legacy vault/UI values—`STATUS_IRONY`, `SCHOLARLY_PARADOX`, `DOMESTIC_EMPIRE`, and `RIBALD_STATUS_IRONY`—remain mapped to current branches for backward compatibility.)*

### 2. Satirical Milieus (6 Idioms × Parlor / After Hours)
Each milieu pairs a dry **Parlor Satire** directive (default) with an uncensored, earthy **After Hours** directive (opt-in toggle backed by explicit `BLOCK_NONE` safety settings) and a default musical genre:

| Key | Milieu | Parlor / After Hours Reference Points | Default Genre |
|---|---|---|---|
| `RESTORATION_BROADSIDE` | Restoration Broadside & Coffeehouse | Dryden, Butler, Marvell / Rochester, Ned Ward, Hudibrastic bawdry | `EARLY_ENGLISH_CONSORT` |
| `AUSTRALIAN_BUSH` | Earthy Australian Bush & Larrikin | Banjo Paterson, Henry Lawson / salty outback veranda & drover humor | `AUSTRALIAN_BUSH_BALLAD` |
| `SCOTTISH_FLYTING` | Scottish Flyting & Tavern Verse | Robert Burns, Allan Ramsay, Oswald airs / Dunbar & Merry Muses flyting | `SCOTTISH_SCOTS_TUNE` |
| `MARITIME_FORECASTLE` | Forecastle Shanty & Maritime | Salt-caked admiralty skepticism / raucous port-town & lower-deck irreverence | `MARITIME_SHANTY` |
| `FRONTIER_TALL_TALE` | Frontier Medicine-Show & Almanac | Mark Twain, Ambrose Bierce / saloon and riverboat tall tales | `AMERICANA_STRING_BAND` |
| `CONTEMPORARY_DRY` | Modern Deadpan & Bureaucratic | Whitepapers & compliance cant / unfiltered modern barstool satire | `ELECTRO_SWING` |

### 3. Grammatical Point of View (5 POVs — Ending the First-Person Rut)
When set to `AUTO`, the resolver rolls across five weighted narrative vantage points (applying a gentle bias only when the seed opens with explicit `he`/`she`/`they` or `I`/`my` pronouns, so generic `"A ..."` or `"The ..."` noun phrases vary freely):

- **`THIRD_PERSON_CHRONICLER`** *(weight 35)* — Deadpan town chronicler observing a named character strictly in third person.
- **`FIRST_PERSON`** *(weight 25)* — Unreliable boaster, harried clerk, drover, or reluctant officeholder.
- **`TWO_VOICE_DIALOGUE`** *(weight 15)* — Crisp two-voice exchange or flyting without robotic script labels inside lyrics.
- **`CHORAL_WE`** *(weight 15)* — Collective `"we"` / `"our"` vantage of a parish, crew, shearing shed, or pub gallery.
- **`SECOND_PERSON_MANUAL`** *(weight 10)* — Dry mock-almanac or satirical how-to manual in `"you"` / imperative counsel.

### 4. Reality-Check Foils (6 Foils — Ending the Default Spouse Trope)
In `AUTO` mode, **94% of runs select a non-spouse foil** and inject an explicit anti-cliché guard forbidding a lecturing domestic partner:

- **`PHYSICAL_REALITY`** *(weight 26)* — Gravity, rust, rotten oak, rising creek water, blown gaskets, or cold arithmetic.
- **`INSTITUTIONAL_FRICTION`** *(weight 20)* — A bored shire clerk, customs officer, bailiff, or magistrate stamping a form without looking up.
- **`TRADE_PEER_RIVAL`** *(weight 20)* — A laconic apprentice, rival tinker, ship's bosun, or publican holding the chalk slate.
- **`NO_FOIL_ESCALATION`** *(weight 16)* — No sensible foil at all; the premise escalates unchecked until it collapses under its own weight.
- **`ANIMAL_ENVIRONMENT`** *(weight 12)* — Indifferent livestock, laughing crows, stubborn camels, or a sudden dust-squall.
- **`SPOUSE_DOMESTIC`** *(weight 6)* — The classic sharp-tongued domestic partner, reserved for occasional use or explicit selection.

### 5. Poetic Forms (6 Metrical Architectures)
Poetic forms govern meter, stanza shape, and rhyme discipline independently of plot clichés:

- **`BALLAD_SHORT`** (`4/4`) — 6 common-measure quatrains (24 lines, alternating 8/6 iambic tetrameter and trimeter, `ABCB` or `ABAB`).
- **`LUTE_AYRE_BURDEN`** (`4/4`) — 3 six-line stanzas (18 lines): four compact 7–8 syllable verse lines followed by a 2-line recurring sung **burden**, tuned specifically for continuous YuE2 vocal synthesis.
- **`FOURTEENER_12`** (`4/4`) — 12 lines in two 6-line stanzas of rhyming couplets (`AABBCC DDEEFF`) in 14-syllable iambic heptameter divided by an 8/6 caesura.
- **`BUSH_GALLOP`** (`6/8`) — 4 rolling anapestic/amphibrachic 4/3 quatrains (16 lines) in Banjo Paterson and Scots air cadence.
- **`LIMERICK_SINGLE`** (`6/8`) — Classic 5-line `AABBA` anapestic limerick.
- **`LIMERICK_SEQUENCE`** (`6/8`) — 3-stanza `AABBA` satirical limerick cycle (15 lines).

### 6. Musical Genre Profiles (8 YuE2 & Early-Music Tuned Presets)
Each genre exports explicit `earlyMusicReady`, `meter`, `tempoBpm`, and `refStyle` hints for downstream audio pipelines:

| Key | Genre | Early Music | Meter / BPM | Preferred Ref Style |
|---|---|:---:|---|---|
| `EARLY_ENGLISH_CONSORT` | Early English Consort | Yes | `4/4` • 98 bpm | `consort-choir` |
| `BAROQUE_HARPSICHORD_LUTE` | Baroque Lute & Harpsichord Ballad | Yes | `4/4` • 104 bpm | `aria` |
| `SCOTTISH_SCOTS_TUNE` | Scottish Tavern & Oswald Air | Yes | `6/8` • 108 bpm | `consort-choir` |
| `CELTIC_TAVERN_FOLK` | Celtic Tavern Folk | Yes | `6/8` • 116 bpm | `consort` |
| `AUSTRALIAN_BUSH_BALLAD` | Australian Bush Band | No | `6/8` • 112 bpm | `consort` |
| `MARITIME_SHANTY` | Forecastle Shanty | Yes | `4/4` • 106 bpm | `consort-choir` |
| `AMERICANA_STRING_BAND` | Americana String Band | No | `4/4` • 110 bpm | `aria` |
| `ELECTRO_SWING` | Electro-Swing Cabaret | No | `4/4` • 122 bpm | `none` |

---

## Single-Pass Song Generator Staging

Rather than making a slow second API round-trip for media prompts, **The Epistemic Balladeer** optionally generates a complete `songStaging` package inside the **first and only API call** for **YuE2**, **ACE-Step 1.5**, and **Flow Music**:

1. **Early-Music Safe Style Tags:** Automatically strips standalone `"Classical"` on early-music genres (which triggers 20th-century chromatic drift in YuE2) and anchors prompts in `"Celtic Folk, Folk"` paired with concrete acoustic instruments and one of four classical vocal registers (`Bass-Baritone`, `Mezzo-Soprano`, `Lyric Tenor`, `Dramatic Soprano`).
2. **Normalized Chorus-Equipped Lyrics:** Formats stanzas into `[Intro]`, `[Verse 1]`, `[Chorus]`, `[Verse 2]`, `[Chorus]`, `[Bridge]`, and `[Outro]` blocks with compact 6–10 syllable phrases. Post-processing (`normalizeStructuredLyrics()`) automatically splits accidentally fused two-line clauses while rejoining short lowercase comma shards so vocal models sing clean breath phrases.
3. **Single-Pass Cover Art Prompt:** A one-sentence visual keyframe prompt matching the milieu, character, and instrumentation with no embedded text.

---

## Local Archive, Schema v2 Export & Sourceverse Integration

- **Local `localStorage` Vault:** Persists generated ballads directly in the browser with full metadata and song staging drawers.
- **Schema v2 YAML Front-Matter `.md` Export:** Exports each ballad as a self-contained Markdown post with `schema_version: 2`, `model`, `form`, `epistemic_strategy`, `milieu`, `pov`, `foil`, `music_genre`, `early_music_ready`, `meter`, `tempo_bpm`, `ref_style`, `after_hours`, `song_staging`, and `seed_line`.
- **Batch `.zip` Export (`JSZip`):** Bundles the archive alongside `archive-index-YYYY-MM-DD.md` and `manifest.json`, ready to drop straight into **[Sourceverse](https://github.com/owenkibel/sourceverse)**'s `ballad_pipeline.js` for automatic Krea artwork, Kokoro TTS recitation, and reference-matched 2-pass YuE2 or ACE-Step audio rendering.

---

## Project Structure

```text
epistemic-balladeer/
├── api/
│   └── generate.js          # Vercel Node.js Serverless Route Controller (@google/genai, Schema v2)
├── functions/
│   └── api/
│       └── generate.js      # Optional Cloudflare Pages Function equivalent
├── public/
│   ├── index.html           # Broadside UI, multi-axis selectors, and song staging drawers
│   ├── style.css            # Dark slate literary theme
│   └── app.js               # Fetch logic, localStorage vault, Schema v2 Markdown & JSZip exporter
├── local-dev.mjs            # Zero-dependency local HTTP + /api/generate dev server (no Vercel CLI auth)
├── package.json
├── vercel.json              # Vercel function maxDuration (60s) configuration
└── LICENSE                  # MIT License
```

---

## Local Setup & Development

### 1. Prerequisites
- **Node.js v20.12+ (or v22+/v26+)** for native `--env-file-if-exists` support
- A Google Gemini API key from Google AI Studio

### 2. Install Dependencies
```bash
git clone [https://github.com/owenkibel/epistemic-balladeer.git](https://github.com/owenkibel/epistemic-balladeer.git)
cd epistemic-balladeer
npm install
```

### 3. Configure Your Environment Variable
The backend route checks for `GEMINI_API_KEY1` first and falls back to `GEMINI_API_KEY`. Export it in your shell (e.g., `~/.config/fish/config.fish` or `~/.bashrc`) or place it in `.env.local` in the project root:

```bash
echo "GEMINI_API_KEY1=your_gemini_api_key_here" > .env.local
```

### 4. Run Locally with `local-dev.mjs` (Recommended — Bypasses Vercel CLI Auth Issues)

#### Why `local-dev.mjs` Exists
Running `npx vercel dev` requires an active Vercel CLI login linked to your cloud account. When your CLI session expires or runs on a fresh Linux environment, `vercel dev` triggers a browser **Authorize Device** flow followed by a **Verify Your Identity** 6-digit TOTP authenticator prompt. Because the Vercel mobile app does **not** generate 6-digit TOTP codes (requiring a separate third-party authenticator app or saved recovery code), local testing can be completely blocked—even though production deploys already happen automatically on `git push` and the app itself has no build step.

`local-dev.mjs` resolves this cleanly with ~40 lines of standard Node.js (`node:http`, `node:fs/promises`, `node:path`) and zero extra dependencies:
- **No Vercel CLI authentication, 2FA, or cloud project linking required** for local development.
- **Serves `public/` directly** on `http://localhost:3000` with static MIME handling and path-traversal guards.
- **Invokes `./api/generate.js` directly** on `POST /api/generate`, providing the exact `req.body`, `res.status()`, and `res.json()` interface expected by Vercel's Node serverless runtime.
- **Reads `.env.local` natively** via Node's `--env-file-if-exists=.env.local` flag without `dotenv` or `vercel env pull`.
- **Leaves Vercel production untouched:** `api/generate.js` and `vercel.json` continue to deploy unchanged whenever you `git push`.

#### Create `local-dev.mjs` (if not already present)
```js
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import handler from "./api/generate.js";

const PUBLIC_DIR = path.resolve("public");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost:3000");

  if (pathname === "/api/generate") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (data) => {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify(data));
    };
    return handler(req, res);
  }

  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(PUBLIC_DIR, relPath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403).end("Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(filePath);
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404).end("Not Found");
  }
});

server.listen(3000, () => console.log("Local Balladeer running at http://localhost:3000"));
```

#### Start the Local Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

#### Optional: Running with Vercel CLI Instead
If you specifically want to emulate Vercel's full routing layer and have a Personal Access Token from **Vercel Account Settings → Tokens** (or an authenticated CLI session), you can still run:
```bash
npx vercel dev --token YOUR_VERCEL_TOKEN
```

---

## License

Released under the MIT License.