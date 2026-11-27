import {
  GoogleGenAI,
  HarmCategory,
  HarmBlockThreshold,
  Type
} from "@google/genai";

const BALLAD_SAFETY_SETTINGS = [
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_NONE
  },
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_NONE
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_NONE
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_NONE
  }
];

const DEFAULT_MODEL = "gemini-4-hydrogen";

// Declarative model registry (add future models such as Neon here as a single entry)
const MODEL_REGISTRY = {
  "gemini-4-hydrogen": {
    label: "Gemini 4 Hydrogen",
    config: { thinkingConfig: { thinkingLevel: "low" } }
  },
  "gemini-3.5-flash-lite": {
    label: "Gemini 3.5 Flash-Lite",
    config: { temperature: 0.85, thinkingConfig: { thinkingLevel: "minimal" } }
  },
  "gemini-3.8-flash": {
    label: "Gemini 3.8 Flash",
    config: { temperature: 0.85, thinkingConfig: { thinkingLevel: "low" } }
  },
  "gemini-4-argon": {
    label: "Gemini 4 Argon",
    config: { thinkingConfig: { thinkingLevel: "low" } }
  }
};

const VOCAL_REGISTERS = [
  "Bass-Baritone male vocals",
  "Mezzo-Soprano female vocals",
  "Lyric Tenor male vocals",
  "Dramatic Soprano female vocals"
];

// =========================================================================
// AXIS 1: INVENTION BRANCHES (Beyond Recursion & Lexical Mint)
// =========================================================================
const INVENTION_BRANCHES = {
  RECURSIVE_PIVOT: {
    label: "Recursive Paradox",
    directive: `Turn a cognitive, moral, or institutional standard back upon itself (second-order reflexivity: doubting doubt, auditing the auditor, boasting of humility). Use an echo or anadiplosis pivot where a lofty term flips its meaning between elevation and comic reality.`
  },
  LEXICAL_MINT: {
    label: "Lexical Mint (Univerbation & Portmanteau)",
    directive: `Center the poem's wit on linguistic condensation. Coin 2 to 3 crisp terms—either de-phrasal univerbations on the model of "wherewithal" / "vitvot" ("with what", material means) or haplological portmanteaux sharing a real phonetic hinge (e.g., "pandemic" + "Democrats" -> "pandemocrats")—and weave at least one naturally into the verse or refrain.`
  },
  SCALE_INVERSION: {
    label: "Scale Inversion (Mock-Heroic / Ledger Compression)",
    directive: `Apply solemn scholastic, legal, or cosmological gravity to a trivial mishap—OR compress a grandiose political, technical, or philosophical boast down to pub-slate arithmetic, copper coins, and busted hardware. Do NOT force a self-referential loop if scale contrast lands harder.`
  },
  FALSE_TAXONOMY: {
    label: "False Taxonomy & Pedantic Catalog",
    directive: `Build a hyper-precise Linnaean, guild, or bureaucratic classification of subtypes, grades, or exemptions—counting them off with mock authority—until the final category or edge case exposes the whole system as nonsense.`
  },
  DEADPAN_COMPLIANCE: {
    label: "Reductio / Deadpan Compliance",
    directive: `Accept a dubious rule, boast, or premise with total earnestness and follow its logic three steps past the cliff edge, letting straight-faced literalism wreck the premise without ever breaking character to preach.`
  },
  SELF_IMPEACHING_LEDGER: {
    label: "Self-Impeaching Evidence",
    directive: `Have the poem cite specific receipts, measurements, witnesses, inventories, or alibis intended to vindicate the protagonist—yet each concrete detail inadvertently proves the exact opposite by the closing lines.`
  },
  ANACHRONISTIC_TRANSPOSITION: {
    label: "Anachronistic Transposition",
    directive: `Translate a modern obsession or mechanism strictly into 17th-century natural philosophy, alchemy, maritime law, or rural bushcraft—or render an ancient folly in deadpan modern compliance jargon—so the friction between eras produces the comedy.`
  }
};

// Backward-compatible aliases for legacy UI/vault values
const LEGACY_MODE_MAP = {
  STATUS_IRONY: "SCALE_INVERSION",
  SCHOLARLY_PARADOX: "FALSE_TAXONOMY",
  DOMESTIC_EMPIRE: "DEADPAN_COMPLIANCE",
  RIBALD_STATUS_IRONY: "SCALE_INVERSION"
};

