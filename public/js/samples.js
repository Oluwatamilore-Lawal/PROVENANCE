/* ============================================================
   INTERNAL LABELED CORPUS — 200 samples
   ----------------------------------------------------------
   70 gemini · 70 chatgpt · 60 other
   Each sample has split: 'train' | 'holdout' (70/30, deterministic).
   The classifier is tuned ONLY on the train split.
   The holdout split is reported as honest accuracy.

   Varieties included on purpose:
     - Classic formulaic LLM voice (old GPT-3.5 / early Gemini)
     - Modern terser LLM voice (less "Certainly!" / "Absolutely!")
     - Long-form outputs (>300 words) and short ones (<60 words)
     - System-prompted "respond plainly" style
     - News, technical docs, academic, casual, blogs, social,
       email, reviews, code review, other LLMs (Claude/Llama-ish)
   ============================================================ */

window.SAMPLES = [
  // ============================================================
  // GEMINI (70)
  // ============================================================
  { id: 'G-001', source: 'gemini', topic: 'tech', split: 'train', text: `Absolutely! Here's a breakdown of how blockchain works:

**Core concept:** A blockchain is essentially a distributed, append-only ledger.

**Key components:**

* **Blocks:** Containers holding transaction data.
* **Hashes:** Cryptographic fingerprints linking each block.
* **Consensus:** Rules that determine which version is "true".

In essence, it's a database that no single party controls. ✨` },

  { id: 'G-002', source: 'gemini', topic: 'cooking', split: 'train', text: `Great question! Here are the keys to a perfect risotto:

* **Use the right rice:** Arborio or Carnaroli.
* **Toast the rice:** A quick toast in butter adds depth.
* **Warm broth always:** Cold liquid shocks the rice.
* **Stir, but not constantly.**

**The finishing move:** Butter and Parmesan, off the heat.` },

  { id: 'G-003', source: 'gemini', topic: 'science', split: 'train', text: `Sure! Photosynthesis can be summarized as follows:

**The simple version:** Plants convert sunlight, water, and CO₂ into glucose and oxygen.

**Two main stages:**

1. **Light-dependent reactions** (in the thylakoids)
2. **The Calvin Cycle** (in the stroma)

In essence, it's the engine that powers nearly all life on Earth.` },

  { id: 'G-004', source: 'gemini', topic: 'career', split: 'train', text: `Here's a breakdown of how to negotiate effectively:

* **Do your research:** Use Glassdoor and Levels.fyi.
* **Anchor first:** Whoever names a number sets the frame.
* **Use ranges:** Signal flexibility while protecting your floor.

**Key takeaway:** Negotiation isn't confrontation — it's collaboration.` },

  { id: 'G-005', source: 'gemini', topic: 'travel', split: 'holdout', text: `Absolutely! Must-visit spots in Tokyo:

* **Shibuya Crossing:** The iconic scramble.
* **Senso-ji Temple:** Tokyo's oldest temple.
* **TeamLab Planets:** Immersive digital art.
* **Tsukiji Outer Market:** Breakfast sushi.

**Pro tip:** Get a Suica card on day one.` },

  { id: 'G-006', source: 'gemini', topic: 'health', split: 'train', text: `Great question! Here's a breakdown of exercise benefits:

**Physical:**
* Improved cardiovascular health
* Stronger bones and muscles
* Better sleep quality

**Mental:**
* Reduced anxiety
* Sharper focus
* Mood-regulating endorphins

**The bottom line:** Even 30 minutes a day makes a profound difference.` },

  { id: 'G-007', source: 'gemini', topic: 'finance', split: 'train', text: `Here's a breakdown of long-term investing principles:

* **Time in the market beats timing the market.**
* **Diversification reduces risk.**
* **Costs matter:** Low expense ratios compound.
* **Stay the course.**

**In essence:** Index funds, automatic contributions, and patience.` },

  { id: 'G-008', source: 'gemini', topic: 'coding', split: 'holdout', text: `Sure! Here's how Python list comprehensions work:

**Basic syntax:** \`[expression for item in iterable if condition]\`

**Examples:**

* **Squares:** \`[x**2 for x in range(10)]\`
* **Filter evens:** \`[x for x in nums if x % 2 == 0]\`
* **Nested:** \`[(x, y) for x in a for y in b]\`

**Key takeaway:** They're concise, readable, and fast.` },

  { id: 'G-009', source: 'gemini', topic: 'science', split: 'train', text: `Absolutely! Black holes form when massive stars collapse.

**Three main types:**

* **Stellar:** From collapsed massive stars.
* **Supermassive:** At galaxy centers.
* **Primordial:** Theoretical, from the early universe.

**Fun fact:** The event horizon isn't a physical surface. ✨` },

  { id: 'G-010', source: 'gemini', topic: 'cooking', split: 'train', text: `Here's a breakdown of perfect pour-over coffee:

* **Ratio:** 1:16 coffee to water.
* **Grind:** Medium-fine, like coarse sea salt.
* **Bloom:** Pour 2x coffee weight, wait 30 seconds.
* **Pour in stages:** Slow, controlled.

**Total time:** 3 to 4 minutes.` },

  { id: 'G-011', source: 'gemini', topic: 'career', split: 'train', text: `Great question! Powerful interview questions to ask:

* **"What does success look like at 6 months?"**
* **"What's the biggest challenge facing the team?"**
* **"How is feedback typically given here?"**

**Why these work:** They show you're already thinking like an employee.` },

  { id: 'G-012', source: 'gemini', topic: 'tech', split: 'holdout', text: `Sure! Here's the difference between ML and deep learning:

* **Machine learning** is the broader field.
* **Deep learning** uses neural networks with many layers.

**Key distinction:** Deep learning automates feature extraction.

In essence, all deep learning is machine learning, but not all ML is deep learning.` },

  { id: 'G-013', source: 'gemini', topic: 'productivity', split: 'train', text: `Absolutely! Here's a breakdown of the Pomodoro Technique:

**The basics:**

* **Work block:** 25 minutes of focused effort.
* **Short break:** 5 minutes to reset.
* **Long break:** 15-30 minutes after 4 cycles.

**Pro tip:** Use a physical timer. The tactile click signals "go time" to your brain. ⏰` },

  { id: 'G-014', source: 'gemini', topic: 'pets', split: 'train', text: `Great question! Here are tips for training a puppy:

* **Start early:** 8-12 weeks is the prime window.
* **Keep sessions short:** 5-10 minutes, multiple times a day.
* **Use high-value treats:** Tiny pieces of chicken or cheese.
* **Be consistent:** One word per command, every time.

**Key takeaway:** Reward what you want; ignore (don't punish) what you don't. 🐶` },

  { id: 'G-015', source: 'gemini', topic: 'music', split: 'holdout', text: `Sure! Here's a breakdown of music theory basics:

**The building blocks:**

* **Notes:** The 12 pitches of the chromatic scale.
* **Scales:** Patterns of those pitches (major, minor, modes).
* **Chords:** Stacked notes that create harmony.
* **Rhythm:** How notes are organized in time.

**In essence:** Theory is just a vocabulary for what your ear already knows.` },

  { id: 'G-016', source: 'gemini', topic: 'environment', split: 'train', text: `Here's a breakdown of practical climate actions:

**High-impact:**

* **Reduce flying:** One round-trip flight ≈ a year of driving emissions.
* **Eat less beef:** Beef has 10x the footprint of chicken.
* **Improve home efficiency:** Insulation, heat pumps.

**Lower-impact (but still good):**
* Recycling, reusable bags

**The bottom line:** Focus on the big four — flights, beef, cars, and home energy.` },

  { id: 'G-017', source: 'gemini', topic: 'education', split: 'train', text: `Absolutely! Here's a breakdown of effective study techniques:

* **Active recall:** Test yourself, don't just re-read.
* **Spaced repetition:** Review at increasing intervals.
* **Interleaving:** Mix different topics in one session.
* **The Feynman technique:** Explain it simply, like to a child.

**Key takeaway:** Learning happens at retrieval, not at exposure. ✨` },

  { id: 'G-018', source: 'gemini', topic: 'sports', split: 'holdout', text: `Great question! Here are the keys to a faster 5K:

* **Run easy 80% of the time.**
* **Add one tempo run per week.**
* **Add one interval workout per week.**
* **Long run on weekends.**

**Pro tip:** The biggest gains come from consistency, not intensity.` },

  { id: 'G-019', source: 'gemini', topic: 'communication', split: 'train', text: `Sure! Here's a breakdown of giving better feedback:

**The SBI framework:**

* **Situation:** When/where it happened.
* **Behavior:** What specifically you observed.
* **Impact:** The effect it had.

**In essence:** Be specific, be timely, and focus on behavior — not character.` },

  { id: 'G-020', source: 'gemini', topic: 'finance', split: 'train', text: `Absolutely! Here's a breakdown of building an emergency fund:

* **Target:** 3-6 months of essential expenses.
* **Where to keep it:** A high-yield savings account.
* **How to build it:** Automate small transfers each payday.

**Key takeaway:** The fund's job isn't to grow — it's to be there. 💰` },

  // Modern Gemini — less formulaic but still bullet/bold heavy
  { id: 'G-021', source: 'gemini', topic: 'tech', split: 'train', text: `Here's a quick rundown of what HTTP/3 changes:

* **Transport:** Uses QUIC over UDP instead of TCP.
* **Head-of-line blocking:** Gone — independent streams.
* **Connection setup:** Faster (0-RTT for repeat visits).
* **Encryption:** Built in, not bolted on.

**The big win:** Better performance on flaky mobile networks.` },

  { id: 'G-022', source: 'gemini', topic: 'health', split: 'train', text: `**Quick answer:** Sleep is when your brain consolidates memories.

**What happens during sleep:**

* **NREM stages:** Body repair, immune function, growth hormone release.
* **REM:** Dreaming, emotional processing, memory consolidation.
* **Cycles:** ~90 minutes each, 4-6 per night.

**Bottom line:** Skipping sleep tanks both mood and learning.` },

  { id: 'G-023', source: 'gemini', topic: 'travel', split: 'holdout', text: `Here's a breakdown of essential items for a backpacking trip:

* **Pack:** 40-50L, well-fitted, hip-loaded.
* **Layers:** Base, mid, shell — avoid cotton.
* **Sleep system:** Bag + pad rated for the temperature.
* **Cookware:** Lightweight stove, single pot.
* **Navigation:** Map + compass + GPS app.

**Pro tip:** Weigh everything. Grams add up to pounds. 🎒` },

  { id: 'G-024', source: 'gemini', topic: 'coding', split: 'train', text: `Sure! Here's the difference between \`let\` and \`const\` in JavaScript:

* **\`let\`:** Block-scoped, reassignable.
* **\`const\`:** Block-scoped, cannot be reassigned (but contents of objects/arrays can still change).

**Rule of thumb:** Default to \`const\`, switch to \`let\` only when you need to reassign.` },

  { id: 'G-025', source: 'gemini', topic: 'productivity', split: 'train', text: `Great question! Here are the keys to an effective morning routine:

* **Wake at a consistent time:** Including weekends.
* **Get sunlight early:** Within 30 minutes of waking.
* **Move:** Even 5 minutes of stretching helps.
* **Hydrate:** Glass of water before coffee.

**The bottom line:** Routines beat willpower.` },

  { id: 'G-026', source: 'gemini', topic: 'science', split: 'holdout', text: `Here's a breakdown of how mRNA vaccines work:

* **Step 1:** mRNA enters cells.
* **Step 2:** Cells read the mRNA and produce a harmless viral protein.
* **Step 3:** Immune system sees the protein, learns to recognize it.
* **Step 4:** mRNA breaks down within days.

**In essence:** They're instructions, not infections.` },

  { id: 'G-027', source: 'gemini', topic: 'pets', split: 'train', text: `Absolutely! Here's a breakdown of cat body language:

* **Tail up:** Friendly, confident.
* **Tail twitching:** Mildly annoyed.
* **Slow blink:** "I trust you."
* **Ears back:** Stressed or scared.
* **Belly up:** Trust display — NOT an invitation to rub the belly.

**Key takeaway:** Cats are subtle. Watch tail and ears, not just face. 🐱` },

  { id: 'G-028', source: 'gemini', topic: 'finance', split: 'train', text: `Here's a breakdown of the FIRE movement (Financial Independence, Retire Early):

* **Lean FIRE:** Modest lifestyle, lower nest egg needed.
* **Fat FIRE:** Higher spending, larger portfolio.
* **Coast FIRE:** Stop saving, let compounding do the rest.
* **Barista FIRE:** Part-time work covers expenses.

**The math:** 25x annual expenses = a typical FIRE number (4% rule).` },

  { id: 'G-029', source: 'gemini', topic: 'communication', split: 'holdout', text: `Sure! Here's how to write a clear Slack message:

* **One topic per message.**
* **Lead with the ask:** "Need your review on X by EOD."
* **Threads for follow-ups.**
* **Avoid "you up?":** Just send the actual question.

**Pro tip:** Read it back as your reader. If it takes more than 10 seconds to parse, rewrite it.` },

  { id: 'G-030', source: 'gemini', topic: 'tech', split: 'train', text: `Great question! Here's a breakdown of what a database index does:

* **Purpose:** Speeds up lookups by maintaining a sorted reference.
* **Cost:** Slower writes (the index has to be updated too).
* **B-tree vs hash:** B-tree for ranges, hash for exact matches.

**In essence:** Indexes trade write speed for read speed. Use them on columns you query, not columns you only update.` },

  { id: 'G-031', source: 'gemini', topic: 'cooking', split: 'train', text: `Here's a breakdown of how to season cast iron:

* **Strip:** Scrub off any old buildup.
* **Coat:** Thin layer of high-smoke-point oil.
* **Bake:** Inverted, 450°F, 1 hour.
* **Cool:** In the oven.
* **Repeat:** 3-4 cycles for a strong starting layer.

**Pro tip:** Cook with it. Bacon and eggs build the patina faster than any seasoning ritual.` },

  { id: 'G-032', source: 'gemini', topic: 'education', split: 'holdout', text: `Absolutely! Here's a breakdown of how to take effective notes:

* **Don't transcribe:** Summarize in your own words.
* **Use structure:** Cornell method, mind maps, outline format.
* **Review within 24 hours:** Cuts forgetting in half.
* **Test yourself:** Cover the notes, recite what you remember.

**Key takeaway:** Notes are a thinking tool, not a recording.` },

  { id: 'G-033', source: 'gemini', topic: 'environment', split: 'train', text: `Here's a breakdown of how composting works:

* **Greens:** Nitrogen-rich (food scraps, grass clippings).
* **Browns:** Carbon-rich (leaves, cardboard, sawdust).
* **Ratio:** Roughly 3:1 browns to greens.
* **Water + air:** Keep it moist like a wrung sponge, turn weekly.

**Bottom line:** In 2-3 months you get soil. 🌱` },

  { id: 'G-034', source: 'gemini', topic: 'music', split: 'train', text: `Great question! Here's the difference between major and minor keys:

* **Major:** Built on a major scale (W-W-H-W-W-W-H). Often perceived as "happy."
* **Minor:** Built on a minor scale (W-H-W-W-H-W-W). Often perceived as "sad" or "serious."

**In essence:** The third note of the scale — major or minor — defines the mood.` },

  { id: 'G-035', source: 'gemini', topic: 'sports', split: 'holdout', text: `Sure! Here's a breakdown of why warming up matters:

* **Raises core temperature:** Muscles work better warm.
* **Activates the nervous system:** Faster reaction times.
* **Lubricates joints:** Synovial fluid flows better.
* **Prevents injury:** Cold muscles tear more easily.

**Pro tip:** 5-10 minutes of dynamic movement beats static stretching pre-workout.` },

  { id: 'G-036', source: 'gemini', topic: 'tech', split: 'train', text: `**TL;DR:** A VPN routes your traffic through an encrypted tunnel to a server you trust.

**What it does:**

* **Hides your IP from the sites you visit.**
* **Encrypts traffic on untrusted networks (coffee shop WiFi).**
* **Lets you appear in a different country.**

**What it doesn't do:** Make you anonymous. The VPN provider still sees everything.` },

  { id: 'G-037', source: 'gemini', topic: 'cooking', split: 'train', text: `Here's a breakdown of how to fry an egg three ways:

* **Sunny side up:** Low heat, no flip, cover briefly to set the white.
* **Over easy:** Sunny side up, then flip for 10 seconds.
* **Over hard:** Flip and cook until yolk is solid.

**Key tip:** Butter foaming = pan is ready. Smoking = too hot. 🍳` },

  { id: 'G-038', source: 'gemini', topic: 'career', split: 'holdout', text: `Absolutely! Here's a breakdown of how to write a strong resume bullet:

* **Action verb first:** Built, shipped, led, reduced.
* **Quantify:** "Cut latency 40%" beats "improved performance."
* **Outcome, not task:** What changed because you did it?

**Bottom line:** Each bullet should pass the "so what?" test.` },

  { id: 'G-039', source: 'gemini', topic: 'science', split: 'train', text: `Great question! Here's a breakdown of why the sky is blue:

* **Sunlight contains all colors.**
* **Air molecules scatter shorter wavelengths (blue) more than longer ones (red).**
* **We see scattered blue light from every direction.**

**Fun fact:** Sunsets look red because the light travels through more atmosphere, scattering out most of the blue. ✨` },

  { id: 'G-040', source: 'gemini', topic: 'productivity', split: 'train', text: `Sure! Here's the difference between urgent and important tasks:

* **Urgent:** Demands immediate attention (calls, deadlines).
* **Important:** Contributes to long-term goals.

**The Eisenhower Matrix:**

* **Urgent + important:** Do now.
* **Important, not urgent:** Schedule.
* **Urgent, not important:** Delegate.
* **Neither:** Drop.

**Key takeaway:** Most people overspend in urgent and underspend in important.` },

  // More Gemini — diverse topics + a few longer-form
  { id: 'G-041', source: 'gemini', topic: 'history', split: 'holdout', text: `Here's a breakdown of why the Roman Empire fell:

* **Economic strain:** Constant warfare drained the treasury.
* **Overexpansion:** Frontiers too large to defend.
* **Political instability:** 50+ emperors in 75 years (Crisis of the Third Century).
* **Migration pressure:** Goths, Vandals, Huns pressing in.

**Key takeaway:** It wasn't one cause — it was slow erosion across many fronts.` },

  { id: 'G-042', source: 'gemini', topic: 'art', split: 'train', text: `Absolutely! Here's a breakdown of color theory for beginners:

* **Primary colors:** Red, blue, yellow — can't be made from other colors.
* **Secondary:** Mixed from two primaries (orange, green, purple).
* **Complementary pairs:** Sit opposite on the color wheel and pop next to each other.
* **Analogous:** Sit next to each other and feel harmonious.

**Pro tip:** Limit your palette to 3-4 colors per piece. Restraint reads as confidence.` },

  { id: 'G-043', source: 'gemini', topic: 'tech', split: 'train', text: `Great question! Here's a breakdown of REST vs GraphQL:

**REST:**
* Multiple endpoints
* Server defines response shape
* Easy to cache
* Mature tooling

**GraphQL:**
* Single endpoint
* Client requests exactly the fields it needs
* Reduces over-fetching
* Steeper learning curve

**Key takeaway:** REST for simple APIs, GraphQL when clients need flexibility.` },

  { id: 'G-044', source: 'gemini', topic: 'health', split: 'holdout', text: `Here's a breakdown of how to read a nutrition label:

* **Serving size:** Everything below scales to THIS amount.
* **Calories:** Per serving, not per container.
* **% Daily Value:** 5% or less is low, 20% or more is high.
* **Added sugars:** Different from naturally occurring sugars — watch this one.

**Pro tip:** Ingredients are listed by weight. If sugar is in the top three, it's a sugar product.` },

  { id: 'G-045', source: 'gemini', topic: 'communication', split: 'train', text: `Sure! Here's how to handle disagreement professionally:

* **Listen fully before responding.**
* **Restate their position:** "So you're saying X — is that right?"
* **Find the shared goal.**
* **Disagree with the idea, not the person.**

**In essence:** The goal isn't to win — it's to reach a better answer together.` },

  { id: 'G-046', source: 'gemini', topic: 'pets', split: 'train', text: `Absolutely! Here's a breakdown of how often to feed common pets:

* **Adult dogs:** Twice daily (morning + evening).
* **Puppies:** 3-4 times daily until ~6 months.
* **Adult cats:** Twice daily or free-feed (controlled portions).
* **Aquarium fish:** Once daily, only what they finish in 2 minutes.

**Key takeaway:** Overfeeding is the most common pet-care mistake. 🐾` },

  { id: 'G-047', source: 'gemini', topic: 'finance', split: 'holdout', text: `Great question! Here's a breakdown of credit card basics:

* **APR:** Annual rate charged on unpaid balance — only matters if you carry a balance.
* **Grace period:** Typically 21+ days. Pay in full within it and pay no interest.
* **Credit utilization:** Keep below 30% of your limit.
* **Rewards:** Worth it only if you pay in full every month.

**Bottom line:** Used right, cards are a free loan plus rewards. Used wrong, they're predatory.` },

  { id: 'G-048', source: 'gemini', topic: 'tech', split: 'train', text: `Here's a breakdown of how DNS works:

* **You type a domain.**
* **Your machine asks a resolver.**
* **Resolver walks the DNS tree: root → TLD → authoritative nameserver.**
* **Returns the IP, which gets cached.**

**Key takeaway:** DNS is the internet's phonebook, and most of it is cached.` },

  { id: 'G-049', source: 'gemini', topic: 'cooking', split: 'train', text: `Sure! Here's a breakdown of how to caramelize onions:

* **Slice thinly and evenly.**
* **Low heat, butter or oil.**
* **Stir occasionally — not constantly.**
* **45-60 minutes for real caramelization.**

**Heads up:** Anything faster than 30 minutes isn't really caramelized — it's just browned. Worth the wait. 🧅` },

  { id: 'G-050', source: 'gemini', topic: 'science', split: 'holdout', text: `Absolutely! Here's a breakdown of how vaccines train the immune system:

* **Step 1:** Vaccine introduces a harmless piece of the pathogen.
* **Step 2:** Immune system mounts a response and remembers it.
* **Step 3:** If the real pathogen shows up, the response is faster and stronger.

**In essence:** A controlled dress rehearsal for the immune system.` },

  // 20 more Gemini-style for more coverage
  { id: 'G-051', source: 'gemini', topic: 'tech', split: 'train', text: `Here's a quick breakdown of Docker vs virtual machines:

* **VM:** Full OS, hypervisor-managed, heavy (GB-scale).
* **Docker:** Shares host kernel, container-managed, light (MB-scale).
* **Boot time:** VMs in minutes, containers in seconds.

**Bottom line:** Use VMs for OS isolation. Use Docker for application isolation.` },

  { id: 'G-052', source: 'gemini', topic: 'health', split: 'train', text: `Great question! Here are the keys to better posture:

* **Screen at eye level.**
* **Feet flat on the floor.**
* **Lower back supported.**
* **Move every 30 minutes.**

**Pro tip:** The best posture is the next posture. Your body wasn't designed to hold any one position for hours.` },

  { id: 'G-053', source: 'gemini', topic: 'travel', split: 'holdout', text: `Sure! Here's a breakdown of how to pack light:

* **One bag, carry-on only.**
* **Pack outfits, not items.**
* **Roll, don't fold.**
* **Wear the heaviest things on the plane.**

**Key takeaway:** You'll wear about 60% of what you pack. Pack accordingly. ✈️` },

  { id: 'G-054', source: 'gemini', topic: 'coding', split: 'train', text: `Absolutely! Here's a breakdown of what \`async/await\` does in JavaScript:

* **\`async\`:** Marks a function as returning a Promise.
* **\`await\`:** Pauses execution until the Promise resolves.
* **Together:** Lets you write asynchronous code that reads like synchronous code.

**In essence:** Syntactic sugar over \`.then()\` chains.` },

  { id: 'G-055', source: 'gemini', topic: 'productivity', split: 'train', text: `Here's a breakdown of effective email management:

* **Inbox zero is a process, not a state.**
* **Touch each email once: reply, delete, archive, or schedule.**
* **Use filters aggressively for newsletters.**
* **Check on a schedule, not continuously.**

**Pro tip:** Most "urgent" emails wait 4 hours just fine.` },

  { id: 'G-056', source: 'gemini', topic: 'pets', split: 'holdout', text: `Great question! Here are signs your dog is stressed:

* **Yawning when not tired.**
* **Lip licking outside of meals.**
* **Whale eye (showing the whites).**
* **Tucked tail, lowered body.**

**Key takeaway:** Watch for clusters. Any one sign alone might just be a yawn. 🐕` },

  { id: 'G-057', source: 'gemini', topic: 'education', split: 'train', text: `Sure! Here's a breakdown of the Feynman Technique:

* **Step 1:** Pick a concept.
* **Step 2:** Explain it as if teaching a child.
* **Step 3:** Identify gaps where you struggled.
* **Step 4:** Go back to the source for the gaps. Repeat.

**In essence:** If you can't explain it simply, you don't understand it yet.` },

  { id: 'G-058', source: 'gemini', topic: 'finance', split: 'train', text: `Absolutely! Here's a breakdown of the 50/30/20 budget rule:

* **50% needs:** Rent, groceries, utilities, insurance, transit.
* **30% wants:** Dining out, streaming, hobbies, travel.
* **20% savings/debt:** Emergency fund, retirement, paying down debt.

**Pro tip:** Adjust to your reality. In high-cost cities, 50/30/20 might be 65/15/20.` },

  { id: 'G-059', source: 'gemini', topic: 'sports', split: 'holdout', text: `Here's a breakdown of how to start strength training:

* **Start with compound lifts:** Squat, deadlift, bench, row, overhead press.
* **Use light weight first:** Form before load.
* **3 sets of 5-8 reps.**
* **2-3 sessions per week.**

**Key takeaway:** Linear progression — add a small amount each session — works for at least a year.` },

  { id: 'G-060', source: 'gemini', topic: 'communication', split: 'train', text: `Great question! Here's a breakdown of active listening:

* **Put the phone down.**
* **Make eye contact.**
* **Reflect back what you heard.**
* **Ask clarifying questions before reacting.**

**Bottom line:** Most people listen to reply. Active listening means listening to understand.` },

  { id: 'G-061', source: 'gemini', topic: 'tech', split: 'train', text: `Sure! Here's how OAuth works in plain terms:

* **You want to log into App B using your App A account.**
* **App B sends you to App A to authorize it.**
* **App A asks if you're okay sharing access.**
* **If yes, App A gives App B a token.**
* **App B uses the token instead of your password.**

**Key takeaway:** OAuth is about delegated access, not authentication. Your password never leaves App A.` },

  { id: 'G-062', source: 'gemini', topic: 'environment', split: 'holdout', text: `Absolutely! Here's a breakdown of why bees matter:

* **Pollinate 1/3 of food crops:** Apples, almonds, blueberries, coffee.
* **Support biodiversity.**
* **Generate $15B+ in US agricultural value annually.**

**Pro tip:** Plant native flowering species. Lawns are pollinator deserts. 🐝` },

  { id: 'G-063', source: 'gemini', topic: 'art', split: 'train', text: `Here's a breakdown of how to compose a stronger photo:

* **Rule of thirds:** Put the subject off-center.
* **Leading lines:** Use roads, fences, light to guide the eye.
* **Foreground interest:** Adds depth.
* **Negative space:** Lets the subject breathe.

**Key takeaway:** Strong composition makes an average subject look intentional.` },

  { id: 'G-064', source: 'gemini', topic: 'history', split: 'train', text: `Great question! Here's a breakdown of why World War I started:

* **Alliance entanglements:** A small conflict pulled in big powers.
* **Militarism:** Arms races had primed Europe for war.
* **Nationalism:** Tensions across borders, especially the Balkans.
* **The spark:** Assassination of Archduke Franz Ferdinand, June 1914.

**In essence:** The kindling was years old. The match was one bullet.` },

  { id: 'G-065', source: 'gemini', topic: 'music', split: 'holdout', text: `Sure! Here's a breakdown of common chord progressions:

* **I-V-vi-IV:** The "pop song" progression (in C: C-G-Am-F).
* **ii-V-I:** The jazz workhorse.
* **I-IV-V:** The classic blues/rock progression.
* **vi-IV-I-V:** The "sad pop" progression.

**Bottom line:** Most popular music sits on a handful of progressions. The voice, lyric, and groove make them feel different.` },

  { id: 'G-066', source: 'gemini', topic: 'cooking', split: 'train', text: `Absolutely! Here's a breakdown of how to fix oversalted food:

* **Add acid:** Lemon juice or vinegar balances perceived saltiness.
* **Add fat:** Butter or oil rounds the flavor.
* **Add bulk:** More unsalted base (rice, potato, vegetables).
* **Dilute:** Splash of stock or water (for soups/sauces).

**Key takeaway:** You can't remove salt, but you can rebalance around it.` },

  { id: 'G-067', source: 'gemini', topic: 'tech', split: 'train', text: `Here's a breakdown of public key cryptography:

* **Two keys:** Public (share freely) + private (keep secret).
* **Encrypt with public, decrypt with private:** Sender uses recipient's public key.
* **Sign with private, verify with public:** Proves a message came from you.

**In essence:** It solves the key-exchange problem that haunted classical crypto.` },

  { id: 'G-068', source: 'gemini', topic: 'health', split: 'holdout', text: `Great question! Here are key sleep hygiene tips:

* **Consistent sleep/wake time.**
* **Cool room (60-67°F).**
* **No screens 30 minutes before bed.**
* **Caffeine cutoff by early afternoon.**
* **Bed is for sleep — not work, not scrolling.**

**Pro tip:** Sunlight in the morning is the single biggest lever for nighttime sleep quality.` },

  { id: 'G-069', source: 'gemini', topic: 'productivity', split: 'train', text: `Sure! Here's a breakdown of time-blocking:

* **Plan tomorrow tonight.**
* **Assign tasks to specific blocks of time.**
* **Group similar tasks (batching).**
* **Leave buffer between blocks — things run over.**

**Key takeaway:** Time-blocking turns a to-do list into a calendar. Reality scopes ambition.` },

  { id: 'G-070', source: 'gemini', topic: 'finance', split: 'train', text: `Absolutely! Here's a breakdown of index funds:

* **What:** Funds that track a market index (S&P 500, total market, etc.).
* **Why:** Diversified, low-cost, beats most active managers long-term.
* **How:** Buy through a brokerage. VTI, VOO, SCHB are common picks.

**Bottom line:** Boring is the point. Boring compounds. 💰` },

  // ============================================================
  // CHATGPT (70)
  // ============================================================
  { id: 'C-001', source: 'chatgpt', topic: 'tech', split: 'train', text: `Certainly! Blockchain is a fascinating technology that has fundamentally reshaped how we think about digital trust. At its core, a blockchain is a distributed ledger — a continuously growing list of records, called blocks, that are linked using cryptography. It's important to note that what makes blockchain particularly powerful is its decentralized nature; no single entity controls the entire network. While there are many different implementations, they all share this fundamental property of creating an immutable record. I hope this helps clarify the concept!` },

  { id: 'C-002', source: 'chatgpt', topic: 'cooking', split: 'train', text: `Crafting the perfect risotto is something of an art form — a delicate dance between technique and intuition. The journey begins with selecting the right rice; arborio is the classic choice, though carnaroli offers a slightly more forgiving texture. It's worth noting that the traditional method involves toasting the rice briefly in butter before introducing warm stock, ladle by patient ladle. The key lies in the gradual release of starch, which creates that signature creamy consistency without the need for added cream.` },

  { id: 'C-003', source: 'chatgpt', topic: 'science', split: 'train', text: `Photosynthesis is one of the most pivotal processes in the natural world — quite literally the engine that powers life as we know it. In essence, plants harness light energy to convert carbon dioxide and water into glucose and oxygen. It's important to note that this elegant process unfolds in two interconnected stages. While the chemistry is complex, the underlying principle is beautifully simple: sunlight becomes food. I hope this gives you a clearer picture!` },

  { id: 'C-004', source: 'chatgpt', topic: 'career', split: 'train', text: `Negotiating a salary can feel daunting, but it's a skill that pays dividends throughout your career — quite literally. The first step is research; understanding the market rate for your role gives you a robust foundation. It's worth noting that the candidate who states a number first often anchors the conversation. While many people fear negotiating will cost them the offer, employers generally expect it. The key is to approach the conversation as a collaborative dialogue.` },

  { id: 'C-005', source: 'chatgpt', topic: 'travel', split: 'holdout', text: `Tokyo is a city of fascinating contrasts — a place where ancient tradition and hyper-modern innovation coexist in remarkable harmony. From the serene grounds of Senso-ji to the kinetic energy of Shibuya crossing, the city offers an extraordinary tapestry of experiences. It's important to note that Tokyo rewards travelers who venture beyond the obvious. While it can feel overwhelming at first, the city's exceptional public transportation makes navigating it surprisingly seamless.` },

  { id: 'C-006', source: 'chatgpt', topic: 'health', split: 'train', text: `Regular exercise is one of the most powerful interventions available for both physical and mental wellbeing. While the cardiovascular benefits are widely understood, the cognitive and emotional impacts are equally pivotal. It's important to note that even modest amounts of movement — a brisk walk, a few flights of stairs — can meaningfully improve mood and stress resilience. The research consistently underscores that consistency matters far more than intensity. I hope this helps illustrate why the experts are so emphatic.` },

  { id: 'C-007', source: 'chatgpt', topic: 'finance', split: 'train', text: `Long-term investing is, in many ways, an exercise in temperament rather than intellect. The principles are deceptively simple — diversify broadly, keep costs low, and stay the course — but the discipline required to follow them is what separates successful investors. It's worth noting that the most damaging mistakes are usually emotional rather than analytical. While the markets will inevitably fluctuate, a robust investment plan can help you navigate these waters.` },

  { id: 'C-008', source: 'chatgpt', topic: 'coding', split: 'holdout', text: `List comprehensions are one of Python's most elegant features — a concise way to construct lists that's both more readable and often more performant than traditional loops. The basic syntax follows a simple pattern: an expression, followed by one or more for clauses, with optional conditional logic. It's important to note that while list comprehensions can dramatically improve clarity, they can also become unwieldy when overused. I hope this clarifies how to leverage them effectively!` },

  { id: 'C-009', source: 'chatgpt', topic: 'science', split: 'train', text: `Black holes are among the most extraordinary objects in the cosmos — regions of spacetime where gravity is so intense that nothing, not even light, can escape. They form through several mechanisms, but the most well-understood pathway involves the gravitational collapse of massive stars. It's worth noting that the boundary, known as the event horizon, isn't a physical surface but rather a mathematical threshold. While they remain enigmatic, our understanding has been transformed in recent years.` },

  { id: 'C-010', source: 'chatgpt', topic: 'cooking', split: 'train', text: `The perfect pour-over coffee is a study in patient precision — a brewing method that rewards attention to detail with remarkable clarity of flavor. It's important to note that the variables matter: the grind size, the water temperature, the pour rate, and the bloom all contribute to the final cup. While there are many schools of thought, most enthusiasts agree on a ratio of roughly one part coffee to sixteen parts water by weight. The bloom phase is particularly pivotal.` },

  { id: 'C-011', source: 'chatgpt', topic: 'career', split: 'train', text: `The questions you ask in an interview can be just as revealing as the answers you give. Thoughtful questions signal genuine curiosity and a strategic mindset — qualities that hiring managers consistently value. It's worth noting that the strongest candidates tend to ask about culture, growth, and the specific challenges the team is currently navigating. While it's tempting to prepare a list of generic questions, the most memorable conversations emerge when you tailor your inquiries. I hope this gives you a useful framework!` },

  { id: 'C-012', source: 'chatgpt', topic: 'tech', split: 'holdout', text: `Machine learning and deep learning are often used interchangeably, but it's important to note that they aren't quite the same thing. Machine learning is the broader discipline — a family of techniques that allow systems to learn patterns from data. Deep learning, by contrast, is a particular approach within that family, one that leverages neural networks with many layers. While deep learning has driven many of the recent breakthroughs, classical machine learning remains pivotal for a vast range of applications.` },

  { id: 'C-013', source: 'chatgpt', topic: 'productivity', split: 'train', text: `Of course! The Pomodoro Technique is a remarkably effective approach to managing attention in our deeply distracted age. The premise is elegantly simple — work in focused intervals of twenty-five minutes, followed by short breaks. It's worth noting that the technique's true power lies not in the timing itself, but in the way it externalizes self-discipline. While it won't suit every working style, many find that it transforms how they relate to their own focus. Let me know if you'd like to explore variations!` },

  { id: 'C-014', source: 'chatgpt', topic: 'pets', split: 'train', text: `Training a puppy is one of those endeavors that's far more rewarding than it initially appears — a process that shapes not just the dog's behavior, but the relationship itself. It's important to note that the first few months are particularly pivotal; this is the window when puppies are most receptive to new experiences. While consistency is essential, patience is equally vital. The most successful trainers tend to approach the work as a collaborative dialogue rather than a contest of wills.` },

  { id: 'C-015', source: 'chatgpt', topic: 'music', split: 'holdout', text: `Music theory is, in many ways, an attempt to articulate something that we already feel intuitively — the underlying logic of why certain combinations of sounds move us. It's worth noting that the system we typically learn is just one tradition among many; different cultures have developed remarkably diverse frameworks. While the notation can feel intimidating at first, the underlying concepts are surprisingly intuitive. I hope this offers a useful starting point for your exploration!` },

  { id: 'C-016', source: 'chatgpt', topic: 'environment', split: 'train', text: `Climate change is, without question, one of the most pivotal challenges of our time — a problem that demands action across every level of society. It's important to note that individual choices, while meaningful, are not a substitute for systemic change. While reducing personal emissions matters, the most powerful actions tend to be collective: voting, organizing, and advocating for policy. The research consistently underscores that the next decade will be particularly decisive.` },

  { id: 'C-017', source: 'chatgpt', topic: 'education', split: 'train', text: `Effective studying is, perhaps surprisingly, more about technique than time. The research in cognitive science has revealed a fascinating gap between what feels productive and what actually produces learning. It's worth noting that the most effective methods — active recall, spaced repetition, interleaving — often feel more difficult than passive re-reading. While this productive struggle can be uncomfortable, it's precisely what builds durable memory. I hope this proves useful as you refine your approach!` },

  { id: 'C-018', source: 'chatgpt', topic: 'sports', split: 'holdout', text: `Improving your 5K time is a wonderful goal — one that rewards patience and intelligent training rather than sheer effort. It's important to note that most runners undermine themselves by running too hard on easy days. While it feels counterintuitive, the foundation of speed is built through volume at conversational pace. The body adapts to consistent stimulus far better than to occasional heroics. I hope this helps reframe how you approach your training!` },

  { id: 'C-019', source: 'chatgpt', topic: 'communication', split: 'train', text: `Giving effective feedback is something of an art — a balance between honesty and care that takes genuine practice to navigate well. It's worth noting that most well-intentioned feedback fails not because of what's said, but because of when and how. While the content matters, the framing is often more pivotal. The most effective feedback tends to be specific, timely, and focused on behavior rather than character.` },

  { id: 'C-020', source: 'chatgpt', topic: 'finance', split: 'train', text: `Building an emergency fund is, perhaps, the single most foundational step in personal finance — the bedrock upon which everything else is constructed. It's important to note that the fund's purpose isn't growth; it's stability. While the conventional wisdom suggests three to six months of expenses, the right number depends on the volatility of your income. I hope this helps frame the decision in a useful way!` },

  // Modern ChatGPT — less flowery, but still markers
  { id: 'C-021', source: 'chatgpt', topic: 'tech', split: 'train', text: `HTTP/3 represents a meaningful shift in how the web moves data — abandoning TCP in favor of QUIC, a transport protocol built on UDP. It's worth noting that the change addresses problems that have lingered for decades, particularly head-of-line blocking and slow connection setup. While the underlying mechanics are complex, the practical effect for users is faster page loads, especially on mobile networks. The transition is gradual, but the trajectory seems increasingly clear.` },

  { id: 'C-022', source: 'chatgpt', topic: 'health', split: 'train', text: `Sleep is, in many ways, the most underrated pillar of health — a process during which the brain consolidates memories, the immune system recalibrates, and tissues repair themselves. It's important to note that the popular notion of "catching up" on sleep is largely a myth; the deficit accumulates in ways that aren't fully recovered by a long weekend. While individual needs vary, the consistent recommendation of seven to nine hours reflects robust research. I hope this helps emphasize why sleep deserves prioritization.` },

  { id: 'C-023', source: 'chatgpt', topic: 'travel', split: 'holdout', text: `Backpacking, particularly in remote terrain, is an exercise in thoughtful preparation — every gram you carry matters, but so does every item you neglected to pack. It's worth noting that the most experienced backpackers tend to err on the side of less, having learned that comfort items often go unused. While the gear lists can feel overwhelming, the underlying philosophy is simple: bring what you'll truly need, and leave the rest.` },

  { id: 'C-024', source: 'chatgpt', topic: 'coding', split: 'train', text: `The distinction between \`let\` and \`const\` in JavaScript reflects a broader principle in modern programming — preferring immutability where possible. It's important to note that \`const\` doesn't make a value truly immutable; it merely prevents reassignment of the binding itself. While the contents of an object declared with \`const\` can still be modified, the variable cannot be pointed to a different object. The convention of defaulting to \`const\` is a small but meaningful nudge toward safer code.` },

  { id: 'C-025', source: 'chatgpt', topic: 'productivity', split: 'train', text: `Morning routines, when well-constructed, can serve as a kind of behavioral anchor for the entire day. It's worth noting that the specific contents of the routine matter less than the consistency with which it's performed. While the productivity literature is full of elaborate prescriptions, the underlying principle is simple: a stable start tends to produce a stable day. The research on sunlight exposure, in particular, has proven surprisingly robust.` },

  { id: 'C-026', source: 'chatgpt', topic: 'science', split: 'holdout', text: `mRNA vaccines represent a fundamentally different approach to immunization — one that delivers instructions rather than a weakened pathogen. It's important to note that the technology, while seemingly novel, has been in development for decades. While the rapid deployment during the pandemic gave the impression of overnight invention, it was in fact the culmination of years of foundational research. The implications extend far beyond infectious disease, with promising applications in cancer treatment.` },

  { id: 'C-027', source: 'chatgpt', topic: 'pets', split: 'train', text: `Reading a cat's body language is something of an acquired skill — these animals communicate primarily through subtle shifts in posture, tail position, and ear orientation. It's worth noting that the most common misinterpretation involves the belly display, which is typically a trust signal rather than an invitation for contact. While dogs broadcast their feelings rather openly, cats expect their humans to pay closer attention. The reward for that attention is a richer relationship.` },

  { id: 'C-028', source: 'chatgpt', topic: 'finance', split: 'train', text: `The FIRE movement — Financial Independence, Retire Early — has evolved into a remarkably diverse ecosystem of approaches, each adapted to different lifestyles and priorities. It's important to note that the underlying mathematics is consistent across variants; what differs is the spending assumption. While the more aggressive interpretations require significant sacrifice during the accumulation phase, the core insight is genuinely powerful: time is the variable you can buy back. I hope this helps frame the concept.` },

  { id: 'C-029', source: 'chatgpt', topic: 'communication', split: 'holdout', text: `Writing clearly in asynchronous channels like Slack is a surprisingly underappreciated skill — one that meaningfully shapes how others perceive your competence. It's worth noting that the most effective messages tend to front-load the request, sparing the reader from having to mine the message for the actual ask. While the convention of friendly preamble has its place, brevity is often the kinder choice. The goal is to make replies easy.` },

  { id: 'C-030', source: 'chatgpt', topic: 'tech', split: 'train', text: `Database indexes are one of those topics where the intuition can mislead — adding indexes seems like an obvious win, but the trade-offs are real and consequential. It's important to note that every index extracts a tax on writes, since the index itself must be maintained. While read-heavy workloads typically benefit enormously, write-heavy systems require more careful judgment. The art lies in indexing what's queried, not what's stored.` },

  // ChatGPT with shorter, more terse style (system-prompted)
  { id: 'C-031', source: 'chatgpt', topic: 'cooking', split: 'train', text: `Cast iron seasoning is the polymerization of oil on the surface of the pan — essentially a baked-on plastic layer that prevents rust and creates a non-stick surface over time. The process is straightforward: thin layer of high-smoke-point oil, oven at 450°F, an hour, repeated several times. It's worth noting that cooking with the pan actually seasons it better than ritual reseasoning sessions.` },

  { id: 'C-032', source: 'chatgpt', topic: 'education', split: 'holdout', text: `Effective note-taking is fundamentally about active processing rather than transcription. The Cornell method, mind mapping, and outline formats all share a common feature: they require the note-taker to impose structure on the material, which is precisely where the learning happens. It's important to note that reviewing notes within twenty-four hours has been shown to dramatically reduce forgetting.` },

  { id: 'C-033', source: 'chatgpt', topic: 'environment', split: 'train', text: `Composting is a remarkably elegant process — a controlled acceleration of natural decomposition that turns kitchen scraps into rich soil amendment. It's worth noting that the carbon-to-nitrogen ratio is the single most important variable; too much of either causes problems. While the science can sound technical, the practical reality is forgiving: keep it damp, give it air, and time does the rest.` },

  { id: 'C-034', source: 'chatgpt', topic: 'music', split: 'train', text: `The difference between major and minor keys is fundamentally about the third scale degree — a single half-step shift that produces strikingly different emotional resonance. It's important to note that the major-equals-happy and minor-equals-sad mapping, while widely used, is a cultural convention more than a universal truth. While the harmonic structures themselves are mathematically consistent, the meanings we attach to them are historically contingent.` },

  { id: 'C-035', source: 'chatgpt', topic: 'sports', split: 'holdout', text: `Warming up before exercise is one of those practices where the conventional wisdom has held up well under scientific scrutiny. It's worth noting that the mechanisms are several — elevated core temperature, increased blood flow, neuromuscular activation — and they compound. While static stretching before activity has fallen out of favor, dynamic warm-up routines have become standard practice in nearly every serious training program.` },

  { id: 'C-036', source: 'chatgpt', topic: 'tech', split: 'train', text: `A VPN, in its essential function, is a tool for routing your network traffic through an intermediary server you trust more than the local network. It's important to note that this provides real privacy benefits in certain contexts — public WiFi, censored networks — while doing relatively little in others. While the marketing around consumer VPNs has grown breathless, the technology itself remains a useful but limited tool.` },

  { id: 'C-037', source: 'chatgpt', topic: 'cooking', split: 'train', text: `Frying an egg, for all its simplicity, is a useful test of pan management — heat control, fat selection, and timing all matter more than the technique sounds like it should require. It's worth noting that the difference between a tender white and a rubbery one comes down to a few degrees and a few seconds. While the variations have their advocates, the over-easy preparation strikes a balance that suits most preferences.` },

  { id: 'C-038', source: 'chatgpt', topic: 'career', split: 'holdout', text: `Writing strong resume bullets is, in many ways, the most undervalued skill in job searching — the difference between an interview and a pass often comes down to whether your accomplishments are legible to a stranger in fifteen seconds. It's important to note that quantification, while overhyped, genuinely matters; numbers anchor the reader's attention. The goal is impact, not activity.` },

  { id: 'C-039', source: 'chatgpt', topic: 'science', split: 'train', text: `The blueness of the sky is one of those phenomena that's both simpler and stranger than it first appears. It's worth noting that Rayleigh scattering — the wavelength-dependent scattering of light by air molecules — explains both the daytime blue and the sunset red. While the physics is well-established, the perceptual experience remains genuinely beautiful: a glimpse of the wave nature of light, freely available every clear day.` },

  { id: 'C-040', source: 'chatgpt', topic: 'productivity', split: 'train', text: `The distinction between urgent and important tasks is, in many ways, the central insight of personal productivity. It's important to note that most professionals systematically over-invest in the urgent and under-invest in the important, often without noticing. While the Eisenhower Matrix has become something of a cliché, the underlying principle remains powerful: deliberate allocation of attention beats reactive responsiveness.` },

  // ChatGPT — longer-form
  { id: 'C-041', source: 'chatgpt', topic: 'history', split: 'holdout', text: `The fall of the Roman Empire is one of those historical questions that has attracted more attention — and more competing explanations — than perhaps any other. It's important to note that the question itself rests on a premise that historians have grown increasingly skeptical of: that "fall" accurately describes what was really a long, complex transformation. While Gibbon's classic account emphasized moral and religious decline, modern scholarship has tended to focus on more concrete factors: military overextension, fiscal exhaustion, and demographic pressure from migrating peoples. The truth, as so often, seems to be that no single cause suffices; rather, an empire that had absorbed remarkable shocks for centuries finally encountered a combination it could not absorb.` },

  { id: 'C-042', source: 'chatgpt', topic: 'art', split: 'train', text: `Color theory, in many ways, is an attempt to articulate something that artists have understood intuitively for millennia — the way certain combinations of hues produce harmony, while others produce tension. It's worth noting that the formal theory is relatively young, with much of what we now teach emerging from the work of Goethe, Itten, and Albers. While the rules can feel arbitrary to beginners, they reflect genuine perceptual phenomena rooted in how the human visual system processes color.` },

  { id: 'C-043', source: 'chatgpt', topic: 'tech', split: 'train', text: `REST and GraphQL represent two distinct philosophies for API design — each well-suited to particular use cases and poorly suited to others. It's important to note that the choice between them is less about technical superiority than about fit; the right answer depends on the shape of the client and the nature of the data. While REST's resource-oriented model maps naturally onto many domains, GraphQL's flexibility shines when client requirements vary widely. I hope this helps clarify the trade-offs.` },

  { id: 'C-044', source: 'chatgpt', topic: 'health', split: 'holdout', text: `Reading nutrition labels is, perhaps surprisingly, one of the more useful skills in everyday health literacy. It's worth noting that the labels are designed to be useful, but only if you know what to look for; serving sizes in particular have been a frequent source of confusion. While the percent daily values can feel abstract, they provide a meaningful reference point for whether a food is contributing significantly to your daily intake of any given nutrient.` },

  { id: 'C-045', source: 'chatgpt', topic: 'communication', split: 'train', text: `Handling disagreement professionally is one of those skills that distinguishes effective collaborators from merely competent ones. It's important to note that the goal in most professional disagreements is not to win, but to reach a better answer than either party would have reached alone. While the temptation to take pushback personally is natural, the most successful practitioners learn to separate the idea from the person.` },

  { id: 'C-046', source: 'chatgpt', topic: 'pets', split: 'train', text: `Feeding schedules for common pets are surprisingly well-studied, and the conventional wisdom holds up well — twice daily for adult dogs and cats, more frequently for puppies and kittens during their growth phases. It's worth noting that overfeeding is by far the most common dietary error among pet owners, with consequences that range from manageable to serious. While treats are a legitimate tool for training and bonding, they should be counted toward the daily caloric total.` },

  { id: 'C-047', source: 'chatgpt', topic: 'finance', split: 'holdout', text: `Credit cards, used thoughtfully, are remarkably useful financial tools — offering consumer protections, rewards, and a free short-term loan to those who pay in full each month. It's important to note that the same products can become genuinely predatory for those who carry balances, with APRs that compound aggressively. While the marketing around premium cards has grown elaborate, the underlying principle is simple: spend only what you can pay off, and the cards work for you rather than against you.` },

  { id: 'C-048', source: 'chatgpt', topic: 'tech', split: 'train', text: `DNS is one of those pieces of internet infrastructure that nearly everyone uses constantly without ever thinking about — translating human-readable domain names into the IP addresses that machines actually communicate with. It's worth noting that the system is hierarchical and heavily cached, which is what allows it to handle the staggering volume of queries it receives. While the protocol itself is straightforward, the operational complexity of running DNS at scale is considerable.` },

  { id: 'C-049', source: 'chatgpt', topic: 'cooking', split: 'train', text: `Caramelizing onions properly is, in many ways, an exercise in patience — a reminder that some culinary techniques resist shortcuts in ways that the rest of modern life tries to convince us are unnecessary. It's important to note that what most home cooks call "caramelized" is really just browned; true caramelization requires the better part of an hour at low heat. While the result is remarkable, the time investment is the entire point.` },

  { id: 'C-050', source: 'chatgpt', topic: 'science', split: 'holdout', text: `Vaccines work by introducing the immune system to a recognizable component of a pathogen — without the risk that the actual pathogen would pose. It's worth noting that the underlying principle has been understood for over two centuries, even as the techniques have evolved dramatically. While the specific mechanisms vary across vaccine types, the fundamental insight remains the same: a controlled introduction produces protective memory.` },

  // 20 more ChatGPT
  { id: 'C-051', source: 'chatgpt', topic: 'tech', split: 'train', text: `Containerization, exemplified by Docker, has transformed how applications are packaged and deployed. It's important to note that containers are not lightweight virtual machines, despite the common comparison; they share the host kernel and isolate at the process level. While VMs provide stronger isolation guarantees, containers offer dramatically faster startup and far smaller resource footprints. The choice between them is increasingly a question of what level of isolation the workload actually requires.` },

  { id: 'C-052', source: 'chatgpt', topic: 'health', split: 'train', text: `Maintaining good posture in a world built around screens is something of an ongoing battle — one that requires both awareness and infrastructure. It's worth noting that the ideal posture is less about achieving a single perfect position and more about moving frequently between several. While ergonomic equipment helps, the most important variable remains behavioral: standing up, walking around, and varying your position throughout the day.` },

  { id: 'C-053', source: 'chatgpt', topic: 'travel', split: 'holdout', text: `Packing light is a discipline that travelers tend to acquire only through painful experience — typically the experience of hauling an oversized bag through narrow European streets or up several flights of stairs. It's important to note that the conventional wisdom about wearing each item multiple times is, in practice, almost always achievable. While the temptation to pack for every possible scenario is understandable, the regret of overpacking is far more common than the regret of underpacking.` },

  { id: 'C-054', source: 'chatgpt', topic: 'coding', split: 'train', text: `Async/await syntax in JavaScript represents a genuine ergonomic improvement over the Promise chains that preceded it. It's worth noting that the underlying mechanics are identical; async/await is fundamentally syntactic sugar that makes asynchronous code read more like its synchronous counterpart. While the older patterns remain functional, the readability benefits of async/await are substantial enough that the modern conventions have widely adopted it.` },

  { id: 'C-055', source: 'chatgpt', topic: 'productivity', split: 'train', text: `Managing email effectively is, perhaps surprisingly, one of the higher-leverage productivity skills in modern professional life. It's important to note that the goal isn't an empty inbox per se — it's a clear mental model of what's actually demanding your attention. While the techniques vary, the underlying principle is consistent: process each message once, rather than reading it repeatedly without acting on it.` },

  { id: 'C-056', source: 'chatgpt', topic: 'pets', split: 'holdout', text: `Recognizing stress in dogs is a skill that benefits both the dog and the owner — and one that's frequently overlooked, because the signs are subtle. It's worth noting that the canonical stress signals (yawning, lip licking, whale eye, tucked tail) often appear in clusters; any single sign in isolation is rarely conclusive. While dogs are remarkably resilient, chronic stress affects their behavior and health in ways that are largely preventable with attentive observation.` },

  { id: 'C-057', source: 'chatgpt', topic: 'education', split: 'train', text: `The Feynman Technique, attributed to the physicist Richard Feynman, captures a powerful insight about how understanding actually works. It's important to note that the technique is more diagnostic than instructional — it reveals what you don't understand by exposing the gaps in your explanation. While the method sounds almost too simple to be useful, its power lies in the discomfort it produces; that discomfort is the learning happening in real time.` },

  { id: 'C-058', source: 'chatgpt', topic: 'finance', split: 'train', text: `The 50/30/20 rule is one of those personal finance heuristics that has endured because it's roughly right for most people — a useful starting point even if the specific percentages require adjustment. It's worth noting that the rule assumes a relatively stable income and reasonable housing costs, both of which have become harder to take for granted. While the framework is flexible, the underlying principle of allocating before spending is universally applicable.` },

  { id: 'C-059', source: 'chatgpt', topic: 'sports', split: 'holdout', text: `Starting a strength training practice can feel intimidating, particularly given the abundance of conflicting advice that surrounds it. It's important to note that the fundamentals are remarkably consistent across well-designed programs: a handful of compound lifts, progressive loading, adequate recovery. While the marketing of specialized equipment and exotic techniques is incessant, the basic recipe has remained stable for decades. The hardest part is showing up consistently.` },

  { id: 'C-060', source: 'chatgpt', topic: 'communication', split: 'train', text: `Active listening is one of those skills that everyone claims to value and few actually practice — a discipline that requires resisting the natural urge to formulate a reply while the other person is still speaking. It's worth noting that the visible markers of attention (eye contact, nodding, restating) are not the substance of active listening; they're its surface. The substance is genuine curiosity about what the other person is actually saying.` },

  { id: 'C-061', source: 'chatgpt', topic: 'tech', split: 'train', text: `OAuth is one of those protocols that nearly every developer encounters but few fully understand on first exposure — partly because the terminology obscures the underlying logic. It's important to note that OAuth solves a delegation problem, not an authentication problem; it lets one application access resources on another, on the user's behalf. While the specifications have grown complex, the core insight is elegant: tokens replace passwords.` },

  { id: 'C-062', source: 'chatgpt', topic: 'environment', split: 'holdout', text: `Bees occupy a curious place in modern environmental discourse — celebrated as essential pollinators, threatened by an array of converging pressures, and yet still largely overlooked in everyday consumer behavior. It's worth noting that the value of pollination services in agricultural economies is genuinely enormous, well into the hundreds of billions globally. While honeybees receive most of the attention, native pollinators do the bulk of the work in most ecosystems.` },

  { id: 'C-063', source: 'chatgpt', topic: 'art', split: 'train', text: `Strong photographic composition is, in many ways, an exercise in directing attention — guiding the viewer's eye through the frame in a way that produces emotional and intellectual engagement. It's important to note that the famous rules (thirds, leading lines, negative space) are useful starting points rather than commandments. While some of the most striking images break the rules deliberately, doing so effectively requires first understanding what the rules are protecting against.` },

  { id: 'C-064', source: 'chatgpt', topic: 'history', split: 'train', text: `The outbreak of World War I is one of those events that historians have probed exhaustively, in part because the causal chain feels both inevitable and entirely contingent. It's worth noting that the alliance system, by linking otherwise unrelated conflicts, transformed a Balkan crisis into a continental war. While the assassination of Archduke Franz Ferdinand provided the immediate trigger, the structural conditions had been accumulating for decades.` },

  { id: 'C-065', source: 'chatgpt', topic: 'music', split: 'holdout', text: `Common chord progressions form something of a shared vocabulary in popular music — a small set of patterns that turn up in remarkably diverse contexts. It's important to note that the same progression can produce radically different emotional effects depending on instrumentation, tempo, and melodic treatment. While critics sometimes dismiss the reuse of familiar progressions as derivative, the more honest observation is that listeners genuinely respond to them.` },

  { id: 'C-066', source: 'chatgpt', topic: 'cooking', split: 'train', text: `Rescuing oversalted food is, in many ways, a useful test of culinary intuition — there's no way to remove the salt itself, but the perception of saltiness can be substantially mitigated through several techniques. It's worth noting that acid is often the most effective intervention, particularly in dishes that already incorporate it. While the rules are flexible, the underlying principle is consistent: balance the salt rather than fight it.` },

  { id: 'C-067', source: 'chatgpt', topic: 'tech', split: 'train', text: `Public key cryptography stands as one of the more consequential intellectual achievements of the twentieth century — a solution to the seemingly intractable problem of secure communication between parties who have never met. It's important to note that the asymmetric scheme inverts the classical assumption that encryption and decryption must use the same key. While the mathematics is genuinely intricate, the practical implications have transformed digital life.` },

  { id: 'C-068', source: 'chatgpt', topic: 'health', split: 'holdout', text: `Sleep hygiene is one of those domains where the conventional wisdom has aged remarkably well — most of the recommendations made decades ago remain supported by current research. It's worth noting that the most powerful intervention isn't the most marketed one; consistent timing tends to outperform any individual lifestyle change. While the gadget industry has grown elaborate, the fundamentals are largely behavioral.` },

  { id: 'C-069', source: 'chatgpt', topic: 'productivity', split: 'train', text: `Time-blocking is, in many ways, a deceptively simple practice — taking the items on a to-do list and assigning each to a specific window of time. It's important to note that the friction of doing this exercise honestly is itself instructive; most professionals discover that their ambitions vastly exceed their available hours. While the technique requires discipline to maintain, its diagnostic value alone justifies the effort.` },

  { id: 'C-070', source: 'chatgpt', topic: 'finance', split: 'train', text: `Index funds represent one of the more counterintuitive insights in modern investing — the demonstrable fact that, over long horizons, simply buying the market outperforms the vast majority of active managers. It's worth noting that the case has only strengthened with each decade of data. While the appeal of beating the market remains powerful, the evidence consistently suggests that the most reliable strategy is to stop trying.` },

  // ============================================================
  // OTHER (60)
  // ============================================================
  // Casual/social
  { id: 'O-001', source: 'other', topic: 'casual', split: 'train', text: `lol so my cat just knocked over my coffee for the third time today. i swear she does it on purpose. like she literally walks up to it, makes eye contact, and then just slowly pushes it off the desk. wtf. anyway gonna go clean it up again, this is fine.` },

  { id: 'O-002', source: 'other', topic: 'news', split: 'train', text: `The Federal Reserve announced a quarter-point increase in its benchmark interest rate on Wednesday, citing persistent inflation concerns and a tight labor market. The decision, which was widely anticipated by economists, brings the federal funds rate to its highest level in over two decades. Chair Jerome Powell indicated that further increases remain possible.` },

  { id: 'O-003', source: 'other', topic: 'blog', split: 'train', text: `I've been thinking a lot about how we measure success. After leaving my corporate job last year, my whole framework shifted. I used to track quarterly OKRs, year-end bonuses, promotion timelines. Now I track whether I had time to walk the dog, whether dinner was actually cooked, whether I read something that wasn't a Slack thread.` },

  { id: 'O-004', source: 'other', topic: 'tweet', split: 'train', text: `honestly the new album is mid. been listening for a week and only 3 tracks hit. the production is fine but the writing feels phoned in. unpopular opinion ig` },

  { id: 'O-005', source: 'other', topic: 'academic', split: 'train', text: `This study examines the relationship between neighborhood walkability and self-reported well-being using a sample of 4,231 adults across 12 metropolitan areas. We employ a multilevel regression framework to control for individual and contextual confounders. Results indicate a small but statistically significant positive association.` },

  { id: 'O-006', source: 'other', topic: 'technical', split: 'train', text: `Returns the value at the specified index. Throws an IndexError if the index is out of range or a TypeError if the index is not an integer. Time complexity is O(1) for array-backed implementations and O(n) for linked-list implementations. Negative indices are supported and count from the end of the sequence.` },

  { id: 'O-007', source: 'other', topic: 'email', split: 'holdout', text: `Hey Sarah, just wanted to follow up on our chat from Tuesday. Did you get a chance to look at the deck I sent over? Let me know when works for a quick call this week — I'm pretty open Thursday afternoon. Thanks!` },

  { id: 'O-008', source: 'other', topic: 'casual', split: 'train', text: `ok hear me out. what if we just... didn't go to the party. like i know we said we would but i'm so tired and the vibes have been off all week. we could order thai food and watch the great british bake off instead. no notes.` },

  { id: 'O-009', source: 'other', topic: 'news', split: 'train', text: `A magnitude 5.4 earthquake struck off the coast of northern California early Friday morning, the United States Geological Survey reported. No injuries or major damage were immediately reported. The quake was felt across a wide area, with residents from Eureka to San Francisco describing brief shaking that lasted several seconds.` },

  { id: 'O-010', source: 'other', topic: 'blog', split: 'train', text: `We bought the house in 2019, before the rates went crazy. It needed work. The kitchen was avocado green and the bathroom had this weird carpet situation that I still don't fully understand. We did most of it ourselves. Watching YouTube videos at 2am, getting stuck halfway through, swearing at drywall.` },

  { id: 'O-011', source: 'other', topic: 'reddit', split: 'train', text: `am i the only one who thinks the second season was way better than the first? everyone keeps saying it lost the magic but idk, the pacing was tighter and the side characters got actual arcs. the finale wrecked me ngl. probably gonna rewatch it this weekend.` },

  { id: 'O-012', source: 'other', topic: 'technical', split: 'holdout', text: `When you call fetch() with no second argument, the request defaults to GET. The returned Promise resolves with a Response object once the server responds with headers — not when the body has fully downloaded. To read the body, call one of: .json(), .text(), .blob(), .arrayBuffer(), or .formData().` },

  { id: 'O-013', source: 'other', topic: 'academic', split: 'train', text: `We propose a novel attention mechanism that reduces the quadratic complexity of standard transformers to linear in sequence length. Our method, evaluated on language modeling and document retrieval benchmarks, achieves comparable perplexity to dense attention while reducing peak memory by 73 percent on sequences of 16K tokens.` },

  { id: 'O-014', source: 'other', topic: 'casual', split: 'train', text: `dude. dude. you have to try this place on 8th. got the carbonara last night and i'm not exaggerating when i say i blacked out a little. like i was eating it and then suddenly the plate was empty? no recollection. ten out of ten will lose consciousness again` },

  { id: 'O-015', source: 'other', topic: 'news', split: 'train', text: `Voters in three battleground states headed to the polls Tuesday in closely watched primary contests that could reshape the political landscape ahead of November's general election. Turnout appeared steady through the morning hours, with election officials reporting no significant disruptions. Results are expected late tonight.` },

  { id: 'O-016', source: 'other', topic: 'other_llm', split: 'train', text: `That's a thoughtful question, and I want to be careful not to overclaim. The honest answer is that the relationship between consciousness and computation remains genuinely contested, even among researchers who study it full-time. There are several distinct positions worth distinguishing, and which one seems most plausible may depend on how you weigh different kinds of evidence.` },

  { id: 'O-017', source: 'other', topic: 'product', split: 'train', text: `Lightweight aluminum frame. 7-speed Shimano drivetrain. Mechanical disc brakes front and rear. 700c wheels with puncture-resistant tires. Comes 85 percent assembled — pedals, handlebars, and front wheel require installation. Tools included. Recommended rider height: 5'4" to 6'0".` },

  { id: 'O-018', source: 'other', topic: 'reddit', split: 'holdout', text: `lmao update on the situation with my upstairs neighbor. so i finally went up there to talk about the noise right. dude opens the door in a full samurai outfit. like full regalia. now i feel weird complaining about the 3am thumping because clearly there is context i was not prepared for` },

  { id: 'O-019', source: 'other', topic: 'blog', split: 'train', text: `The first time I ran a marathon I was twenty-six and had no business being there. I had trained, sort of, by running four times a week for about three months. The longest run I'd done before race day was sixteen miles. The race was twenty-six. You can do the math on how that went.` },

  { id: 'O-020', source: 'other', topic: 'other_llm', split: 'train', text: `Looking at this code, I can see a few issues worth addressing. The main concern is the unbounded recursion on line 14 — there's no base case for when the input array is empty, which will cause a stack overflow. Beyond that, the comparison on line 22 uses == instead of ===, which could lead to unexpected coercion behavior. Want me to walk through a fix?` },

  // 40 more diverse Other samples
  { id: 'O-021', source: 'other', topic: 'review', split: 'train', text: `Food was great, service was painfully slow. We waited 25 minutes for water. The risotto was excellent when it finally arrived. Place was packed on a Tuesday so I get it, but they really need more servers. Would come back but not for a date night.` },

  { id: 'O-022', source: 'other', topic: 'recipe_blog', split: 'train', text: `Before I get to the recipe I have to tell you about the time my grandmother tried to make this with margarine instead of butter. It was a disaster. The whole house smelled like a movie theater. She still talks about it. Don't do that. Use real butter. Recipe below.` },

  { id: 'O-023', source: 'other', topic: 'news', split: 'holdout', text: `Heavy rainfall across the Pacific Northwest has prompted flood warnings in three counties, the National Weather Service said Thursday. Rivers in western Washington are expected to crest above flood stage by Saturday morning. Local officials have urged residents in low-lying areas to prepare evacuation plans.` },

  { id: 'O-024', source: 'other', topic: 'casual', split: 'train', text: `told my boss i'd "follow up after lunch" three days ago and now i'm just praying he forgot. classic mistake. should've just done the thing.` },

  { id: 'O-025', source: 'other', topic: 'stackoverflow', split: 'train', text: `You're getting that error because Python's import system caches modules. Once imported, changes to the source file don't take effect until you restart the interpreter or use importlib.reload(). Common gotcha in Jupyter — restart the kernel and try again.` },

  { id: 'O-026', source: 'other', topic: 'academic', split: 'train', text: `Prior work has largely treated these two phenomena as independent. We argue, contra Smith (2019), that they share a common mechanism. Section 2 reviews the theoretical background. Section 3 presents our experimental design. Sections 4 and 5 report results and discuss implications, respectively.` },

  { id: 'O-027', source: 'other', topic: 'casual', split: 'train', text: `not me crying in the target parking lot at 4pm on a tuesday because i remembered i have to file taxes. genuinely a low point. anyway turbotax got me through it. mostly.` },

  { id: 'O-028', source: 'other', topic: 'review', split: 'holdout', text: `Three stars. The fit is good, the material is okay, but mine arrived with a small hole near the seam. Customer service was responsive and offered a replacement, so I'm bumping from two stars to three. Wouldn't have recommended otherwise.` },

  { id: 'O-029', source: 'other', topic: 'email', split: 'train', text: `Hi all, quick reminder that the deck for Thursday's review is due by EOD Wednesday. Please slot your section into the shared doc and let me know if anything's blocking you. Happy to jump on a quick call if helpful.` },

  { id: 'O-030', source: 'other', topic: 'news', split: 'train', text: `Shares of the technology giant fell more than 6 percent in after-hours trading Wednesday following the release of disappointing quarterly earnings. Revenue grew 3 percent year-over-year, well below analyst expectations of 8 percent growth. The company also lowered its forward guidance for the remainder of the fiscal year.` },

  { id: 'O-031', source: 'other', topic: 'blog', split: 'train', text: `It's been about six months since I quit drinking. Not for any dramatic reason — I just noticed I was sleeping better the mornings after I didn't. The weird part isn't the not-drinking. It's how often it comes up. Every dinner, every meeting, every wedding.` },

  { id: 'O-032', source: 'other', topic: 'technical', split: 'train', text: `Returns the difference between two dates as a timedelta object. The result is the duration between the second and first arguments, in that order. If both arguments include timezone information, the result is timezone-aware; mixing naive and aware datetimes raises TypeError.` },

  { id: 'O-033', source: 'other', topic: 'reddit', split: 'holdout', text: `been trying to learn guitar for like 4 months and i feel like i've plateaued hard. can play maybe 8 chords cleanly, transitions are still slow, my fingers hurt all the time. tell me it gets better please. how long did it take y'all to feel like you weren't terrible` },

  { id: 'O-034', source: 'other', topic: 'casual', split: 'train', text: `my brother just called to tell me he locked himself out of his apartment again. third time this year. i'm not driving over there. he can figure it out.` },

  { id: 'O-035', source: 'other', topic: 'other_llm', split: 'train', text: `I want to be transparent that I'm uncertain about several aspects of this. Based on what you've described, the most likely explanation is a memory leak in the event handler, but without seeing the full code I can't be sure. Could you share the section that registers and removes listeners?` },

  { id: 'O-036', source: 'other', topic: 'news', split: 'train', text: `The Senate Judiciary Committee held a hearing Tuesday on proposed amendments to federal data privacy law. Witnesses included executives from three major technology companies, consumer advocacy representatives, and two state attorneys general. The hearing ran for nearly five hours.` },

  { id: 'O-037', source: 'other', topic: 'review', split: 'train', text: `Bought this lamp two weeks ago and the bulb already died. Replaced the bulb, lamp itself stopped working three days later. Returning it. The aesthetic is great but I need a lamp that turns on.` },

  { id: 'O-038', source: 'other', topic: 'casual', split: 'train', text: `my landlord just texted asking if everything was ok with the apartment because he hasn't heard from me in a while. sir i literally pay rent on the 1st every month. what do you mean.` },

  { id: 'O-039', source: 'other', topic: 'academic', split: 'holdout', text: `Participants completed a series of tasks designed to measure working memory capacity, including the n-back and operation span. Performance was scored using established criteria from Conway et al. (2005). Mean accuracy was 0.82 (SD = 0.11). Outliers were identified using Tukey's fence method and excluded from subsequent analyses.` },

  { id: 'O-040', source: 'other', topic: 'tweet', split: 'train', text: `the funniest part of being an adult is realizing nobody is coming to save you and also having to remember to defrost chicken` },

  { id: 'O-041', source: 'other', topic: 'blog', split: 'train', text: `Moving to a smaller city was the best decision we made. Our rent dropped by half. The grocery store has parking. My commute is fifteen minutes. There are tradeoffs — the restaurant scene is thin, no real cultural calendar — but the math is hard to argue with.` },

  { id: 'O-042', source: 'other', topic: 'stackoverflow', split: 'train', text: `Sort with a custom comparator: arr.sort((a, b) => a.date - b.date). If the dates are strings, parse them first. Don't rely on the default string comparison — it'll work for ISO format but fail on other formats. Always be explicit.` },

  { id: 'O-043', source: 'other', topic: 'casual', split: 'train', text: `i think my favorite genre of text is when my mom sends me a screenshot of an article and just says "thoughts??" with no other context. mom which paragraph. there are nineteen paragraphs.` },

  { id: 'O-044', source: 'other', topic: 'recipe_blog', split: 'holdout', text: `So I'd been trying to recreate the cookies my college roommate's mom used to make and after like 12 attempts I finally got it. The secret turned out to be browning the butter AND using an extra egg yolk. Recipe is below. Skip my preamble if you must but the butter thing really matters.` },

  { id: 'O-045', source: 'other', topic: 'news', split: 'train', text: `Researchers at a major university reported Tuesday that they had identified a previously unknown enzyme involved in plant photosynthesis. The discovery, published in a peer-reviewed journal, could have implications for efforts to engineer more efficient crops. The team plans additional studies to characterize the enzyme's structure.` },

  { id: 'O-046', source: 'other', topic: 'reddit', split: 'train', text: `update: it was the dishwasher. been smelling something weird for a week, turns out a tiny piece of broken glass had wedged in the drain and rotting food was building up around it. fixed in 10 minutes once i actually looked. felt like a hero.` },

  { id: 'O-047', source: 'other', topic: 'casual', split: 'train', text: `the gym this morning was exclusively me and one other guy and we both kept ending up at the same machines. by the third coincidence i think we both wanted to die a little.` },

  { id: 'O-048', source: 'other', topic: 'review', split: 'train', text: `Great little spot. Coffee is solid, pastries are above average for the price, the seating is comfortable enough to actually work from. WiFi has been spotty the last few visits — would be five stars if they got that sorted.` },

  { id: 'O-049', source: 'other', topic: 'technical', split: 'holdout', text: `By default, git push pushes the current branch to the remote with the same name. If the upstream branch isn't set, git will refuse the push unless you specify it explicitly or set push.autoSetupRemote in your config. The exact behavior depends on the push.default setting.` },

  { id: 'O-050', source: 'other', topic: 'other_llm', split: 'train', text: `Genuinely good question — let me think about this carefully. The simple answer is that you're treating two separate concerns as if they were the same one. The data validation logic and the formatting logic both happen to touch the same input, but they shouldn't be coupled. Pulling them apart will probably also make testing easier.` },

  { id: 'O-051', source: 'other', topic: 'casual', split: 'train', text: `told my therapist about the work situation and she did the thing where she just kind of stares at me until i correct myself. i hate when she's right.` },

  { id: 'O-052', source: 'other', topic: 'news', split: 'train', text: `A federal judge ruled Wednesday that the proposed merger between two major airlines could proceed, rejecting arguments from the Justice Department that the combination would harm competition. The decision is the latest setback for antitrust enforcers seeking to block large corporate mergers.` },

  { id: 'O-053', source: 'other', topic: 'blog', split: 'train', text: `I keep a one-line journal. Started in 2017, haven't missed a day in over five years. Each entry is a sentence — a meal, a person I saw, something funny my niece said. I'm not a journaler, that's the thing. But one sentence I can do.` },

  { id: 'O-054', source: 'other', topic: 'reddit', split: 'holdout', text: `weird question but does anyone else feel like background TV is the only thing that lets them fall asleep? my partner thinks i'm insane. but if it's silent i just lay there thinking about emails for two hours.` },

  { id: 'O-055', source: 'other', topic: 'academic', split: 'train', text: `This paper revisits the canonical assumption that consumer preferences are stable across choice contexts. Using a within-subjects design (n = 312), we demonstrate that preference orderings shift systematically based on the presentation order of alternatives. The effect is robust across product categories and persists after controlling for prior exposure.` },

  { id: 'O-056', source: 'other', topic: 'casual', split: 'train', text: `the grocery delivery guy left my bag on the wrong porch and the dude who lives there came over with it like 20 minutes later. small town energy. love to see it.` },

  { id: 'O-057', source: 'other', topic: 'email', split: 'train', text: `Thanks for the quick turnaround on the contract. One small change — under section 3, can we add language about renewal terms? Specifically a 60-day notice period before auto-renewal. Otherwise looks good. Happy to sign once that's updated.` },

  { id: 'O-058', source: 'other', topic: 'other_llm', split: 'train', text: `I appreciate you sharing the context. Before I suggest anything, I want to flag that I might be missing pieces here — particularly around the team dynamics you mentioned. If I take what you've described at face value, my honest read is that the issue isn't really about the project. It's about who feels responsible for it.` },

  { id: 'O-059', source: 'other', topic: 'tweet', split: 'holdout', text: `bold of the toaster to assume i'd be back to check on it in under four minutes` },

  { id: 'O-060', source: 'other', topic: 'blog', split: 'train', text: `My mother and I have the same handwriting. I noticed it for the first time when I was about thirty, going through a box of old letters. We've lived in different countries for most of my adult life, and I haven't written anything by hand in years. But the loops are identical. I don't know what to do with that.` },
];
