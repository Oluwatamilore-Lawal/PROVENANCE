/* ============================================================
   FEATURE DETECTORS
   Each feature returns a non-negative score (~0–2.5).
   The heuristic backend multiplies each score by a tunable
   weight from weights.json (default 1.0).

   Changes from v2.0:
     • Dropped 4 dead features that fired wrong: c_long_sentences,
       c_three_part_dash, o_short_response, o_factual_density.
     • Added modern-LLM markers: g_tldr, c_in_many_ways,
       c_classical_balance.
     • Added stronger Other detectors: o_passive_news,
       o_dated_event, o_proper_noun_density, o_api_doc,
       o_narrative_voice.
   ============================================================ */

(function () {
  const tokens = (t) => t.trim().split(/\s+/).filter(Boolean);
  const sentences = (t) => t.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);

  window.FEATURES = [
    // ===========================================================
    // GEMINI-LEANING
    // ===========================================================
    {
      id: 'g_bullets',
      name: 'Bullet density',
      label: 'Heavy bullet-point use',
      side: 'gemini',
      detect: (t) => {
        const lines = t.split('\n');
        const bullets = lines.filter((l) => /^\s*[\*\-•]\s/.test(l)).length;
        const ratio = lines.length ? bullets / lines.length : 0;
        return ratio > 0.15 ? Math.min(ratio * 4, 2.4) : 0;
      },
    },
    {
      id: 'g_bold_labels',
      name: 'Bold labels',
      label: '**Bold:** labels at start of points',
      side: 'gemini',
      detect: (t) => {
        const matches = (t.match(/\*\*[^*\n]{2,40}:?\*\*/g) || []).length;
        return matches >= 2 ? Math.min(matches * 0.45, 2.2) : 0;
      },
    },
    {
      id: 'g_breakdown',
      name: 'Breakdown phrasing',
      label: '"Here\'s a breakdown" / "Key takeaway"',
      side: 'gemini',
      detect: (t) =>
        /\b(here'?s? (a |the )?(quick )?(rundown|breakdown)|here are the keys?|key takeaways?|the bottom line)\b/i.test(
          t
        )
          ? 1.6
          : 0,
    },
    {
      id: 'g_in_essence',
      name: 'In essence',
      label: '"In essence" / "In short" summary',
      side: 'gemini',
      detect: (t) => (/\bin essence\b/i.test(t) ? 1.0 : 0),
    },
    {
      id: 'g_eager_opener',
      name: 'Eager opener',
      label: '"Absolutely!" / "Sure!" / "Great question!"',
      side: 'gemini',
      detect: (t) =>
        /^\s*(absolutely!|great question!|sure!|of course! here)/i.test(t) ? 1.5 : 0,
    },
    {
      id: 'g_emoji',
      name: 'Decorative emoji',
      label: 'Emoji decoration (✨ 🔑 ⏰ 🐶)',
      side: 'gemini',
      detect: (t) => {
        const m = t.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}✨✅🔑⭐⏰🐶💰]/gu);
        return m && m.length > 0 ? Math.min(m.length * 0.7, 1.6) : 0;
      },
    },
    {
      id: 'g_callouts',
      name: 'Callout phrases',
      label: '"Pro tip:" / "Fun fact:" / "Bottom line:"',
      side: 'gemini',
      detect: (t) => {
        const m = (t.match(/\b(pro tip|fun fact|the bottom line|key takeaway|the finishing move|quick tip|heads up)\s*:/gi) || []).length;
        return m > 0 ? Math.min(m * 0.95, 1.8) : 0;
      },
    },
    {
      id: 'g_headers',
      name: 'Section headers',
      label: 'Bold or markdown section headers',
      side: 'gemini',
      detect: (t) => {
        const md = (t.match(/^#{2,4}\s+\S/gm) || []).length;
        const boldHead = (t.match(/^\*\*[^*\n]{3,40}:?\*\*\s*$/gm) || []).length;
        const total = md + boldHead;
        return total >= 2 ? Math.min(total * 0.5, 1.8) : 0;
      },
    },
    {
      id: 'g_short_punchy',
      name: 'Short punchy lines',
      label: 'Short, declarative bullet content',
      side: 'gemini',
      detect: (t) => {
        const lines = t.split('\n').filter((l) => /^\s*[\*\-•]\s/.test(l));
        if (lines.length < 3) return 0;
        const avgWords =
          lines.reduce((a, l) => a + tokens(l).length, 0) / lines.length;
        return avgWords < 12 ? Math.min((12 - avgWords) * 0.18, 1.2) : 0;
      },
    },
    {
      id: 'g_numbered_steps',
      name: 'Numbered steps',
      label: 'Numbered steps with bold leads',
      side: 'gemini',
      detect: (t) => {
        const m = (t.match(/^\s*\d+\.\s+\*\*/gm) || []).length;
        return m >= 2 ? Math.min(m * 0.6, 1.5) : 0;
      },
    },
    // NEW — modern Gemini: TL;DR / Quick answer beats
    {
      id: 'g_tldr',
      name: 'TL;DR opener',
      label: '"TL;DR:" / "Quick answer:" / "Quick rundown"',
      side: 'gemini',
      detect: (t) =>
        /(\*\*TL;DR:?\*\*|\bTL;DR:|\*\*Quick answer:?\*\*|\bquick answer:|\bquick rundown\b|\bhere'?s the deal\b)/i.test(t)
          ? 1.6
          : 0,
    },

    // ===========================================================
    // CHATGPT-LEANING
    // ===========================================================
    {
      id: 'c_em_dash',
      name: 'Em-dash frequency',
      label: 'Frequent em-dashes (—)',
      side: 'chatgpt',
      detect: (t) => {
        const dashes = (t.match(/—/g) || []).length;
        const sents = Math.max(1, sentences(t).length);
        const ratio = dashes / sents;
        return ratio > 0.2 ? Math.min(ratio * 3.5, 2.2) : 0;
      },
    },
    {
      id: 'c_important_to_note',
      name: 'Important to note',
      label: '"It\'s important/worth to note"',
      side: 'chatgpt',
      detect: (t) => {
        const m = (t.match(/\b(it'?s (important|worth) (to note|noting|mentioning|highlighting|pointing out)|it should be noted|it'?s worth (pointing out|emphasizing|flagging))\b/gi) || []).length;
        return m > 0 ? Math.min(m * 1.5, 2.6) : 0;
      },
    },
    {
      id: 'c_ornate_vocab',
      name: 'Ornate vocabulary',
      label: 'Words: delve, tapestry, pivotal, robust, navigate…',
      side: 'chatgpt',
      detect: (t) => {
        const words = [
          'delve', 'tapestry', 'pivotal', 'robust', 'navigate', 'leverage',
          'realm', 'landscape', 'elucidate', 'harness', 'forge', 'enigmatic',
          'intricate', 'profound', 'dividends', 'fabric of',
          'underscore', 'underscores', 'fascinating', 'extraordinary', 'remarkable',
          'remarkably', 'meaningful', 'meaningfully', 'foundational', 'bedrock',
          'consequential', 'considerable', 'consistent'
        ];
        let count = 0;
        const lower = t.toLowerCase();
        for (const w of words) {
          const re = new RegExp('\\b' + w.replace(/\s+/g, '\\s+') + '\\b', 'gi');
          const matches = lower.match(re);
          if (matches) count += matches.length;
        }
        return count >= 1 ? Math.min(count * 0.45, 2.6) : 0;
      },
    },
    {
      id: 'c_while_construction',
      name: 'While X, Y construction',
      label: 'Sentences starting with "While…"',
      side: 'chatgpt',
      detect: (t) => {
        const m = (t.match(/(^|\.\s+|—\s*)while\s+[a-z]/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.65, 1.8) : 0;
      },
    },
    {
      id: 'c_polite_closer',
      name: 'Polite closer',
      label: '"I hope this helps!" / "I hope this clarifies"',
      side: 'chatgpt',
      detect: (t) =>
        /\b(i hope (this|that) (helps|clarif|gives|illustr|offer|prov|frame|emphasiz)|hope (that|this) (helps|makes sense))/i.test(t) ? 1.8 : 0,
    },
    {
      id: 'c_certainly_opener',
      name: 'Certainly opener',
      label: '"Certainly!" opener',
      side: 'chatgpt',
      detect: (t) => (/^\s*certainly[!,.]/i.test(t) ? 1.6 : 0),
    },
    {
      id: 'c_of_course',
      name: 'Of course / happy to',
      label: '"Of course!" / "I\'d be happy to"',
      side: 'chatgpt',
      detect: (t) =>
        /^\s*of course[!,.]/i.test(t) || /\bi'?d be (happy|glad) to\b/i.test(t)
          ? 1.4
          : 0,
    },
    {
      id: 'c_let_me_know',
      name: '"Let me know" closer',
      label: '"Let me know if…" follow-up',
      side: 'chatgpt',
      detect: (t) =>
        /\blet me know if (you|there|i can|you'?d|you'?re)/i.test(t) ? 1.3 : 0,
    },
    // NEW — "in many ways" essayistic hedge (very strong ChatGPT marker)
    {
      id: 'c_in_many_ways',
      name: 'Essayistic hedge',
      label: '"in many ways" / "perhaps surprisingly" / "deceptively simple"',
      side: 'chatgpt',
      detect: (t) => {
        let s = 0;
        if (/\bin (many|some) ways\b/i.test(t)) s += 1.0;
        if (/\bperhaps surprisingly\b/i.test(t)) s += 0.9;
        if (/\bdeceptively\s+(simple|complex|easy)\b/i.test(t)) s += 0.7;
        if (/\bsomething of an?\b/i.test(t)) s += 0.7;
        return Math.min(s, 2.2);
      },
    },
    // NEW — "less about X than Y" / "X rather than Y" balanced inversion
    {
      id: 'c_classical_balance',
      name: 'Balanced inversion',
      label: '"less about X than Y" / "X rather than Y"',
      side: 'chatgpt',
      detect: (t) => {
        let s = 0;
        const m1 = (t.match(/\bless about\s+\w[\w\s]{2,40}\s+than\b/gi) || []).length;
        if (m1) s += Math.min(m1 * 0.9, 1.4);
        const m2 = (t.match(/\b\w+\s+rather than\s+\w+/gi) || []).length;
        if (m2) s += Math.min(m2 * 0.4, 1.0);
        const m3 = (t.match(/\bnot\s+\w[\w\s]{2,30}\s+but\s+rather\b/gi) || []).length;
        if (m3) s += Math.min(m3 * 0.7, 1.0);
        return Math.min(s, 1.8);
      },
    },

    // ===========================================================
    // OTHER-LEANING (human writing, casual, news, technical)
    // ===========================================================
    {
      id: 'o_first_person_narrative',
      name: 'Personal narrative',
      label: 'First-person past-tense ("I went/saw/had")',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\b(i|we)\s+(went|saw|was|were|did|had|got|met|made|told|bought|tried|ran|ate|gave|took|knew|felt|thought|said|asked|moved|started|finished|forgot|remembered|noticed|wondered|wanted|hoped|kept)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.6, 2.2) : 0;
      },
    },
    {
      id: 'o_personal_relations',
      name: 'Personal relations',
      label: '"my friend / cat / mom / boss…"',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\bmy\s+(cat|dog|friend|brother|sister|mom|mum|dad|husband|wife|boss|kid|son|daughter|partner|girlfriend|boyfriend|neighbor|neighbour|landlord|coworker|coffee|car|apartment|house|therapist|grandmother|grandfather|mother|father|niece|nephew|roommate)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.7, 1.8) : 0;
      },
    },
    {
      id: 'o_internet_slang',
      name: 'Internet slang',
      label: 'Slang (lol, tbh, ngl, idk, lmao…)',
      side: 'other',
      detect: (t) => {
        const slang = ['lol', 'lmao', 'lmfao', 'tbh', 'ngl', 'idk', 'smh', 'fr', 'omg', 'wtf', 'imo', 'imho', 'tldr', 'tbf', 'ftw', 'rofl', 'ig', 'nvm'];
        let count = 0;
        const lower = ' ' + t.toLowerCase() + ' ';
        for (const s of slang) {
          const re = new RegExp('[\\s.,!?]' + s + '[\\s.,!?]', 'g');
          const m = lower.match(re);
          if (m) count += m.length;
        }
        return count >= 1 ? Math.min(count * 0.9, 2.4) : 0;
      },
    },
    {
      id: 'o_casual_contractions',
      name: 'Casual contractions',
      label: 'gonna / wanna / gotta / kinda',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\b(gonna|wanna|gotta|kinda|sorta|dunno|ya|yea|nah|aint|cuz|coz)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.7, 1.8) : 0;
      },
    },
    {
      id: 'o_lowercase_i',
      name: 'Lowercase "i"',
      label: 'Lowercase "i" used as pronoun',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/(^|[\s,])(i)([\s']|'m\b|'ve\b|'ll\b|'d\b)/g) || []).length;
        return m >= 2 ? Math.min(m * 0.4, 1.8) : 0;
      },
    },
    {
      id: 'o_casual_punct',
      name: 'Casual punctuation',
      label: 'Repeated !!, ??, … or trailing dots',
      side: 'other',
      detect: (t) => {
        let score = 0;
        if (/[!?]{2,}/.test(t)) score += 0.6;
        if (/\.{3,}/.test(t)) score += 0.4;
        if (/\b\w+\.\.\s/.test(t)) score += 0.3;
        return Math.min(score, 1.4);
      },
    },
    {
      id: 'o_specific_personal',
      name: 'Specific personal details',
      label: 'Specific ages, dates, or named times',
      side: 'other',
      detect: (t) => {
        let score = 0;
        if (/\bin (19|20)\d{2}\b/.test(t)) score += 0.6;
        if (/\b(yesterday|last week|last night|this morning|tonight|tomorrow|this weekend)\b/i.test(t)) score += 0.5;
        if (/\b(twenty-?\w+|thirty-?\w+|i'?m\s+\d+|he'?s\s+\d+|she'?s\s+\d+)\b/i.test(t)) score += 0.6;
        return Math.min(score, 1.6);
      },
    },
    {
      id: 'o_formal_news',
      name: 'News/formal markers',
      label: 'Reportorial cues ("according to", "reported")',
      side: 'other',
      detect: (t) => {
        let s = 0;
        if (/\baccording to\b/i.test(t)) s += 0.5;
        if (/\b(reported|announced|confirmed|stated|told reporters|said\s+\w+day)\b/i.test(t)) s += 0.6;
        if (/\b(officials|authorities|spokesperson|chair|chief executive|attorneys? general)\b/i.test(t)) s += 0.4;
        if (/\b(Wednesday|Thursday|Friday|Monday|Tuesday|Saturday|Sunday)\b/.test(t)) s += 0.3;
        return Math.min(s, 1.8);
      },
    },
    // NEW — passive voice + agentless news structures
    {
      id: 'o_passive_news',
      name: 'Passive news construction',
      label: '"was reported", "have been", agentless verbs',
      side: 'other',
      detect: (t) => {
        let s = 0;
        if (/\b(was|were|been|being)\s+(reported|announced|confirmed|seen|found|identified|expected|anticipated|widely)\b/i.test(t)) s += 0.7;
        if (/\bhas been\s+\w+ed\b/i.test(t)) s += 0.4;
        if (/\bare expected to\b/i.test(t)) s += 0.4;
        return Math.min(s, 1.5);
      },
    },
    // NEW — proper noun density (org acronyms, agencies, named entities)
    {
      id: 'o_proper_noun_density',
      name: 'Named-entity density',
      label: 'Agencies, named orgs, multi-cap entities',
      side: 'other',
      detect: (t) => {
        // Count capitalized agency/org-like tokens (USGS, NWS, FBI, NASA, …)
        const acronyms = (t.match(/\b[A-Z]{3,5}\b/g) || []).filter(a => !['THE','AND','FOR','BUT','YOU','ARE','TIL','NOT'].includes(a)).length;
        // Multi-word capitalized sequences ("Federal Reserve", "Justice Department")
        const orgs = (t.match(/\b(?:[A-Z][a-z]+\s+){1,3}(?:Department|Reserve|Service|Court|Committee|Court|Senate|Bureau|Agency|University|Council|Commission|Association|Foundation)\b/g) || []).length;
        let s = 0;
        if (acronyms >= 1) s += Math.min(acronyms * 0.35, 1.0);
        if (orgs >= 1) s += Math.min(orgs * 0.55, 1.2);
        return Math.min(s, 1.8);
      },
    },
    // NEW — API / technical docs voice
    {
      id: 'o_api_doc',
      name: 'API doc voice',
      label: '"Returns…", "Throws…", "Raises…", type-signature prose',
      side: 'other',
      detect: (t) => {
        let s = 0;
        if (/^\s*Returns\s+[a-z]/m.test(t)) s += 0.7;
        if (/\b(Throws|Raises)\s+[A-Z]\w+(Error|Exception)\b/.test(t)) s += 0.7;
        if (/\bO\(\w+\)\b/.test(t)) s += 0.5;
        if (/\b(int|str|bool|float|None|null|true|false|undefined)\b/.test(t) && /\b(returns|argument|parameter|callback|function)\b/i.test(t)) s += 0.4;
        if (/`\w[\w.()]*`/.test(t) && !/```/.test(t)) s += 0.3;
        return Math.min(s, 1.8);
      },
    },
    // NEW — humor/voice/self-deprecation casual patterns
    {
      id: 'o_voice_quirk',
      name: 'Voice quirks',
      label: '"not me ___", "tell me ___", "the [thing] is", asides',
      side: 'other',
      detect: (t) => {
        let s = 0;
        if (/\bnot me\s+\w+ing\b/i.test(t)) s += 0.6;
        if (/^tell me\b/im.test(t)) s += 0.5;
        if (/\bsir\b\s+[a-z]/i.test(t)) s += 0.5;
        if (/\b(dude|bro|y'?all|man)\b[,.\s]/i.test(t)) s += 0.4;
        if (/\bhonestly\b/i.test(t) && /\bidk\b|\bngl\b|\blol\b/i.test(t)) s += 0.4;
        if (/\banyway\b/i.test(t)) s += 0.3;
        if (/\bliterally\b/i.test(t)) s += 0.3;
        return Math.min(s, 1.6);
      },
    },
  ];
})();