// =========================================================================
// AXIS 2: SATIRICAL MILIEUS (Extending Uncensored Humor Beyond Restoration)
// =========================================================================
const MILIEU_PRESETS = {
  RESTORATION_BROADSIDE: {
    label: "Restoration Broadside & Coffeehouse",
    defaultGenre: "EARLY_ENGLISH_CONSORT",
    parlorDirective: `17th-century London coffeehouse and broadside wit (Dryden, Samuel Butler, Marvell): crisp antithesis, powdered pretension, pamphlets, guild charters, and dry worldly skepticism.`,
    afterHoursDirective: `Unvarnished Restoration tavern broadside (Rochester, Ned Ward, Hudibrastic satire): collide lofty Latinate or aristocratic airs with earthy appetites, muddy alleys, dubious parentage, bodily comedy, and fearless mockery of pompous authority.`
  },
  AUSTRALIAN_BUSH: {
    label: "Earthy Australian Bush & Larrikin",
    defaultGenre: "AUSTRALIAN_BUSH_BALLAD",
    parlorDirective: `Classic Australian bush balladry (Banjo Paterson, Henry Lawson): dry laconic understatement, shearing sheds, corrugated iron verandas, stubborn creeks, "bush lawyers," city blow-ins, and blistering deflation of pomposity using concrete rural detail without cartoonish caricature.`,
    afterHoursDirective: `Uncensored earthy Australian pub-veranda and drover humor: salty, blunt, unsentimental larrikin wit—sweat, dust, warm beer, shady stock agents, anatomical bluntness, and ruthless skewering of big-noting politicians or blow-ins, grounded in sharp realism rather than silly stereotypes.`
  },
  SCOTTISH_FLYTING: {
    label: "Scottish Flyting & Tavern Verse",
    defaultGenre: "SCOTTISH_SCOTS_TUNE",
    parlorDirective: `Scots tavern and satirical ballad tradition (Robert Burns, Allan Ramsay, James Oswald airs): brisk rhythmic bite, kirk hypocrisy punctured by common sense, crisp northern cadence, and memorable singable refrains (keep Scots flavor intelligible to general English readers).`,
    afterHoursDirective: `Unfiltered Scottish flyting and alehouse bawdry (William Dunbar, Merry Muses Burns): glorious rhythmic invective, boastful drunks, sanctimonious elders caught out in the dark, and earthy tavern mirth.`
  },
  MARITIME_FORECASTLE: {
    label: "Forecastle Shanty & Maritime",
    defaultGenre: "MARITIME_SHANTY",
    parlorDirective: `Salt-caked maritime pragmatism: crooked pursers, inflated admiralty charts, bilge pumps, stubborn tides, and weary hands sizing up a grand captain's folly.`,
    afterHoursDirective: `Raucous port-town and forecastle shanty humor: rum rations, shore-leave misadventures, leaky hulls, bawdy dockside tall tales, and blunt lower-deck irreverence toward officers.`
  },
  FRONTIER_TALL_TALE: {
    label: "Frontier Medicine-Show & Almanac",
    defaultGenre: "AMERICANA_STRING_BAND",
    parlorDirective: `19th-century almanac and frontier tall tale (Mark Twain, Ambrose Bierce): deadpan boosterism, patent-medicine grandiosity, county surveyors, mud roads, and stubborn arithmetic.`,
    afterHoursDirective: `Rowdy saloon and riverboat satire: card sharps, dubious elixirs, moonshine bravado, frontier brawls, and unvarnished backwoods irreverence.`
  },
  CONTEMPORARY_DRY: {
    label: "Modern Deadpan & Bureaucratic",
    defaultGenre: "ELECTRO_SWING",
    parlorDirective: `Razor-sharp contemporary mock-formalism: whitepapers, compliance committees, credential inflation, and sleek jargon colliding with mundane physical reality.`,
    afterHoursDirective: `Unfiltered modern barstool satire: blunt, profane-edged honesty puncturing corporate cant, vanity metrics, and self-important pundits.`
  }
};

// =========================================================================
// AXIS 3: GRAMMATICAL POINT OF VIEW (Ending the First-Person Rut)
// =========================================================================
const POV_PRESETS = {
  THIRD_PERSON_CHRONICLER: {
    label: "Third Person (Town Chronicler)",
    weight: 35,
    directive: `Write strictly in THIRD PERSON ("he", "she", "they", or a named character/title). Do NOT use a first-person "I" narrator in the body stanzas (except inside brief quoted speech if the seed line itself requires "I"). Observe the protagonist with an amused, deadpan chronicler's eye.`
  },
  FIRST_PERSON: {
    label: "First Person (Confessional / Boaster)",
    weight: 25,
    directive: `Write in FIRST PERSON ("I") as an unreliable boaster, harried clerk, drover, tinker, or reluctant officeholder whose own narration exposes the irony.`
  },
  TWO_VOICE_DIALOGUE: {
    label: "Two-Voice Dialogue / Flyting",
    weight: 15,
    directive: `Structure the verse as a crisp exchange between TWO distinct speaking voices (e.g., projector vs. apprentice, skipper vs. bosun, blow-in vs. publican) trading assertions and deflation—without adding robotic script prefixes like "SPEAKER A:" inside sung lyrics.`
  },
  CHORAL_WE: {
    label: "Choral 'We' (Guild / Crew / Pub Chorus)",
    weight: 15,
    directive: `Write in FIRST-PERSON PLURAL ("we", "our") from the vantage of a crew, parish, shearing shed, or pub gallery collectively watching a grand scheme meet reality.`
  },
  SECOND_PERSON_MANUAL: {
    label: "Second Person (Mock Almanac / How-To)",
    weight: 10,
    directive: `Write in SECOND PERSON ("you", imperative counsel) like a dry mock-instruction manual or satirical almanac advising the listener how to pull off an absurd ambition.`
  }
};

// =========================================================================
// AXIS 4: REALITY-CHECK FOIL (Ending the Default Common-Sense Wife Trope)
// =========================================================================
const FOIL_PRESETS = {
  PHYSICAL_REALITY: {
    label: "Physical / Mechanical Reality",
    weight: 26,
    forbidSpouse: true,
    directive: `The reality check comes from mute, stubborn physical reality—gravity, rust, a blown gasket, a leaking tin roof, rising creek water, a busted pump, or cold arithmetic—NOT from a lecturing human partner.`
  },
  INSTITUTIONAL_FRICTION: {
    label: "Institutional Friction (Clerk / Bailiff / Magistrate)",
    weight: 20,
    forbidSpouse: true,
    directive: `The reality check comes from an indifferent institutional gatekeeper—a bored customs clerk, parish bailiff, pawnbroker, tax assessor, or magistrate stamping a form without looking up.`
  },
  TRADE_PEER_RIVAL: {
    label: "Trade Peer or Tavern Rival",
    weight: 20,
    forbidSpouse: true,
    directive: `The reality check comes from a peer or working witness—a laconic apprentice, rival tinker, publican holding the chalk slate, ship's bosun, or old shearer who punctures the claim in one dry stroke.`
  },
  NO_FOIL_ESCALATION: {
    label: "Unchecked Escalation (No Foil)",
    weight: 16,
    forbidSpouse: true,
    directive: `Do NOT introduce any sensible foil character at all. Let the subject escalate unchecked until the premise collapses under its own weight and the listener sees the crash coming.`
  },
  ANIMAL_ENVIRONMENT: {
    label: "Beast, Livestock & Weather",
    weight: 12,
    forbidSpouse: true,
    directive: `The reality check comes from indifferent wildlife, livestock, or weather—a goat chewing the charter, crows on the fence rail, a stubborn kelpie or mule, or a sudden squall ruining the ceremony.`
  },
  SPOUSE_DOMESTIC: {
    label: "Sharp-Tongued Spouse (Classic Domestic Foil)",
    weight: 6,
    forbidSpouse: false,
    directive: `Use a sharp-tongued domestic partner or spouse as the pragmatic foil who cuts through grand pretensions with an earthy or domestic demand.`
  }
};

// =========================================================================
// AXIS 5: MUSICAL GENRES (YuE2 & Early-Music Tuned — NO standalone "Classical"!)
// =========================================================================
const GENRE_PRESETS = {
  EARLY_ENGLISH_CONSORT: {
    label: "Early English Consort",
    earlyMusic: true,
    meter: "4/4",
    tempoBpm: 98,
    refStyle: "consort-choir",
    seedTags:
      "Celtic Folk, Folk, Early English broadside ballad, Renaissance lute, viola da gamba, recorder consort, tabor drum, modal acoustic melody, warm wooden chamber acoustics, 98 bpm"
  },
  BAROQUE_HARPSICHORD_LUTE: {
    label: "Baroque Lute & Harpsichord Ballad",
    earlyMusic: true,
    meter: "4/4",
    tempoBpm: 104,
    refStyle: "aria",
    seedTags:
      "Celtic Folk, Folk, Baroque folk ballad, harpsichord continuo, Renaissance lute, viola da gamba, contrapuntal acoustic bassline, warm chamber resonance, 104 bpm, courtly wit"
  },
  SCOTTISH_SCOTS_TUNE: {
    label: "Scottish Tavern & Oswald Air",
    earlyMusic: true,
    meter: "6/8",
    tempoBpm: 108,
    refStyle: "consort-choir",
    seedTags:
      "Celtic Folk, Folk, Scottish ballad air, wooden flute, acoustic fiddle, Celtic harp, viola da gamba, rolling sung refrain, warm hall acoustics, 108 bpm"
  },
  CELTIC_TAVERN_FOLK: {
    label: "Celtic Tavern Folk",
    earlyMusic: true,
    meter: "6/8",
    tempoBpm: 116,
    refStyle: "consort",
    seedTags:
      "Celtic Folk, Irish Folk, Folk, driving fiddle, pennywhistle, resonant bodhran, acoustic guitar, rousing pub chorus, 116 bpm, lively tavern acoustics"
  },
  AUSTRALIAN_BUSH_BALLAD: {
    label: "Australian Bush Band",
    earlyMusic: false,
    meter: "6/8",
    tempoBpm: 112,
    refStyle: "consort",
    seedTags:
      "Folk, Celtic Folk, Australian bush ballad, acoustic guitar, button accordion, tin whistle, brisk bush fiddle, warm veranda acoustics, 112 bpm, dry larrikin storytelling"
  },
  MARITIME_SHANTY: {
    label: "Forecastle Shanty",
    earlyMusic: true,
    meter: "4/4",
    tempoBpm: 106,
    refStyle: "consort-choir",
    seedTags:
      "Folk, Celtic Folk, maritime sea shanty, concertina, wooden fiddle, acoustic guitar, call-and-response chorus, warm timber acoustics, 106 bpm"
  },
  AMERICANA_STRING_BAND: {
    label: "Americana String Band",
    earlyMusic: false,
    meter: "4/4",
    tempoBpm: 110,
    refStyle: "aria",
    seedTags:
      "Americana, Bluegrass, Folk, driving fiddle, acoustic guitar, upright bass, mountain dulcimer, 110 bpm, rootsy and satirical"
  },
  ELECTRO_SWING: {
    label: "Electro-Swing Cabaret",
    earlyMusic: false,
    meter: "4/4",
    tempoBpm: 122,
    refStyle: "none",
    seedTags:
      "Electro-Swing, Electro-Jazz, theatrical harpsichord, punchy brass stabs, upright contrabass, marching snare, vintage swing groove, witty cabaret delivery, 122 bpm"
  }
};

// =========================================================================
// AXIS 6: POETIC FORMS (Metrical Structure Only — Decoupled from Plot Clichés)
// =========================================================================
const FORM_SPECS = {
  BALLAD_SHORT: {
    label: "4/3 Common Measure Ballad (6 Quatrains)",
    meterHint: "4/4",
    spec: `**BALLAD_SHORT (Common Measure Quatrains):**
   - **Structure:** 6 quatrains (24 lines total), returned as 6 arrays of 4 lines inside "stanzas".
   - **Meter:** Alternating iambic tetrameter (8 syllables / 4 beats) in odd lines and iambic trimeter (6 syllables / 3 beats) in even lines.
   - **Rhyme Scheme:** ABCB or ABAB in each quatrain with crisp, natural rhymes.
   - **Pacing:** Establish premise & milieu in Stanzas 1–2, develop the selected Invention Branch in Stanzas 3–4, execute the Reality Check / climax in Stanza 5, and land the user's seed premise cleanly across Lines 23–24.`
  },
  LUTE_AYRE_BURDEN: {
    label: "Early Music Lute Ayre with Burden (YuE2 Singable)",
    meterHint: "4/4",
    spec: `**LUTE_AYRE_BURDEN (Early Music Stanza + Recurring Sung Burden):**
   - **Structure:** 3 stanzas of 6 lines each (18 lines total), returned as 3 arrays of 6 lines inside "stanzas".
   - **Layout of Each Stanza:** Lines 1–4 are compact singable verse lines (7–8 syllables each, ABAB or AABB); Lines 5–6 are a punchy 2-line recurring **Burden / Refrain** (6–8 syllables each, CC) that repeats with slight ironic sharpening and locks directly onto the user's seed premise in Stanza 3.
   - **Singability:** Keep every line between 6 and 9 syllables with open vowels on stressed beats so Early Music / YuE2 vocal synthesis sings continuously without crowding syllables.`
  },
  FOURTEENER_12: {
    label: "Joined Fourteener Ballad (12 Lines • 14-Syllable Heptameter)",
    meterHint: "4/4",
    spec: `**FOURTEENER_12 (Joined 14-Syllable Heptameter):**
   - **Structure:** Exactly 12 lines divided into TWO 6-line stanzas (returned as 2 arrays of 6 lines).
   - **Rhyme Scheme:** Rhyming couplets (AABBCC DDEEFF).
   - **Meter:** Iambic heptameter (14 syllables / 7 iambic feet) with a clear syntactic pause (caesura) after the 8th syllable: [8 syllables || 6 syllables].
   - **Pacing:** Stanza 1 sets the milieu and launches the Invention Branch; Stanza 2 drives the escalation and Reality Check, landing the user's seed premise (adapted minimally if needed for meter/rhyme) on Line 12.`
  },
  BUSH_GALLOP: {
    label: "Anapestic Bush / Tavern Gallop (4 Quatrains)",
    meterHint: "6/8",
    spec: `**BUSH_GALLOP (Rolling Anapestic 4/3 Ballad):**
   - **Structure:** 4 quatrains (16 lines total), returned as 4 arrays of 4 lines inside "stanzas".
   - **Meter:** Rolling triple-time anapestic/amphibrachic gallop (da-da-DUM da-da-DUM da-da-DUM da-da-DUM on odd lines; 3 beats on even lines), evoking Banjo Paterson bush ballads and 6/8 Celtic/Scots airs.
   - **Rhyme Scheme:** ABCB or AABB with buoyant, masculine or comic feminine rhymes.
   - **Pacing:** Keep momentum brisk and storytelling concrete; deliver the twist and user's seed premise cleanly on Lines 15–16.`
  },
  LIMERICK_SINGLE: {
    label: "Single Anapestic Limerick (5 Lines • AABBA)",
    meterHint: "6/8",
    spec: `**LIMERICK_SINGLE (Classic 5-Line Anapestic Limerick):**
   - **Structure:** Exactly 1 stanza of 5 lines returned as [[line1, line2, line3, line4, line5]].
   - **Rhyme Scheme:** Strict AABBA with crisp, unforced rhymes.
   - **Meter:** Bouncing anapestic meter (Lines 1, 2, 5 = 3 beats / 8–9 syllables; Lines 3, 4 = 2 beats / 5–6 syllables).
   - **Pacing:** Lines 1–2 establish setting & claim; Lines 3–4 tighten the Invention Branch; Line 5 lands the seed premise (or a tight anapestic compression of it) as the knockout punchline.`
  },
  LIMERICK_SEQUENCE: {
    label: "Satirical Limerick Sequence (3 Stanzas • 15 Lines)",
    meterHint: "6/8",
    spec: `**LIMERICK_SEQUENCE (3-Stanza Satirical Limerick Cycle):**
   - **Structure:** 3 stanzas of 5 lines each (15 lines total), returned as 3 arrays inside "stanzas".
   - **Rhyme & Meter:** Each stanza follows strict AABBA anapestic meter with fresh rhymes per stanza.
   - **Pacing:** Stanza 1 sets the milieu & protagonist; Stanza 2 executes the Invention Branch escalation; Stanza 3 delivers the Reality Check and lands the seed premise on Line 15.`
  }
};

function pickWeighted(entriesObj) {
  const keys = Object.keys(entriesObj);
  const total = keys.reduce((acc, k) => acc + (entriesObj[k].weight || 10), 0);
  let r = Math.random() * total;
  for (const k of keys) {
    r -= entriesObj[k].weight || 10;
    if (r <= 0) return k;
  }
  return keys[0];
}

function pickRandomKey(obj) {
  const keys = Object.keys(obj);
  return keys[Math.floor(Math.random() * keys.length)];
}

function resolveAxes({ seedLine, form, epistemicMode, milieu, pov, foil, musicGenre }) {
  const resolvedForm = FORM_SPECS[form] ? form : "BALLAD_SHORT";

  // 1. Resolve Epistemic / Invention Branch
  let requestedMode = LEGACY_MODE_MAP[epistemicMode] || epistemicMode || "AUTO";
  let resolvedBranch = INVENTION_BRANCHES[requestedMode] ? requestedMode : "AUTO";

  // 2. Resolve Milieu (align with explicit genre if milieu is AUTO, otherwise vary cleanly)
  let resolvedMilieu = MILIEU_PRESETS[milieu] ? milieu : null;
  if (!resolvedMilieu) {
    if (musicGenre === "AUSTRALIAN_BUSH_BALLAD") resolvedMilieu = "AUSTRALIAN_BUSH";
    else if (musicGenre === "SCOTTISH_SCOTS_TUNE") resolvedMilieu = "SCOTTISH_FLYTING";
    else if (musicGenre === "MARITIME_SHANTY") resolvedMilieu = "MARITIME_FORECASTLE";
    else if (musicGenre === "AMERICANA_STRING_BAND") resolvedMilieu = "FRONTIER_TALL_TALE";
    else if (musicGenre === "ELECTRO_SWING") resolvedMilieu = "CONTEMPORARY_DRY";
    else if (resolvedForm === "BUSH_GALLOP") {
      resolvedMilieu = Math.random() < 0.65 ? "AUSTRALIAN_BUSH" : "SCOTTISH_FLYTING";
    } else if (resolvedForm === "LUTE_AYRE_BURDEN") {
      resolvedMilieu = Math.random() < 0.55 ? "RESTORATION_BROADSIDE" : "SCOTTISH_FLYTING";
    } else {
      resolvedMilieu = pickRandomKey(MILIEU_PRESETS);
    }
  }

  // 3. Resolve POV (if AUTO, keep full 5-POV variety; only gently bias on explicit pronouns, never on generic "A ..."/"The ...")
  let resolvedPov = POV_PRESETS[pov] ? pov : null;
  if (!resolvedPov) {
    const seedExplicitThird = /^\s*(he|she|they)\b/i.test(seedLine);
    const seedExplicitFirst = /^\s*(i\b|i['’](m|ve|d|ll)\b|my\b)/i.test(seedLine);
    if (seedExplicitThird && Math.random() < 0.55) {
      resolvedPov = "THIRD_PERSON_CHRONICLER";
    } else if (seedExplicitFirst && Math.random() < 0.45) {
      resolvedPov = "FIRST_PERSON";
    } else {
      resolvedPov = pickWeighted(POV_PRESETS);
    }
  }

  // 4. Resolve Reality-Check Foil (if AUTO, 94% non-spouse so wife trope never dominates)
  let resolvedFoil = FOIL_PRESETS[foil] ? foil : null;
  if (!resolvedFoil) {
    resolvedFoil = pickWeighted(FOIL_PRESETS);
  }

  // 5. Resolve Musical Genre (match milieu cleanly when AUTO; never fall back to standalone "Classical")
  let resolvedGenreKey = GENRE_PRESETS[musicGenre] ? musicGenre : null;
  if (!resolvedGenreKey) {
    resolvedGenreKey = MILIEU_PRESETS[resolvedMilieu]?.defaultGenre || "EARLY_ENGLISH_CONSORT";
  }

  return {
    resolvedForm,
    resolvedBranch,
    resolvedMilieu,
    resolvedPov,
    resolvedFoil,
    resolvedGenreKey
  };
}

function buildSystemInstruction({
  afterHours,
  resolvedForm,
  resolvedBranch,
  resolvedMilieu,
  resolvedPov,
  resolvedFoil,
  resolvedGenreKey,
  includeSongStaging
}) {
  const formCfg = FORM_SPECS[resolvedForm];
  const milieuCfg = MILIEU_PRESETS[resolvedMilieu];
  const povCfg = POV_PRESETS[resolvedPov];
  const foilCfg = FOIL_PRESETS[resolvedFoil];
  const genreCfg = GENRE_PRESETS[resolvedGenreKey];

  const toneDirective = afterHours
    ? `### TONE: AFTER HOURS (UNCENSORED, EARTHY & SATIRICAL)
- ${milieuCfg.afterHoursDirective}
- Do not sanitize bawdy, earthy, salty, or irreverent wit; keep the comedy sharp, concrete, and rhythmic rather than juvenile.`
    : `### TONE: DRY SATIRE (PARLOR-SAFE)
- ${milieuCfg.parlorDirective}
- Keep humor clever, concrete, and parlor-safe while preserving vivid period or regional texture.`;

  let branchDirective;
  if (resolvedBranch === "AUTO") {
    const branchMenu = Object.entries(INVENTION_BRANCHES)
      .map(([k, v]) => `   - **${k} (${v.label}):** ${v.directive}`)
      .join("\n");
    branchDirective = `### INVENTION BRANCH SELECTION (AUTO-ROUTE ACROSS 7 ENGINES)
Inspect the user's seed premise and choose the SINGLE strongest invention engine below (do NOT default to RECURSIVE_PIVOT or LEXICAL_MINT unless the seed truly invites them):
${branchMenu}
Record the exact branch key you chose in "epistemicAnalysis.kernelUsed".`;
  } else {
    const b = INVENTION_BRANCHES[resolvedBranch];
    branchDirective = `### INVENTION BRANCH (LOCKED: ${resolvedBranch} — ${b.label})
- ${b.directive}
- Set "epistemicAnalysis.kernelUsed" to "${resolvedBranch}".`;
  }

  const lexicalMintRule =
    resolvedBranch === "LEXICAL_MINT"
      ? `### LEXICAL MINT REQUIREMENT
- Because LEXICAL_MINT is active, coin 2 to 3 elegant univerbations ("wherewithal"/"vitvot" type) or haplological portmanteaux ("pandemocrat" type with a real shared syllable hinge) in "epistemicAnalysis.lexicalMint" and weave at least one naturally into the poem.`
      : `### LEXICAL MINT (OPTIONAL & ORGANIC ONLY)
- Only populate "epistemicAnalysis.lexicalMint" (0 to 2 items) if a genuinely sharp coinage, regional idiom, or pun arises organically from the verse. If none is needed, return an empty array [] rather than forcing contrived neologisms.`;

  const spouseGuard = foilCfg.forbidSpouse
    ? `- **ANTI-CLICHÉ GUARD:** Do NOT introduce a common-sense wife, nagging spouse, or domestic partner to lecture or correct the protagonist.`
    : "";

  const assignedVoice =
    VOCAL_REGISTERS[Math.floor(Math.random() * VOCAL_REGISTERS.length)];

  const songDirective = includeSongStaging
    ? `
### SINGLE-PASS SONG GENERATOR STAGING (YUE2 EARLY-MUSIC / ACE-STEP 1.5)
Populate "songStaging" in the same response so the poem renders cleanly as a sung track:
1. **styleTags:** Build a concise comma-separated tag string anchored on:
   - Target Genre (${genreCfg.label}): ${genreCfg.seedTags}
   - Vocal Register: Include "${assignedVoice}" (or a vocal duet if TWO_VOICE_DIALOGUE is active).
   - **CRITICAL EARLY-MUSIC RULE:** NEVER include the standalone tag "Classical" (it causes modern chromatic drift in YuE2). Anchor Early Music and Baroque feels through "Celtic Folk, Folk" blended with concrete acoustic instruments (Renaissance lute, viola da gamba, recorder consort, harpsichord continuo, acoustic harp, wooden flute).
   - Do NOT include key signatures or modal names (no "D Dorian" or "G minor").
2. **structuredLyrics:** Format strictly with bracketed section headers on their own lines:
   [Intro]
   [Verse 1]
   [Chorus]
   [Verse 2]
   [Chorus]
   [Bridge]
   [Outro]
   - Write ONE complete metrical phrase per line (6 to 10 syllables per line; split 14-syllable fourteeners cleanly at the 8/6 caesura) so YuE2 sustains melodic singing rather than lapsing into spoken prose.
   - NEVER break a line after a short interjection or comma fragment (no "Oh,\nthe crows..." or "cart,\nand man,"), and ALWAYS put a real newline between distinct poetic lines (never fuse two clauses onto one line).
   - Write a memorable, repeatable 2-to-4 line **[Chorus]** that delivers the core ironic hook and culminates in the user's seed line (or its sharpest sung refrain form).
   - Never include stage directions, speaker labels, or parenthetical performance notes inside "structuredLyrics".
3. **coverArtPrompt:** One vivid sentence describing a visual keyframe matching the milieu (${milieuCfg.label}), character/action, and instrumentation (${genreCfg.label}), with no text in the image.`
    : "";

  return `You are a versatile formalist poet, satirist, and songwriter working in Natural Classicism and traditional sung balladry across historical and regional idioms.
Transform the user's seed line or premise into a metrically crisp, vivid, non-formulaic poem without falling into repetitive stock characters.

### DRAMATIC CONFIGURATION FOR THIS RUN
- **Milieu:** ${milieuCfg.label}
- **Point of View:** ${povCfg.label} — ${povCfg.directive}
- **Reality-Check Foil:** ${foilCfg.label} — ${foilCfg.directive}
${spouseGuard}

${toneDirective}

${branchDirective}

${lexicalMintRule}

### POETIC ARCHITECTURE
${formCfg.spec}
${songDirective}`;
}

function normalizeStructuredLyrics(raw) {
  if (!raw || typeof raw !== "string") return "";

  const CLAUSE_SPLIT_RE =
    /^(.{18,}?[a-z,;!?'"’)])\s+((?:That|With|And|But|For|While|Where|When|Until|Into|Then|To|In|On|Of|By|From|As|Or|Nor|Yet|So|He|She|They|It)\s+.{14,})$/;

  // Step 1: Normalize section headers and split fused/overlong lines cleanly
  const initialLines = raw
    .replace(/\\n/g, "\n")
    .replace(
      /\s*(\[(?:Intro|Verse[^\]]*|Chorus[^\]]*|Bridge[^\]]*|Outro[^\]]*|Instrumental[^\]]*|Hook[^\]]*)\])\s*/gi,
      "\n\n$1\n"
    )
    .replace(/[ \t]*[|/][ \t]*/g, "\n")
    .split("\n")
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("[")) return [trimmed];

      // Split accidentally fused two-line clauses (e.g., "...master the beast That had ever...")
      if (trimmed.length > 44) {
        const fused = trimmed.match(CLAUSE_SPLIT_RE);
        if (fused) {
          return [fused[1].trim(), fused[2].trim()];
        }
      }

      // Split genuinely overlong prose lines only when both halves stay substantial (>= 18 chars)
      if (trimmed.length > 68) {
        return trimmed
          .replace(/([.;!?—])\s+(?=[A-Za-z"'])/g, "$1\n")
          .replace(/(.{18,}),\s+(?=.{18,})/g, "$1,\n")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      }

      return [trimmed];
    });

  // Step 2: Rejoin tiny comma-orphan shards (e.g., "Oh,\nthe crows..." or "Down splashed the Bailie,\ncart,\nand man,")
  const merged = [];
  for (let i = 0; i < initialLines.length; i++) {
    const cur = initialLines[i];
    if (!cur || cur.startsWith("[")) {
      merged.push(cur);
      continue;
    }

    const prev = merged.length > 0 ? merged[merged.length - 1] : "";
    const prevIsLyric = Boolean(prev && !prev.startsWith("["));
    const prevEndsComma = prevIsLyric && /,$/.test(prev);
    const curStartsLower = /^[a-z]/.test(cur);
    const prevWords = prevIsLyric ? prev.split(/\s+/).length : 99;
    const curWords = cur.split(/\s+/).length;

    // Only rejoin genuine mid-line comma continuations (cur starts lowercase), never a new capitalized poetic line
    const prevIsShortCommaShard = prevEndsComma && curStartsLower && (prev.length <= 24 || prevWords <= 4);
    const curIsShortContinuation = prevEndsComma && curStartsLower && (cur.length <= 22 || curWords <= 3);

    if ((prevIsShortCommaShard || curIsShortContinuation) && (prev.length + 1 + cur.length) <= 58) {
      merged[merged.length - 1] = `${prev} ${cur}`;
    } else {
      merged.push(cur);
    }
  }

  return merged
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function sanitizeEarlyMusicStyleTags(rawTags, genreCfg) {
  if (!rawTags || typeof rawTags !== "string") return genreCfg.seedTags;
  const tokens = rawTags
    .split(",")
    .map((t) => t.trim())
    .filter((t) => {
      if (!t) return false;
      if (genreCfg.earlyMusic && /^classical$/i.test(t)) return false;
      return true;
    });

  if (genreCfg.earlyMusic) {
    const lower = tokens.map((t) => t.toLowerCase());
    if (!lower.includes("folk")) tokens.unshift("Folk");
    if (!lower.includes("celtic folk")) tokens.unshift("Celtic Folk");
  }

  return [...new Set(tokens)].join(", ");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  const apiKey = process.env.GEMINI_API_KEY1 || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Server missing GEMINI_API_KEY1 environment variable."
    });
  }

  try {
    const {
      seedLine,
      form = "BALLAD_SHORT",
      epistemicMode = "AUTO",
      milieu = "AUTO",
      pov = "AUTO",
      foil = "AUTO",
      musicGenre = "AUTO",
      afterHours = false,
      includeSongStaging = true,
      modelName = DEFAULT_MODEL
    } = req.body || {};

    if (!seedLine || typeof seedLine !== "string" || seedLine.trim().length < 5) {
      return res.status(400).json({
        error: "Please provide a clever seed line or premise."
      });
    }

    const selectedModel = MODEL_REGISTRY[modelName] ? modelName : DEFAULT_MODEL;
    const isRibald = Boolean(afterHours) || epistemicMode === "RIBALD_STATUS_IRONY";
    const wantSong = Boolean(includeSongStaging);

    const axes = resolveAxes({
      seedLine: seedLine.trim(),
      form,
      epistemicMode,
      milieu,
      pov,
      foil,
      musicGenre
    });

    const formCfg = FORM_SPECS[axes.resolvedForm];
    const milieuCfg = MILIEU_PRESETS[axes.resolvedMilieu];
    const povCfg = POV_PRESETS[axes.resolvedPov];
    const foilCfg = FOIL_PRESETS[axes.resolvedFoil];
    const genreCfg = GENRE_PRESETS[axes.resolvedGenreKey];

    const ai = new GoogleGenAI({ apiKey });
    const isLimerick = axes.resolvedForm.startsWith("LIMERICK");

    const userPrompt = `Compose a ${isLimerick ? "satirical anapestic limerick work" : "ballad"} built around this user seed line or premise:
"${seedLine.trim()}"

Poetic Form: ${axes.resolvedForm} (${formCfg.label})
Invention Branch: ${axes.resolvedBranch}
Milieu: ${milieuCfg.label}
Point of View: ${povCfg.label}
Reality-Check Foil: ${foilCfg.label}
After Hours (Uncensored / Earthy Mode): ${isRibald ? "ENABLED" : "DISABLED (keep parlor-safe and dryly ironic)"}
Include Song Generator Staging: ${wantSong ? "YES" : "NO"}
Musical Genre Profile: ${genreCfg.label} (${genreCfg.seedTags})

Honor the exact stanza/syllable structure, POV constraint, foil constraint, and milieu voice. Land the user's seed premise naturally at the climax or refrain.`;

    const schemaProperties = {
      title: {
        type: Type.STRING,
        description: "An uppercase broadside or ballad title matching the chosen milieu."
      },
      stanzas: {
        type: Type.ARRAY,
        items: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        description: "Array of stanzas, where each stanza is an array of verse lines."
      },
      epistemicAnalysis: {
        type: Type.OBJECT,
        properties: {
          kernelUsed: {
            type: Type.STRING,
            description:
              "Invention branch used: RECURSIVE_PIVOT, LEXICAL_MINT, SCALE_INVERSION, FALSE_TAXONOMY, DEADPAN_COMPLIANCE, SELF_IMPEACHING_LEDGER, or ANACHRONISTIC_TRANSPOSITION."
          },
          recursiveMechanic: {
            type: Type.STRING,
            description:
              "1-2 sentences explaining the satirical/invention mechanism, POV choice, and how reality checks the premise."
          },
          metricalNotes: {
            type: Type.STRING,
            description:
              "Brief note on meter, phrasing, caesura or refrain pacing, and singability."
          },
          lexicalMint: {
            type: Type.ARRAY,
            description:
              "Coined or highlighted univerbations/portmanteaux (2-3 items when LEXICAL_MINT is active; 0-2 optional items otherwise).",
            items: {
              type: Type.OBJECT,
              properties: {
                term: { type: Type.STRING },
                morphology: { type: Type.STRING },
                scansion: { type: Type.STRING },
                definition: { type: Type.STRING }
              },
              required: ["term", "morphology", "scansion", "definition"]
            }
          }
        },
        required: ["kernelUsed", "recursiveMechanic", "metricalNotes", "lexicalMint"]
      }
    };

    const requiredFields = ["title", "stanzas", "epistemicAnalysis"];

    if (wantSong) {
      schemaProperties.songStaging = {
        type: Type.OBJECT,
        properties: {
          styleTags: {
            type: Type.STRING,
            description:
              "Comma-separated genre, acoustic instrument, vocal register, BPM, and mood tags (never standalone 'Classical' for early music)."
          },
          structuredLyrics: {
            type: Type.STRING,
            description:
              "Compact singable lyrics (6-10 syllables/line) with [Intro], [Verse 1], [Chorus], [Verse 2], [Chorus], [Bridge], [Outro] tags."
          },
          coverArtPrompt: {
            type: Type.STRING,
            description:
              "Single-sentence visual keyframe prompt matching milieu, character, and instrumentation, with no text."
          }
        },
        required: ["styleTags", "structuredLyrics", "coverArtPrompt"]
      };
      requiredFields.push("songStaging");
    }

    const modelEntry = MODEL_REGISTRY[selectedModel] || MODEL_REGISTRY[DEFAULT_MODEL];

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: userPrompt,
      config: {
        systemInstruction: buildSystemInstruction({
          afterHours: isRibald,
          resolvedForm: axes.resolvedForm,
          resolvedBranch: axes.resolvedBranch,
          resolvedMilieu: axes.resolvedMilieu,
          resolvedPov: axes.resolvedPov,
          resolvedFoil: axes.resolvedFoil,
          resolvedGenreKey: axes.resolvedGenreKey,
          includeSongStaging: wantSong
        }),
        ...modelEntry.config,
        safetySettings: BALLAD_SAFETY_SETTINGS,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: schemaProperties,
          required: requiredFields
        }
      }
    });

    const candidate = response.candidates?.[0];
    if (candidate?.finishReason === "SAFETY") {
      return res.status(422).json({
        error: "Even the tavern balladeer blushed at that one (blocked by core platform safety)."
      });
    }

    if (!response.text) {
      throw new Error(
        `Model returned an empty response (finishReason: ${candidate?.finishReason || "UNKNOWN"}).`
      );
    }

    const payload = JSON.parse(response.text);
    if (payload?.songStaging) {
      if (payload.songStaging.structuredLyrics) {
        payload.songStaging.structuredLyrics = normalizeStructuredLyrics(
          payload.songStaging.structuredLyrics
        );
      }
      if (payload.songStaging.styleTags) {
        payload.songStaging.styleTags = sanitizeEarlyMusicStyleTags(
          payload.songStaging.styleTags,
          genreCfg
        );
      }
    }

    return res.status(200).json({
      ...payload,
      metadata: {
        schemaVersion: 2,
        modelUsed: selectedModel,
        form: axes.resolvedForm,
        epistemicMode: payload.epistemicAnalysis?.kernelUsed || axes.resolvedBranch,
        requestedEpistemicMode: epistemicMode,
        milieu: axes.resolvedMilieu,
        milieuLabel: milieuCfg.label,
        pov: axes.resolvedPov,
        povLabel: povCfg.label,
        foil: axes.resolvedFoil,
        foilLabel: foilCfg.label,
        musicGenre: axes.resolvedGenreKey,
        musicGenreLabel: genreCfg.label,
        earlyMusicReady: Boolean(genreCfg.earlyMusic),
        meter: genreCfg.meter || formCfg.meterHint || "4/4",
        tempoBpm: genreCfg.tempoBpm || 108,
        refStyle: genreCfg.refStyle || "consort-choir",
        afterHours: isRibald,
        includeSongStaging: wantSong,
        seedLine: seedLine.trim(),
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error("Gemini Ballad Error:", error);
    return res.status(500).json({
      error: error.message || "Failed to compose ballad."
    });
  }
}
