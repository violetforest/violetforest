# AI Video-Generation Prompts: Black People in Everyday Stock Video

Built from `research.md` (Section 3, Top 15 VIDEO concepts, and Section 4, seasonal calendar), following its Section 5 pitfalls throughout.

**Aspect-ratio policy (see `research.md` Section 7)**
- **Every concept gets two native passes, 16:9 and 9:16.** Generate each one separately; never crop one from the other. Adobe Stock requires vertical clips to be native 9:16, and it, Shutterstock and Pond5 all actively source vertical clips for social and mobile ads.
- **The ratio listed first leads.** Use 9:16 first for GRWM, BTS, wellness and maternal clips. Use 16:9 first for corporate, health-system, drone, establishing and signage clips.
- **Crop-safe vertical:** in 9:16, keep faces and action in the central band so 4:5 and 1:1 feed crops and TikTok's safe zone still work.
- **Vary the framing or blocking between the two passes** so agencies don't reject them as "similar content".
- **Deliver 4K-class files** (3840x2160, or 2160x3840 and larger vertical per Adobe's list). Tag vertical clips "vertical video".

**How to use these prompts**
- Each prompt in a code block is meant to be pasted whole into Veo, Sora, Runway or Kling. Append the **universal negative prompt** below if the tool has a negative-prompt field. If it doesn't, the "Avoid" clause inside each prompt does the same job.
- Most generators produce 5-10s per pass. Where the research asks for longer b-roll (10-20s) or sequences (30-60s), generate the beats as separate shots or use the tool's extend/continue feature, then cut them together.
- Where a prompt lists **16:9 + 9:16**, generate each ratio as its own pass. Don't crop 16:9 down to vertical, because faces get cut and resolution drops. Render at the highest resolution available (4K or an upscale to 4K).
- **Loop** prompts are written so the first and last frames match. Trim and crossfade 6-12 frames in the edit if the tool doesn't loop natively.
- **Submission policy check:** stock libraries handle AI-generated video differently. Some reject it, some accept it only from their own tools, some accept it if it's labeled. Check each platform's current generative-AI rules before you upload, label clips as AI-generated wherever that's required, and never keyword them as "real people" or "authentic photography".
- **Keywording (research Section 5, item 15):** the suggested keywords use broad descriptors. Add specific ethnicity or nationality tags only where the prompt specifies a setting or culture, such as Nigerian, Jamaican-British or Afro-Brazilian.

---

## AVOID (applies to every prompt)

- **Ashy, gray or underexposed skin.** Expose for faces. Use warm fill and bounce so deep brown skin keeps its warm red, gold and blue undertones and its texture. No crushed shadows, no desaturated "cool gray" grade, no blown highlights on the forehead or cheekbones.
- **Tokenism.** Black people are the protagonists, and groups are all-Black or Black-majority. No lone Black person in an otherwise white group, and no Black character pushed to the background.
- **Colorism and texturism.** Default to deep and medium-dark skin (roughly Fitzpatrick V-VI) and include 4a-4c hair, locs, braids, TWAs and coils. Don't default to light skin with loose curls.
- **AI artifacts.** No morphing or extra fingers, melting faces, warping jewelry, flickering hair texture, mismatched eyes, rubbery skin, hands merging into objects, or faces that change identity mid-clip.
- **On-screen text.** No captions, subtitles, signage with readable words, watermarks, UI text on phones or laptops (use blank or blurred screens), or book titles.
- **Logos and brands.** No brand marks on clothing, devices, cars, packaging or storefronts. No trademarked HBCU logos, Greek letters or team crests.
- **Real people.** No likeness of real, identifiable people, celebrities or historical figures (including Dr. King), and no real company or venue branding.
- **Stereotypes (Section 5).** No poverty, crime, rescue or white-savior framing. No "angry," sassy or hypersexualized Black women (hand on hip, neck roll). No aggressive, athletic-only or emotionless Black men. No adultified children (styling, posing or makeup older than their age). No frail or isolated elders. No absent or BBQ-only dads. No disability shown only in hospitals or as "inspiration". No "Africa is a country", safari or slum imagery. No Afro-Brazilian or Afro-Latin scenes limited to samba, capoeira or religious ritual. No head-in-hands despair clichés.

### Universal negative prompt (paste into the negative field)
```
underexposed skin, ashy skin, gray skin tone, desaturated skin, crushed shadows, blown highlights, color cast on skin, light-skin bias, token diversity, lone black person in white group, extra fingers, deformed hands, morphing face, melting features, identity drift, warped jewelry, flickering hair, plastic skin, text, captions, subtitles, watermark, logo, brand name, readable signage, readable screen UI, celebrity likeness, real person, stereotype, poverty framing, hypersexualized, aggressive pose, frail elderly, sad clichés, head in hands
```

### Shared lighting phrase (already included in each prompt; reuse it when writing new ones)
> "Lighting tuned for melanin-rich skin: soft key, warm fill and bounce, exposure set for faces, rich warm undertones and visible skin texture, gentle specular sheen, no gray cast, shadows open with detail."

---

## 1. Patient-clinician interactions and telehealth (Rank #1)

**1A — Telehealth at the kitchen table**
```
Medium close-up, slow push-in. A Black woman in her late 50s, deep brown skin (Fitzpatrick VI), short natural 4c TWA with silver at the temples, reading glasses, soft cardigan over a plain tee, sits at a sunlit kitchen table in a US suburban home talking with her doctor on a tablet propped against a fruit bowl. Beats: 0-3s she adjusts her glasses and nods while listening; 3-6s she asks a question, gesturing calmly with an open hand; 6-10s she smiles, relieved, and writes a short note on a paper pad. The tablet screen faces away or shows only a soft blurred video window, with no UI text. Setting: warm wood table, plants, morning window light. Camera: tripod-mounted slow dolly push-in from medium to medium close-up, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key, warm bounce fill from the table, exposure set for her face, rich undertones, no gray cast. Mood: calm, reassured, collaborative. 10s, 16:9 plus a native 9:16 pass (tighter medium close-up, face centered), 24fps, photoreal 4K. Ambient audio: quiet kitchen, distant birds, a soft murmured video-call voice. Avoid: on-screen text, logos, fear or pain framing, deformed hands.
```
*Stock title:* Black senior woman on telehealth video call with doctor at home kitchen table
*Keywords:* telehealth, telemedicine, virtual doctor visit, Black woman, senior patient, healthcare at home, tablet, natural hair, primary care, wellness

**1B — In-clinic consult, Black physician and patient (with green-screen variant)**
```
Over-the-shoulder shot, then a slow lateral slide. A Black male physician in his 40s, medium-dark brown skin, close-cropped hair and neat beard, white coat over a light blue shirt, sits beside (not across from) a Black male patient in his 60s, deep brown skin, salt-and-pepper short hair, flannel shirt. They look together at a tablet the doctor holds. Beats: 0-3s the doctor points to the tablet and explains; 3-6s the patient leans in and asks a question; 6-10s both nod and the doctor gives a reassuring hand on the forearm, with natural hands and five fingers each. Setting: bright modern US primary-care exam room, warm wood accents, potted plant, no clinical clutter. Variant: make the tablet screen a flat, evenly lit chroma-green rectangle for screen replacement, with no reflections and no hands crossing it. Camera: slow gimbal slide left-to-right, rack focus from the tablet to the patient's face. Lighting tuned for melanin-rich skin: soft overhead diffused key, warm practical lamp fill, faces exposed correctly, no fluorescent green cast. Mood: respectful, unhurried, trustworthy. 10s, 16:9 and 9:16, 24fps, 4K. Avoid: text, logos, morphing hands, sterile cold blue grade.
```
*Stock title:* Black doctor explaining results on tablet to senior Black male patient in clinic (green-screen screen version)
*Keywords:* doctor patient consultation, Black physician, Black patient, men's health, primary care, tablet, green screen, screen replacement, clinic, healthcare trust

**1C — Pharmacist counselling at the counter**
```
Medium shot, slow push-in, eye level. A Black female pharmacist in her 30s, deep brown skin, shoulder-length box braids tied back, white coat and lanyard with no readable text, counsels a Black woman customer in her 40s with medium-dark skin, a 4b afro puff and a mustard sweater. Beats: 0-3s the pharmacist slides a small unlabeled prescription bag across the counter; 3-6s she explains the dosage by tapping a blank instruction card; 6-10s the customer smiles, thanks her and tucks the bag into her tote. Background: softly blurred neighborhood pharmacy shelves with unbranded boxes and no readable labels. Camera: tripod slow push-in, 50mm look, shallow depth of field. Lighting tuned for melanin-rich skin: soft overhead key plus a warm bounce from the counter, faces correctly exposed, no green fluorescent cast, no gray. Mood: friendly, competent, community care. 8s, 9:16 (social ads) plus a 16:9 pass, 24fps, 4K. Ambient audio: gentle store hum, a soft door chime. Avoid: readable labels, logos, extra fingers.
```
*Stock title:* Black pharmacist counselling Black woman customer at neighborhood pharmacy counter
*Keywords:* pharmacist, pharmacy, prescription pickup, medication counselling, Black woman, healthcare worker, box braids, community pharmacy, patient education, vertical video

---

## 2. GRWM / morning routine with natural hair and skincare (Rank #2)

**2A — Bonnet off, wash-and-go refresh (women)**
```
Vertical locked-off mirror POV, medium close-up. A Black woman in her late 20s, deep brown skin (Fitzpatrick VI) with visible natural skin texture, 4c natural hair under a satin bonnet, wearing an oversized sleep tee. Beats: 0-2s she slips the satin bonnet off, revealing defined 4c coils; 2-5s she spritzes water and smooths leave-in through her hair with her fingers, coils springing back; 5-8s she fluffs and shapes her afro with a wide-tooth pick and gives a small satisfied smile into the mirror. Setting: small real apartment bathroom, white tiles, plants, unbranded bottles. Camera: static, mirror-perspective framing as if the phone is propped on the counter. Lighting tuned for melanin-rich skin: soft natural window light from the side, warm white bounce off the sink, exposure set for her face, rich undertones, hair texture and sheen visible, no gray cast. Mood: honest, relaxed, self-care. 8s, 9:16 first (plus a 16:9 pass), 30fps, 4K. Ambient audio: water spritz, soft morning room tone. Avoid: text, product logos, flickering hair texture, morphing fingers.
```
*Stock title:* Black woman removing satin bonnet and styling natural 4C hair in morning routine, vertical
*Keywords:* GRWM, get ready with me, natural hair, 4C hair, satin bonnet, morning routine, Black woman, hair care, self care, vertical video

**2B — Skincare layering on deep skin, close-up (men)**
```
Close-up to macro, gentle handheld. A Black man in his early 30s, very deep brown skin (Fitzpatrick VI) with natural pores and a few hyperpigmentation spots left unretouched, short 4c fade and a groomed beard, white towel around his neck. Beats: 0-3s he presses a clear gel cleanser into his cheeks with his fingertips; 3-6s macro of a moisturizer being smoothed along his jaw and beard line, catching a healthy sheen; 6-9s he looks into the mirror, relaxed, and lightly pats his face. Setting: modern home bathroom, matte black fixtures, unlabeled amber bottles. Camera: smooth handheld micro-movements, macro inserts at 100mm equivalent. Lighting tuned for melanin-rich skin: large soft key from a frosted window, warm reflector fill, highlights controlled so the skin glows without hot spots, natural texture kept (no plastic smoothing), no gray cast. Mood: calm, grounded, everyday self-care. 9s, 9:16 plus 16:9, 30fps, 4K. Seamless-loop option: end on the same neutral expression as frame 1. Avoid: before/after "fix" framing, logos, text, plastic skin.
```
*Stock title:* Black man skincare routine applying moisturizer on deep skin, close-up macro
*Keywords:* men's skincare, skincare routine, deep skin, dark skin, Black man, grooming, beard, moisturizer, melanin, dermatology

**2C — Getting dressed and out the door (cut-down sequence)**
```
Vertical sequence of quick handheld shots, medium to wide. A Black woman in her mid 30s, medium-dark brown skin, shoulder-length 4a twist-out, does the last steps of getting ready for work in a UK terraced-house bedroom. Beats: 0-2s she pulls on a camel blazer over a cream knit top; 2-4s she fastens small gold hoop earrings (stable jewelry, no warping); 4-6s she does a quick lip balm swipe and fluffs her twist-out in a full-length mirror; 6-8s she grabs a tote and walks out of frame, smiling. Setting: real lived-in bedroom with wardrobe, rug and rain-softened grey London daylight through a sash window. Camera: handheld, documentary-style, slight natural sway, match-cut feel. Lighting tuned for melanin-rich skin: soft overcast window key boosted with a warm practical lamp, faces exposed properly, no cool gray grade. Mood: confident, real, a Monday-morning energy. 8s, 9:16 first (plus a 16:9 pass, re-blocked wider), 30fps, 4K. Ambient audio: hangers clinking, distant traffic and rain. Avoid: text, brand labels, extra fingers, morphing earrings.
```
*Stock title:* Black British woman getting ready for work in bedroom, twist-out natural hair, vertical GRWM
*Keywords:* GRWM, getting dressed, morning routine, Black British woman, UK, natural hair, twist out, workwear, London home, vertical

---

## 3. Black dad caregiving b-roll (Rank #3)

**3A — Dad braiding daughter's hair**
```
Medium close-up, slow orbit on gimbal. A Black father in his mid 30s, deep brown skin, short locs pulled back, grey hoodie, sits on a sofa braiding the hair of his daughter, age 6, medium-dark skin, thick 4b hair parted into sections, who sits on a cushion on the floor between his knees wearing an age-appropriate striped T-shirt and leggings. Beats: 0-3s his fingers part a clean section with a rattail comb; 3-6s he braids carefully, focused and gentle; 6-10s the girl looks up and giggles, and he grins and taps her nose. Hands are natural with correct finger counts, and the braid forms steadily without morphing. Setting: warm US living room, afternoon light, picture books on the floor. Camera: smooth gimbal quarter-orbit, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key, warm lamp fill, exposure set for both faces, hair texture crisp, no gray. Mood: tender, patient, everyday love. 10s, 16:9 and 9:16, 24fps (alternate 60fps for slow motion), 4K. Ambient audio: soft giggles, cartoon murmur far off. Avoid: text, logos, styling that makes the child look older than 6.
```
*Stock title:* Black father braiding young daughter's natural hair at home
*Keywords:* Black father, dad braiding hair, father daughter, natural hair, hands-on dad, parenting, caregiving, family, fatherhood, childhood

**3B — Feeding baby, early morning**
```
Close-up to medium shot, slow motion. A Black father in his late 20s, very deep brown skin, short 4c fade, white tee, cradles his 6-month-old baby (deep brown skin, soft curls, plain onesie) in one arm while bottle-feeding at a sunny kitchen counter. Beats: 0-4s the baby feeds, tiny hand wrapped around dad's finger; 4-7s dad sways gently and hums, looking down; 7-10s the baby finishes and dad lifts the baby to his shoulder, kissing the top of the head. Setting: modern apartment kitchen, morning sun, coffee mug steaming, unbranded bottle. Camera: handheld-steady gimbal with a slow push, filmed at 120fps and played back as smooth slow motion. Lighting tuned for melanin-rich skin: low warm sunrise key through the window, white bounce from the counter, faces and skin glow preserved, shadows open. Mood: intimate, protective, quiet joy. 10s, 16:9 and 9:16, 120fps conformed to 24fps, 4K. Ambient audio: soft humming, city morning outside. Avoid: text, logos, extra fingers on baby or dad, the baby's face morphing.
```
*Stock title:* Black dad bottle-feeding baby in morning kitchen light, slow motion
*Keywords:* Black father, feeding baby, bottle feeding, newborn care, dad and baby, fatherhood, parenting, slow motion, morning, tender moment

**3C — School-run walk, hand in hand**
```
Wide to medium tracking shot, gimbal follow from the front. A Black father in his early 40s, medium-dark brown skin, low taper and glasses, navy peacoat, walks his son (age 8, deep brown skin, short twists, school backpack with no logos, puffer jacket) along a tree-lined autumn sidewalk in a Brooklyn-style brownstone neighborhood. Beats: 0-3s they walk hand in hand toward the camera; 3-6s the boy tells an animated story with big hand gestures and dad laughs; 6-10s they fist-bump at a school gate (no signage) and the boy jogs off, waving. Camera: smooth gimbal backward tracking at walking pace, then a slight hold as the boy runs away. Lighting tuned for melanin-rich skin: soft golden morning sun backlight with warm frontal bounce, faces exposed, no silhouetting, no gray. Mood: proud, playful, reliable. 10s, 16:9 and 9:16, 24fps, 4K. Ambient audio: crunching leaves, distant children's voices. Avoid: readable signs, logos, morphing hands, sports-dad cliché.
```
*Stock title:* Black father walking son to school on autumn morning, gimbal tracking
*Keywords:* school run, Black father and son, back to school, dad walking child, fatherhood, morning routine, autumn, urban neighborhood, parenting, family

---

## 4. Older Black adults: friendship and active ageing (Rank #4)

**4A — Walking group in the park (with drone establishing shot)**
```
Two-shot structure. Shot 1 (0-4s): drone establishing shot, slow forward glide over a green city park with a winding path at golden hour, revealing a group of five older Black adults walking briskly together. Shot 2 (4-10s): ground gimbal tracking at medium-wide. Subjects: women and men aged 62-78, deep to medium-dark brown skin, a woman with silver locs to the shoulder, a man with a white beard and flat cap, a woman with a short grey TWA, bright athleisure (no logos). Beats: they stride and swing their arms, one woman says something and the group bursts into laughter, two exchange a high-five. Setting: an Atlanta-style urban park, mature trees, lake in the background. Camera: drone slow push, then a gimbal backward track at chest height. Lighting tuned for melanin-rich skin: golden-hour sun from the side with warm natural bounce, faces exposed, silver hair glowing, no crushed shadows. Mood: energetic, joyful, social. 10s, 16:9 (plus a 9:16 ground-shot pass), 24fps, 4K. Ambient audio: birdsong, footsteps, laughter. Avoid: frailty cues, canes as the focus, text, logos.
```
*Stock title:* Group of older Black friends power walking in park at golden hour, drone and gimbal
*Keywords:* active ageing, senior friends, older Black adults, walking group, healthy lifestyle, retirement, silver locs, park, golden hour, drone

**4B — Dominoes and laughter on a porch**
```
Medium shot with slow dolly push-in, plus a close-up insert. Four Black men aged 65-80, deep brown skin, varied grey hair (one bald, one with white close-cropped hair, one with a grey goatee), button-down shirts and a straw hat, play dominoes at a wooden table on a shaded Caribbean-style veranda in Kingston, Jamaica. Beats: 0-3s one man slaps a domino down triumphantly; 3-6s the others react with exaggerated groans and laughter; 6-10s close-up as weathered hands shuffle the tiles, with correct anatomy and stable tiles. Setting: pastel-painted wooden house, bougainvillea, soft tropical afternoon. Camera: slow dolly push-in, then a static close insert. Lighting tuned for melanin-rich skin: bright shade with warm sunlight bouncing off the painted walls, faces well exposed, skin texture and smile lines visible, no harsh contrast. Mood: playful, competitive, brotherhood. 10s, 16:9 plus a native 9:16 pass (tighter on two players), 24fps, 4K. Ambient audio: tile clacks, laughter, distant street murmur, rustling leaves. Avoid: text, logos, morphing tiles, poverty framing.
```
*Stock title:* Senior Jamaican men playing dominoes and laughing on veranda in Kingston
*Keywords:* dominoes, older Black men, senior friendship, Jamaica, Caribbean, retirement, laughter, game, community, active ageing

**4C — Grandmother teaching granddaughter to cook**
```
Medium close-up, slow lateral slide. A Black grandmother in her early 70s, medium-dark brown skin, a natural grey afro under a printed headwrap, apron over a floral blouse, teaches her granddaughter (age 10, deep brown skin, two 4c puffs, age-appropriate T-shirt) to fold beef patties at a floured kitchen counter in a South London home. Beats: 0-3s grandma demonstrates crimping the pastry edge with a fork; 3-6s the girl tries, concentrating, tongue out; 6-10s grandma laughs proudly and squeezes her shoulder, and they hold up the slightly lopsided patty. Camera: slow gimbal slide along the counter, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key, warm overhead pendant fill, flour dust catching light, faces exposed, no gray. Mood: warm, heritage, playful pride. 10s, 16:9 and 9:16, 24fps, 4K. Ambient audio: kitchen clatter, giggles, oven hum. Avoid: text, packaging logos, extra fingers, frail-elder framing.
```
*Stock title:* Black British grandmother teaching granddaughter to make patties in London kitchen
*Keywords:* grandmother, granddaughter, cooking together, Black British, Jamaican-British, multigenerational, heritage cooking, kitchen, older Black woman, family tradition

---

## 5. Mental-health and wellbeing moments (Rank #5)

**5A — Therapy session, Black therapist and Black male client**
```
Wide static shot, then a slow push to a medium close-up. A Black male client in his late 30s, deep brown skin, short locs, a dark green overshirt, sits on a soft linen sofa across from a Black female therapist in her 50s, medium-dark skin, short silver-streaked natural hair, glasses, notepad on her lap. Beats: 0-4s he speaks slowly, looking down, hands loosely clasped; 4-7s he looks up and meets her eyes, and she nods warmly; 7-10s his shoulders release and a small, genuine smile appears. Setting: a calm, homey therapy office with plants, a bookshelf (no readable titles), a woven rug and late-afternoon window light, with no clinical sterility. Camera: locked-off tripod with an imperceptibly slow push-in. Leave negative space on the left of frame for copy. Lighting tuned for melanin-rich skin: soft window key, warm practical lamp fill, faces exposed, eyes catch light, no gray. Mood: vulnerable but dignified, hopeful. 10s, 16:9 and 9:16, 24fps, 4K. Ambient audio: quiet room tone, a muffled clock. Avoid: head-in-hands despair, crying cliché, text, logos.
```
*Stock title:* Black man talking with Black female therapist in calm counselling session
*Keywords:* therapy, mental health, Black men mental health, counselling, Black therapist, emotional wellbeing, vulnerability, hope, wellness, talk therapy

**5B — Men's peer support circle**
```
Medium-wide, slow 90-degree orbit. Five Black men aged 25-60, a range of deep to medium-dark brown skin, varied hair (a bald head, a high-top fade, waist-length locs, a grey beard), casual knitwear and jackets, sit on folding chairs in a circle in a warm community-center room in Birmingham, UK. Beats: 0-3s one younger man speaks while the others listen attentively; 3-6s the oldest man leans forward and places a supportive hand on his shoulder; 6-10s the group shares a gentle, knowing laugh and a couple of nods. Camera: slow gimbal orbit at seated eye level, shallow depth of field. Lighting tuned for melanin-rich skin: big soft window key and warm tungsten practicals, faces correctly exposed, no crushed shadows. Mood: brotherhood, trust, openness. 10s, 16:9 (plus 9:16), 24fps, 4K. Ambient audio: low voices, chair creaks. Avoid: aggressive postures, emotionless faces, readable posters, logos.
```
*Stock title:* Black men's mental health support group talking in community centre, UK
*Keywords:* men's support group, Black men, mental health, peer support, community, brotherhood, Black British, wellbeing, talking circle, masculinity

**5C — Journaling and meditation at sunrise (loopable)**
```
Medium shot, static then a gentle push, loopable. A Black woman in her early 40s, very deep brown skin, waist-length knotless braids in a loose bun, wearing a cream knit set, sits cross-legged on a floor cushion by a large window. Beats: 0-3s eyes closed, slow deep breath, shoulders rising and falling; 3-6s she opens her eyes and writes a few lines in a journal (page unreadable, soft-focus); 6-9s she sets the pen down, looks out the window with a calm half-smile, then closes her eyes again, matching the first frame for a seamless loop. Setting: minimalist apartment, plants, mug of tea steaming. Camera: tripod, very slow push-in. Keep the upper third clear for text placement. Lighting tuned for melanin-rich skin: low warm sunrise key through sheer curtains, soft white bounce, glowing skin with detail, no gray. Mood: peaceful, grounded, restorative. 9s, 9:16 first for wellness apps (plus 16:9), 24fps, 4K, seamless loop. Ambient audio: soft room tone, distant birds. Avoid: readable journal text, logos, morphing pen or fingers.
```
*Stock title:* Black woman journaling and meditating at sunrise, calm wellness loop, vertical
*Keywords:* meditation, journaling, mindfulness, mental wellness, self care, Black woman, morning routine, braids, calm, seamless loop

---

## 6. Multigenerational family meal / gathering (Rank #6)

**6A — Overhead Sunday dinner table (loopable)**
```
Top-down overhead shot, static with a very slow rotation, loopable. A long wooden dining table with a home-cooked Southern Sunday dinner: fried chicken, mac and cheese, collard greens, cornbread, sweet tea in glass pitchers. Hands of all ages reach in: a grandmother's deep brown hands with a gold wedding band, a teen's hands passing a dish, a child's small hands grabbing cornbread, an uncle's hands serving greens. Beats: 0-4s dishes pass clockwise; 4-8s serving spoons scoop and plates fill; 8-12s hands pause and join around the table for grace, then return to the starting arrangement for the loop. All hands have correct anatomy and stable rings, with no morphing. Camera: locked overhead rig, slow 10-degree clockwise rotation. Lighting tuned for melanin-rich skin: warm overhead pendant key, soft fill, skin tones rich across every age, food glistening. Mood: abundance, togetherness, tradition. 12s, 16:9 primary (plus a separately generated native 9:16 pass, not a crop), 24fps, 4K, seamless loop. Ambient audio: clinking cutlery, overlapping laughter. Avoid: text, branded packaging, extra fingers.
```
*Stock title:* Overhead Black family Sunday dinner, hands passing soul food dishes, seamless loop
*Keywords:* Sunday dinner, family meal, soul food, multigenerational family, Black family, overhead shot, table, togetherness, tradition, loop

**6B — Nigerian-British family gathering, slow lateral slide**
```
Medium-wide slow lateral dolly along a dining table. A Nigerian-British family of three generations in a semi-detached house in South-East London: a grandfather in his 70s in an agbada in muted blue, a grandmother in her late 60s in an ankara wrapper and gele, parents in their 40s in smart casual clothes, a teen girl with long braids, and a boy of 7 in a polo shirt. Skin tones range from deep to medium-dark brown. Beats: 0-3s mum sets down a steaming pot of jollof rice and everyone cheers; 3-6s the grandfather tells a story with expressive hands; 6-10s the whole table erupts in laughter and the boy leans on his grandmother. Setting: real family dining room with framed photos (faces not identifiable), a patterned tablecloth and evening light. Camera: slow dolly slide left-to-right at seated eye level. Lighting tuned for melanin-rich skin: warm overhead light, soft window fill, all faces exposed, rich fabric colors. Mood: joyful, rooted, loud love. 10s, 16:9 plus a native 9:16 pass (closer, two or three faces centered), 24fps, 4K. Ambient audio: laughter, plates, mixed English and Yoruba chatter. Avoid: costume-like or mixed-up textiles, text, logos.
```
*Stock title:* Nigerian-British multigenerational family sharing jollof rice dinner at home in London
*Keywords:* Nigerian British family, multigenerational, Black British, family dinner, jollof rice, African diaspora, London home, grandparents, culture, togetherness

**6C — Kitchen prep chaos before the meal (30-60s coverage, shot list)**
```
Generate as 4 linked 8s shots for a 30s+ sequence. Same family across shots: a Black grandmother (70s, deep brown skin, grey braids in a bun), her daughter (40s, medium-dark skin, short tapered natural cut), son-in-law (40s, deep brown skin, beard), two kids (9 and 13, natural hair, age-appropriate clothes). Shot 1: wide handheld of the busy US home kitchen, everyone moving, steam rising. Shot 2: close-up of grandma's hands seasoning a pot and the daughter tasting from a wooden spoon, both reacting with delight. Shot 3: medium shot of dad and the youngest kid setting the table, the kid balancing plates carefully. Shot 4: wide shot of everyone carrying dishes out of the kitchen, laughing. Camera: documentary handheld with gentle movement and natural rack focus. Lighting tuned for melanin-rich skin: warm practical kitchen lights plus window daylight, faces exposed, no gray. Mood: lively, real, affectionate. Each shot 8s, 16:9, plus native 9:16 passes of Shots 2 and 3, 24fps, 4K. Ambient audio: sizzling, chatter, cabinet doors. Avoid: text, logos, identity drift between shots (keep faces and wardrobe consistent).
```
*Stock title:* Black multigenerational family cooking together in busy kitchen before dinner, sequence
*Keywords:* family cooking, kitchen, multigenerational family, Black family, holiday prep, grandmother, home life, togetherness, b-roll sequence, candid

---

## 7. Black professionals in collaborative work (Rank #7)

**7A — Black-led strategy meeting, rack focus**
```
Medium shot with rack focus, slow dolly push. A Black woman manager in her mid 40s, deep brown skin, a sleek natural 4c low bun, emerald blouse and black trousers, leads a meeting at a glass-walled conference table with a Black-majority team: a Black man in his 30s with a tapered fro and glasses, a Black woman in her 20s with locs, a Black man in his 50s with a grey beard, and one South Asian colleague. Beats: 0-3s she gestures to a blank wall display, explaining; 3-6s focus racks to the young woman with locs, who adds an idea, and the manager points to her approvingly; 6-10s the team nods and laughs, and the older colleague jots a note. Setting: bright modern US office, plants, city view softly blurred. Camera: slow dolly push-in with a deliberate rack focus. Lighting tuned for melanin-rich skin: large soft window key, warm practical fill, every face exposed, no gray office-fluorescent cast. Mood: confident, collaborative, belonging. 10s, 16:9 (corporate) plus 9:16 (LinkedIn/TikTok), 24fps, 4K. Ambient audio: low office murmur. Avoid: readable screens or whiteboard text, logos, lone-token composition.
```
*Stock title:* Black woman manager leading collaborative team meeting in modern office
*Keywords:* Black leadership, team meeting, Black professionals, collaboration, woman manager, workplace belonging, corporate, office, diversity at work, teamwork

**7B — Pair programming close-ups**
```
Close-up to medium two-shot, handheld-steady. Two Black software engineers, a woman in her late 20s (very deep brown skin, waist-length knotless braids, oversized cardigan) and a man in his early 30s (medium-dark skin, short twists, hoodie with no logos), share one desk with dual monitors. Beats: 0-3s insert close-up of her hands typing on a keyboard, with screens showing soft blurred abstract code-like color blocks and no readable text; 3-6s he points to the screen and asks something, and she explains with a hand gesture; 6-9s they both lean back and laugh as the issue resolves, and fist-bump. Setting: casual tech office, warm wood, headphones on desk, plants. Camera: steady handheld, shallow depth of field, rack focus from monitor to faces. Lighting tuned for melanin-rich skin: monitor glow balanced by a warm desk lamp and window key so faces are not blue or underexposed, rich undertones. Mood: focused, friendly, competent. 9s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: keyboard clicks, quiet office. Avoid: readable code or UI, logos, morphing fingers on keys.
```
*Stock title:* Two Black software engineers pair programming at dual monitors in tech office
*Keywords:* pair programming, software engineer, Black women in tech, Black developer, coding, technology, tech office, collaboration, STEM, startup

**7C — Hallway mentoring walk-and-talk**
```
Medium tracking shot, gimbal walking backward. A Black male senior executive in his late 50s, deep brown skin, white close-cropped hair and beard, charcoal suit with no tie, walks and talks with a Black woman early-career analyst in her mid 20s, medium-dark skin, 4b afro, blazer and carrying a laptop, through a sunlit corridor of a London office. Beats: 0-3s they walk side by side, she asks a question; 3-6s he stops, turns to her and offers advice with an open-handed gesture; 6-10s she smiles and nods, and they continue walking, laughing. Camera: smooth gimbal backward track, then a brief hold on the stop. Lighting tuned for melanin-rich skin: soft daylight through tall windows with warm bounce from pale walls, faces exposed, no silhouettes against the windows. Mood: supportive, aspirational, belonging. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: footsteps, distant office chatter. Avoid: readable signage, lanyards with text, logos.
```
*Stock title:* Senior Black executive mentoring young Black woman colleague in office hallway
*Keywords:* mentoring, mentorship, career development, Black executive, Black professional woman, walk and talk, office, leadership, UK workplace, belonging

---

## 8. Black small-business owner BTS (Rank #8)

**8A — Opening the bakery at dawn (vertical sequence)**
```
Vertical handheld documentary sequence. A Black woman baker in her late 30s, deep brown skin, locs wrapped in a patterned headwrap, flour-dusted denim apron over a white tee, opens her small bakery at dawn in a US neighborhood. Beats: 0-3s she unlocks the glass door from inside and turns the lights on (door sign is blank or reversed, no readable text); 3-6s she slides a tray of golden croissants into the display case; 6-10s she wipes the counter and smiles at the first customer arriving out of frame. Setting: cozy bakery, exposed brick, chalkboard menu blurred to unreadable, warm pendant bulbs. Camera: handheld, documentary feel, slight sway, close and medium shots. Lighting tuned for melanin-rich skin: blue-hour exterior light contrasted with warm interior tungsten, faces exposed and warm, no gray. Mood: proud, hardworking, welcoming. 10s, 9:16 first (plus 16:9), 30fps, 4K. Ambient audio: keys, door chime, oven fan. Avoid: readable signs or menu, logos, extra fingers.
```
*Stock title:* Black woman bakery owner opening her shop at dawn, behind the scenes, vertical
*Keywords:* small business owner, Black-owned business, bakery, entrepreneur, behind the scenes, BTS, opening shop, Black woman, local business, vertical

**8B — Packing e-commerce orders (with timelapse)**
```
Two-part vertical clip. Part 1 (0-5s): overhead timelapse of a home studio desk as a Black man in his late 20s, medium-dark skin, short 4c curls, cream knit sweater, packs dozens of kraft boxes, the pile growing quickly. Part 2 (5-10s): real-time medium close-up as he places a handmade candle in tissue paper, tucks in a blank thank-you card, seals the box, and gives a satisfied small nod. Setting: a converted spare room in Accra, Ghana, with shelves of unlabeled candles, plants and afternoon sun. Camera: locked overhead for the timelapse, then handheld close for the real-time part. Lighting tuned for melanin-rich skin: warm afternoon window key, white card bounce, face exposed, wax and hands detailed. Mood: hustle, craft, pride. 10s, 9:16 (plus 16:9), timelapse section rendered at accelerated speed, 30fps, 4K. Ambient audio: tape gun, rustling paper. Avoid: readable labels, brand names, morphing boxes or hands.
```
*Stock title:* Ghanaian entrepreneur packing handmade candle orders at home studio in Accra, timelapse
*Keywords:* e-commerce, small business, packing orders, Ghanaian entrepreneur, Accra, handmade, Black-owned business, home business, timelapse, BTS

**8C — Barbershop owner ringing up a customer**
```
Medium shot, handheld, then a close insert. A Black barbershop owner in his mid 40s, deep brown skin, bald with a neat salt-and-pepper beard, black barber smock, finishes with a regular customer (a Black man in his 30s, fresh high-top fade). Beats: 0-3s he brushes off the customer's neck and spins the chair to the mirror; 3-6s the customer checks the cut and grins, they dap; 6-10s close-up as the customer taps his phone on a small card reader (screen blank) and the owner says thanks with a warm laugh. Setting: a Chicago-style neighborhood barbershop, vintage chairs, framed photos (faces not identifiable), warm wood. Camera: handheld documentary, natural movement, 35mm look. Lighting tuned for melanin-rich skin: warm overhead lights with soft mirror bounce, skin and fade detail crisp, no gray or green cast. Mood: community, pride, regulars. 10s, 9:16 plus 16:9, 30fps, 4K. Ambient audio: clipper buzz fading, friendly chatter. Avoid: readable signs, logos, extra fingers.
```
*Stock title:* Black barbershop owner finishing haircut and taking contactless payment from customer
*Keywords:* barbershop, barber, small business owner, Black-owned business, contactless payment, haircut, fade, community, entrepreneur, local business

---

## 9. Black girls at play and learning (Rank #9)

**9A — Double Dutch jump rope, slow motion**
```
Medium-wide shot, slow motion. Three Black girls aged 8-10, a range of deep to medium-dark skin, hair in age-appropriate styles (two puffs with bobbles, cornrows with beads, a short afro), wearing T-shirts, shorts and sneakers with no logos, play double Dutch on a sunny schoolyard. Beats: 0-3s two girls turn the ropes while the third jumps in; 3-7s she jumps, beads swinging, laughing with her mouth open; 7-10s she skips out and the turners cheer and switch places. Ropes stay continuous with no breaking or morphing. Setting: US urban schoolyard with painted hopscotch lines (no text), chain-link fence softly blurred, trees. Camera: low-angle tripod, filmed at 120fps and played back as smooth slow motion. Lighting tuned for melanin-rich skin: bright afternoon sun with a soft scrim, warm bounce from the ground, faces exposed, no squinting harshness. Mood: carefree, innocent, pure joy. 10s, 16:9 and 9:16, 120fps conformed to 24fps, 4K. Ambient audio: rope slaps, giggles, chanting rhythm. Avoid: adultified styling or poses, text, logos, extra limbs.
```
*Stock title:* Black girls playing double Dutch jump rope in schoolyard, slow motion
*Keywords:* Black girls, double Dutch, jump rope, childhood, play, joy, schoolyard, friendship, slow motion, kids

**9B — Science experiment in class**
```
Medium close-up, gentle handheld. A Black girl, age 9, very deep brown skin, 4c hair in two thick braids with bows, safety goggles, an oversized lab coat over a school jumper, does a baking-soda volcano experiment with her friend (age 9, medium-dark skin, a puff and headband) at a classroom table. Beats: 0-3s she carefully pours vinegar from a beaker, eyes wide; 3-6s foam erupts and both girls gasp and jump back laughing; 6-9s she pushes her goggles up and high-fives her friend, then points at the foam explaining like a scientist. Setting: bright UK primary-school classroom, posters blurred and unreadable, a Black woman teacher softly in the background, smiling. Camera: handheld at the children's eye level, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key with warm fill, faces exposed, goggles without glare over the eyes. Mood: curious, delighted, smart. 9s, 16:9 and 9:16, 24fps, 4K. Ambient audio: fizzing, gasps, classroom murmur. Avoid: readable text, logos, morphing beakers or hands.
```
*Stock title:* Young Black girls doing volcano science experiment in classroom
*Keywords:* Black girls, STEM, science experiment, girls in science, classroom, primary school, curiosity, learning, education, UK school

**9C — Soccer practice, scoring a goal**
```
Wide to medium tracking shot, slow motion for the goal. A Black girl, age 11, deep brown skin, short locs tied up with a hair tie, plain teal jersey and shin guards with no logos or numbers, plays in a girls' soccer practice with teammates of mostly Black girls aged 10-12. Beats: 0-4s she dribbles past a defender; 4-7s she strikes the ball into the goal (slow motion, ball path clean); 7-10s she spins and runs to teammates, who rush in for a group hug, laughing. Setting: suburban Lagos, Nigeria community pitch with green grass, a goal net and late-afternoon light, palms in the background. Camera: gimbal tracking at a run, cut to 120fps slow motion for the strike and celebration. Lighting tuned for melanin-rich skin: low warm sun from the side, natural bounce off the grass, faces exposed, no silhouettes. Mood: determined, triumphant, team joy. 10s, 16:9 and 9:16, 24fps with 120fps slow-motion section, 4K. Ambient audio: whistle, cheering, ball thump. Avoid: logos, numbers or text, adultified styling, morphing ball or limbs.
```
*Stock title:* Nigerian girl scoring goal at youth soccer practice in Lagos, slow motion celebration
*Keywords:* girls soccer, youth sports, Black girls, Nigeria, Lagos, football, team, celebration, slow motion, childhood

---

## 10. Outdoors: hiking, camping, gardening, beach (Rank #10)

**10A — Women's hiking group, drone reveal**
```
Two-shot structure. Shot 1 (0-5s): drone wide reveal rising over a forested ridge at golden hour, discovering a line of six Black women hikers on a rocky trail. Shot 2 (5-10s): ground gimbal medium shot tracking alongside them. Subjects: women aged 25-55, deep to medium-dark skin, hair in locs, a 4c afro under a bucket hat, braids in a ponytail, and a plus-size woman leading; technical hiking gear, backpacks and poles, no logos. Beats: they climb the last switchback, the leader turns and beckons, and they reach the summit and spread their arms at the view, laughing. Setting: Blue Ridge-style US mountain trail, autumn foliage. Camera: drone slow ascending push, then gimbal side-track. Lighting tuned for melanin-rich skin: golden-hour side light with natural bounce, faces exposed, no backlit silhouettes. Mood: adventurous, empowered, free. 10s, 16:9 (outdoor brands) plus a 9:16 ground pass, 24fps, 4K. Ambient audio: wind, boots on rock, laughter. Avoid: logos, text, morphing poles or limbs.
```
*Stock title:* Group of Black women hikers reaching mountain summit at golden hour, drone reveal
*Keywords:* hiking, Black women outdoors, hiking group, nature, adventure, mountain, outdoor recreation, drone, golden hour, plus size hiker

**10B — Family camping by the lake**
```
Medium-wide shot, slow dolly, dusk into blue hour. A Black family of four camps lakeside: dad (40, deep brown skin, beard, flannel), mum (38, medium-dark skin, 4a curls under a beanie, fleece), a son (10, tapered twists) and a daughter (6, puffs), all in outdoor wear with no logos. Beats: 0-3s dad lights a small campfire in a stone ring; 3-6s the kids toast marshmallows on sticks, the daughter's catches fire and she squeals, laughing; 6-10s mum wraps a blanket around both kids as the lake glows behind them. Setting: pine-forest lakeshore with a dome tent and string lanterns. Camera: slow dolly push at seated height, shallow depth of field. Lighting tuned for melanin-rich skin: warm firelight key plus soft blue-hour ambient fill and a hidden warm bounce, faces clearly exposed, no muddy shadows. Mood: cozy, adventurous, family bonding. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: crackling fire, crickets, lapping water. Avoid: text, logos, morphing flames into faces, extra fingers.
```
*Stock title:* Black family camping and roasting marshmallows by lakeside campfire at dusk
*Keywords:* family camping, Black family outdoors, campfire, marshmallows, lake, nature, outdoor recreation, adventure, kids, dusk

**10C — Community garden harvest, slow motion**
```
Medium close-up to medium, gimbal with slow-motion inserts. A Black man in his late 60s, deep brown skin, a white beard, straw hat and denim overalls, harvests vegetables in an urban community garden with a Black woman in her 30s, medium-dark skin, locs in a high bun, a gardening apron. Beats: 0-3s he pulls a bunch of carrots from the soil, shaking dirt off (slow motion, soil falling); 3-6s she holds up a basket of collards and tomatoes, laughing; 6-10s they trade produce and she hands him a cut tomato to taste, and he nods, delighted. Setting: Detroit-style urban farm with raised beds, sunflowers and city rooftops beyond. Camera: gimbal moves with 120fps slow-motion inserts for the soil and water spray. Lighting tuned for melanin-rich skin: warm morning sun with soft shade from the hat filled by bounce off the produce, faces exposed, no crushed shadow under the brim. Mood: abundant, rooted, community. 10s, 16:9 plus 9:16, 24fps with 120fps slow-motion inserts, 4K. Ambient audio: birds, rustling leaves, laughter. Avoid: text, logos, extra fingers.
```
*Stock title:* Older Black man and woman harvesting vegetables in urban community garden
*Keywords:* community garden, urban farm, gardening, harvest, Black farmers, sustainability, older Black man, fresh produce, outdoors, slow motion

---

## 11. Pregnancy, birth support and newborn care (Rank #11)

**11A — Prenatal yoga with a doula**
```
Medium shot, slow push-in. A pregnant Black woman in her early 30s (about 30 weeks), deep brown skin, 4c hair in a puff, a soft sage sports top and leggings with no logos, does a gentle cat-cow stretch on a mat while her doula, a Black woman in her 50s with medium-dark skin and silver locs, guides her with a light hand on her back. Beats: 0-3s she inhales, arching slowly; 3-6s she exhales as the doula murmurs encouragement; 6-10s she sits back on her heels, hands on her belly, and the two share a warm smile. Setting: sunlit home studio, wood floors, plants, linen curtains. Camera: tripod slow push, shallow depth of field. Lighting tuned for melanin-rich skin: soft diffused window key, warm reflector fill, skin glowing with detail, no gray. Mood: calm, supported, empowered. 10s, 9:16 (maternal-health apps) plus 16:9, 24fps, 4K. Ambient audio: soft breathing, quiet room tone. Avoid: text, logos, morphing hands, medicalized framing.
```
*Stock title:* Pregnant Black woman doing prenatal yoga with Black doula at home
*Keywords:* prenatal yoga, pregnancy, doula, Black maternal health, pregnant Black woman, birth support, wellness, motherhood, self care, vertical

**11B — Partner support in late labor (tasteful)**
```
Close-up, intimate handheld. A Black woman in her late 20s in late labor at a birth center, medium-dark skin, braids tied up, in a modest hospital gown, sways while leaning on a birthing ball. Her partner, a Black man in his early 30s with deep brown skin, short locs and a grey tee, kneels behind her rubbing her lower back. Beats: 0-3s she breathes through a contraction, eyes closed, his hand pressing steadily; 3-6s she exhales and rests her forehead on his shoulder; 6-9s he whispers encouragement and kisses her temple, and she gives a tired, grateful smile. Framing: shoulders-up and hands only, tasteful, no exposure. Setting: warm, homey birth-center room with dim lamps and fairy lights. Camera: gentle handheld, close, shallow depth of field. Lighting tuned for melanin-rich skin: low warm lamplight key with soft fill, faces readable in the low light, no crushed shadows. Mood: tender, strong, together. 9s, 9:16 plus 16:9, 24fps, 4K. Ambient audio: slow breathing, soft murmurs. Avoid: pain or fear framing, graphic content, text, logos.
```
*Stock title:* Black partner rubbing pregnant woman's back during labor at birth center
*Keywords:* labor support, birth partner, Black couple, childbirth, Black maternal health, birth center, pregnancy, tender, support, doula care

**11C — Newborn skin-to-skin at home**
```
Close-up, slow motion, soft focus. A Black mother in her mid 30s, very deep brown skin, short natural hair, relaxed in a loose open cardigan, holds her newborn (2 weeks old, deep brown skin, soft dark hair, in a diaper only) skin-to-skin on her chest under a knit blanket, framed tastefully from the shoulders up. Beats: 0-4s the baby stirs and nuzzles; 4-7s the mother strokes the baby's back with one finger, gazing down; 7-10s she closes her eyes and smiles as the baby settles. Setting: a bedroom with white linen and morning light. Camera: tripod-steady, very slow push, filmed at 60fps and conformed to slow motion. Lighting tuned for melanin-rich skin: soft window key through sheer curtains, warm white bounce, both skin tones rich and detailed, no gray, no blown highlights. Mood: bonding, peace, love. 10s, 9:16 plus 16:9, 60fps conformed to 24fps, 4K, loopable (baby returns to the settled position). Ambient audio: tiny baby sighs, room tone. Avoid: nudity beyond tasteful framing, text, logos, morphing baby features.
```
*Stock title:* Black mother holding newborn skin-to-skin at home, slow motion
*Keywords:* skin to skin, newborn, Black mother, postpartum, bonding, motherhood, baby, Black maternal health, tender moment, slow motion

---

## 12. Disabled Black people in daily life and work (Rank #12)

**12A — Wheelchair user commuting and arriving at work**
```
Medium tracking shot at seated eye level (never looking down). A Black woman in her early 30s, deep brown skin, shoulder-length locs, a burgundy blazer and black trousers, a messenger bag on her lap, propels her lightweight manual wheelchair along a city sidewalk and into a modern office lobby. Beats: 0-3s she rolls confidently along the sidewalk, sipping from a reusable cup (no logo); 3-6s automatic glass doors slide open and she rolls in; 6-10s she waves to a Black male colleague (late 20s, medium-dark skin) at the elevator and they laugh and chat as the doors open. Setting: downtown Toronto-style street, then a bright lobby. Camera: gimbal held at her eye level, tracking alongside. Wheelchair wheels stay round and consistent, with no warping. Lighting tuned for melanin-rich skin: soft overcast daylight outside, warm lobby light inside, faces exposed throughout. Mood: independent, professional, everyday. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: city traffic, lobby echo. Avoid: inspiration framing, pity, medical settings, text, logos.
```
*Stock title:* Black woman wheelchair user commuting to work and greeting colleague in office lobby
*Keywords:* wheelchair user, disability, disabled professional, Black woman, commute, workplace inclusion, accessibility, independence, city life, everyday

**12B — Deaf friends signing at a café**
```
Medium two-shot, static then a slow push. Two Deaf Black friends in their mid 20s, a woman (very deep brown skin, a bright yellow headwrap) and a man (medium-dark skin, short twists, a denim jacket), sit at a café window table communicating in American Sign Language. Beats: 0-3s she signs an animated story with clear, expressive hand shapes; 3-6s he reacts with wide eyes and signs back; 6-10s both burst into laughter, and she taps the table for emphasis. Hands must render clearly with correct finger counts and natural, fluid motion (no morphing), framed to show full hands and faces. Setting: a cozy café in Washington DC with plants and lattes on the table (no logos). Camera: tripod, slow push, framing wide enough for full signing space. Lighting tuned for melanin-rich skin: soft window daylight key, warm interior fill, faces and hands well exposed, no backlit silhouette from the window. Mood: friendship, humor, connection. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: café ambience only. Avoid: text, captions, logos, deformed hands.
```
*Stock title:* Deaf Black friends laughing and talking in sign language at café
*Keywords:* Deaf, sign language, ASL, Deaf community, disability, Black friends, café, friendship, communication, inclusion

**12C — Adaptive sport: wheelchair basketball practice**
```
Wide to medium, gimbal at seated height, slow-motion shot. A mixed-gender adaptive basketball team, mostly Black players aged 20-45, deep to medium-dark skin, plain grey and navy sports jerseys with no numbers or logos, in sports wheelchairs. Featured: a Black man in his 30s, deep brown skin, a beard and fade, and a Black woman in her 20s, medium-dark skin, braids in a ponytail. Beats: 0-4s fast passing drill and wheels spinning; 4-7s she drives to the basket and shoots (slow motion, ball arcing cleanly); 7-10s the ball goes in and teammates roll in for high-fives, laughing. Setting: a Manchester, UK community sports hall, wood floor, high windows. Camera: gimbal at seated eye level, 120fps slow motion for the shot. Lighting tuned for melanin-rich skin: bright diffused hall light plus window shafts, faces exposed, no flat gray. Mood: athletic, team spirit, fun. 10s, 16:9 plus 9:16, 24fps with 120fps slow-motion section, 4K. Ambient audio: squeaking wheels, ball bounces, cheers. Avoid: inspiration-porn framing, text, logos, warped wheels.
```
*Stock title:* Black wheelchair basketball players at team practice in UK sports hall, slow motion
*Keywords:* wheelchair basketball, adaptive sports, disability sport, Black athletes, team, inclusion, UK, Paralympic-style, slow motion, active lifestyle

---

## 13. Contemporary African city life (Rank #13)

**13A — Lagos skyline drone and traffic timelapse**
```
Drone aerial, slow forward push combined with a timelapse. Lagos, Nigeria: a wide sunset aerial over the Lekki-Ikoyi link bridge area and the Victoria Island skyline (generic modern towers, no readable signage or logos), with traffic flowing in light trails. Beats: 0-4s drone glides forward over the lagoon toward the skyline; 4-8s it transitions into a hyperlapse as the sky shifts from golden to blue hour and the city lights come on; 8-10s it holds on the glowing skyline, ending on a frame that matches the start's composition for looping. Camera: smooth drone push with a hyperlapse section. Lighting: rich golden-to-blue-hour transition, warm city lights, clean highlights. Mood: dynamic, modern, ambitious. 10s, 16:9 (corporate and banking) plus a native 9:16 vertical drone pass, 24fps, 4K, loopable. Ambient audio: distant city hum, horns softened. Avoid: poverty or slum framing, readable billboards, logos, warped buildings.
```
*Stock title:* Lagos Nigeria skyline and bridge traffic at sunset, drone hyperlapse
*Keywords:* Lagos, Nigeria, African city, skyline, drone, hyperlapse, traffic, Victoria Island, urban Africa, business

**13B — Nairobi fintech user on a matatu**
```
Medium close-up, handheld, inside a moving vehicle. A Kenyan woman in her late 20s, deep brown skin, short natural hair dyed honey brown, a smart blazer over a patterned top, sits by the window of a colorful Nairobi matatu (minibus) on her commute. Beats: 0-3s she glances out at passing city streets; 3-6s she taps her phone to send a mobile payment (screen shows abstract blurred color blocks, no readable UI), then gives a satisfied nod; 6-9s she pockets the phone and smiles out of the window as the matatu rolls past modern buildings. Setting: Nairobi CBD morning, bright interior decor (no readable text or branding). Camera: handheld with natural vehicle vibration, window light flicker. Lighting tuned for melanin-rich skin: dappled morning sun through the window with warm interior bounce, face exposed, no blown-out window. Mood: modern, efficient, upbeat. 9s, 9:16 (lifestyle) plus 16:9, 30fps, 4K. Ambient audio: engine rumble, street sounds. Avoid: readable phone UI, logos, text, morphing fingers.
```
*Stock title:* Kenyan woman using mobile payment app on phone while commuting by matatu in Nairobi
*Keywords:* Nairobi, Kenya, fintech, mobile payment, mobile money, commute, matatu, African woman, digital banking, urban Africa

**13C — Accra office team and market mobile payments (two-shot set)**
```
Generate as two 8s shots. Shot 1: medium gimbal slide through a bright Accra, Ghana startup office; a Ghanaian team in their 20s-40s, deep to medium-dark skin, a mix of kente-accent shirts and modern business casual, gathers around a laptop (screen blurred); a woman lead in a tailored dress with braids explains, and the team claps. Shot 2: medium close-up handheld at Makola-style market stall; a Ghanaian woman trader in her 40s, deep brown skin, ankara headwrap and dress, holds up her phone so a young male customer (20s, short fade) can scan to pay (screen blurred), then hands him a bag of fresh tomatoes with a warm laugh. Camera: shot 1 slow gimbal slide; shot 2 documentary handheld. Lighting tuned for melanin-rich skin: shot 1 bright window daylight with warm fill; shot 2 open shade under a market umbrella with warm bounce, faces exposed, colors vivid. Mood: enterprising, modern, connected. Each shot 8s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: office chatter; market bustle. Avoid: poverty framing, readable text or UI, logos.
```
*Stock title:* Ghanaian startup team in Accra office and market trader taking mobile payment
*Keywords:* Accra, Ghana, African business, startup, mobile money, market, fintech, digital payments, Ghanaian, modern Africa

---

## 14. Afro-Latin American and Afro-Brazilian lifestyle (Rank #14)

**14A — Morning run on the Salvador waterfront (loopable)**
```
Medium tracking shot, gimbal, loopable. An Afro-Brazilian woman in her mid 30s, deep brown skin, 4b hair in a high puff, a coral running top and black leggings (no logos), runs along the seafront promenade of Salvador, Bahia at sunrise, with the ocean and a historic lighthouse silhouette softly in the background. Beats: 0-3s she runs toward the camera, focused; 3-6s she passes another Afro-Brazilian runner (man, 40s, bald, medium-dark skin) and they exchange a friendly nod; 6-9s she slows, checks her pace on a plain smartwatch (blank face), breathes and smiles at the sea; she resumes the starting stride for the loop. Camera: gimbal backward track at running pace. Lighting tuned for melanin-rich skin: warm low sunrise as a side key, sea reflection as natural fill, sweat sheen with detail, faces exposed. Mood: healthy, energized, everyday wellness. 9s, 16:9 plus 9:16, 30fps, 4K, seamless loop. Ambient audio: waves, footsteps, seagulls. Avoid: samba, capoeira or ritual defaults, text, logos.
```
*Stock title:* Afro-Brazilian woman jogging on Salvador Bahia seafront at sunrise, loop
*Keywords:* Afro-Brazilian, Salvador, Bahia, Brazil, running, morning jog, healthy lifestyle, wellness, Black Latin American, loop

**14B — São Paulo office collaboration**
```
Medium shot, slow dolly push with rack focus. A team of Afro-Brazilian professionals in a modern São Paulo coworking space: a woman lead in her early 40s (very deep brown skin, waist-length braids, a mustard blazer), a man in his 30s (medium-dark skin, short twists, glasses), and a woman in her 20s (deep brown skin, shaved head, big earrings). Beats: 0-3s the lead sketches on a glass board with no readable writing; 3-6s focus racks to the young woman, who adds an idea, and everyone leans in; 6-10s they laugh and the lead high-fives the young man. Setting: industrial-chic office, plants, Avenida Paulista-style high-rises softly visible through the windows. Camera: slow dolly push, rack focus. Lighting tuned for melanin-rich skin: soft daylight key with warm practicals, faces and skin tones rich. Mood: ambitious, collaborative, contemporary. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: low office murmur in Portuguese. Avoid: tokenized multi-ethnic framing (Afro-Brazilians are the protagonists), text, logos.
```
*Stock title:* Afro-Brazilian business team collaborating in São Paulo coworking office
*Keywords:* Afro-Brazilian, São Paulo, Brazil, business team, professionals, coworking, collaboration, Black Latin American, leadership, office

**14C — Family cooking in Cartagena**
```
Medium-wide shot, slow lateral slide. An Afro-Colombian family in Cartagena, Colombia: a grandmother in her 60s (deep brown skin, grey curls under a bright headscarf), her son in his late 30s (medium-dark skin, a beard), his wife (deep brown skin, braids) and two children (7 and 11), all cook together in a bright tiled kitchen. Beats: 0-3s grandma fries patacones (plantain) in a pan while the boy watches; 3-6s mum squeezes lime over a fish dish and dad laughs; 6-10s the girl sneaks a patacón, and grandma pretends to scold her and then laughs, hugging her. Setting: a colonial-style house kitchen with turquoise tiles, a window onto a colorful street, and afternoon tropical light. Camera: slow gimbal lateral slide. Lighting tuned for melanin-rich skin: warm sun spill plus soft bounce from pale walls, faces exposed, steam catching light. Mood: warm, playful, family pride. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: sizzling, Spanish chatter, laughter. Avoid: dance or ritual clichés, text, logos.
```
*Stock title:* Afro-Colombian family cooking patacones together in Cartagena kitchen
*Keywords:* Afro-Colombian, Afro-Latino, Cartagena, Colombia, family cooking, Black Latin American, multigenerational, kitchen, food, home life

---

## 15. Holiday and celebration scenes (Rank #15)

*Shoot or generate 3-6 months ahead of the date. More date-specific prompts are in the Seasonal section below.*

**15A — Summer backyard cookout**
```
Medium-wide shot, gimbal glide, plus a slow-motion insert. A Black extended family and friends cookout in a US backyard: an uncle in his 50s at the grill (deep brown skin, a bucket hat, an apron), an aunt in her 60s (medium-dark skin, silver locs), cousins in their 20s-30s with a range of natural hairstyles, and kids running through a sprinkler. Beats: 0-3s the uncle flips ribs and burgers as smoke drifts; 3-6s slow-motion insert of kids leaping through the sprinkler, droplets sparkling; 6-10s the aunt carries out a tray of watermelon and red drinks and the group cheers. Setting: green yard, string lights, folding tables with checked cloths, late afternoon. Camera: gimbal glide through the party, 120fps slow motion for the sprinkler. Lighting tuned for melanin-rich skin: golden late-afternoon sun with natural bounce, faces exposed, no squinting harshness. Mood: celebratory, carefree, community. 10s, 16:9 plus 9:16, 24fps with 120fps slow-motion insert, 4K. Ambient audio: laughter, sizzle, kids squealing. Avoid: text, logos, branded cans, dad-only-at-the-grill framing (others cook too).
```
*Stock title:* Black family and friends backyard cookout with grill and sprinkler, summer celebration
*Keywords:* cookout, barbecue, Black family, summer, celebration, family reunion, backyard party, Juneteenth, friends, slow motion

**15B — Christmas morning gift opening**
```
Medium shot, slow push-in, warm and cozy. A Black family in pajamas on Christmas morning: dad (late 30s, deep brown skin, short locs), mum (mid 30s, medium-dark skin, a satin-lined natural afro), a girl (7, 4c puffs) and a boy (4, short curls), plus grandpa (70, grey beard, a cardigan). Beats: 0-3s the girl tears open wrapping paper and gasps at a plain wooden dollhouse; 3-6s the boy climbs on grandpa's lap with a toy truck; 6-10s mum and dad exchange a look and a smile over mugs of cocoa as everyone laughs. Setting: living room with a decorated tree, warm fairy lights, a fireplace and stockings (no readable names or text). Camera: tripod slow push-in, shallow depth of field, bokeh from the lights. Lighting tuned for melanin-rich skin: warm tree and fireplace glow as key with soft window fill, faces exposed, rich undertones, no muddy shadows. Mood: magical, cozy, family love. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: paper ripping, giggles, crackling fire. Avoid: text, logos on toys or boxes, morphing presents.
```
*Stock title:* Black family opening Christmas presents in pajamas by the tree on Christmas morning
*Keywords:* Christmas morning, Black family, holidays, gifts, presents, Christmas tree, pajamas, festive, grandparents, cozy

**15C — New Year's Eve toast and sparklers (seamless loop)**
```
Medium close-up, slow motion, seamless loop. Five Black friends in their late 20s-30s at a rooftop New Year's Eve party: a woman in a gold sequin dress (very deep brown skin, a sculpted 4c afro), a man in a velvet blazer (medium-dark skin, a beard, a fade), a woman with long locs and red lipstick, a man with glasses and twists, and a plus-size woman in emerald satin. Beats: 0-3s they raise champagne flutes and clink in slow motion, bubbles catching light; 3-6s sparklers fizz and they laugh, heads tilted back; 6-9s confetti drifts down through the frame, returning to the raised-glass composition for the loop. Setting: city rooftop at night, bokeh skyline, string lights. Camera: tripod-steady, filmed at 120fps and conformed to slow motion. Lighting tuned for melanin-rich skin: warm sparkler and string-light key with a soft hidden fill, faces exposed in the night scene, glitter highlights controlled, no crushed blacks on skin. Mood: glamorous, joyful, celebratory. 9s, 16:9 (digital signage) plus 9:16, 120fps conformed to 24fps, 4K, seamless loop. Ambient audio: clinks, cheers, sparkler fizz. Avoid: text, readable "2027" signage, logos on bottles, morphing glasses.
```
*Stock title:* Black friends toasting champagne with sparklers at New Year's Eve rooftop party, slow-motion loop
*Keywords:* New Year's Eve, NYE party, celebration, toast, champagne, sparklers, Black friends, rooftop, slow motion, seamless loop

---

## Seasonal (research Section 4)

Generate and upload at least 3 months before each date. Tag holiday work as each platform asks (for example, Shutterstock's holiday tag). Per Section 5, item 13, balance seasonal clips with year-round everyday content. They're a supplement, not the main body of work.

| Date | Occasion | Prompt(s) | Upload by |
|---|---|---|---|
| Jan, 3rd Monday | MLK Day / day of service | S1 | Oct-Nov |
| February | Black History Month (US, Canada); Heart Month | S2, S3, S22 | Nov |
| Feb 14 | Valentine's Day | S4, S5 | Nov-Dec |
| March | Women's History Month / IWD (Mar 8); Ghana Independence (Mar 6) | S6, S21 | Dec |
| Apr 11-17 | Black Maternal Health Week | S7 | Jan |
| May | Mother's Day; Mental Health Awareness Month; Africa Day (May 25) | S8, S9, S21 | Feb |
| June | Juneteenth (Jun 19); Father's Day; Pride; Men's Health Month | S10, S11, S12, S13 | Mar |
| August | Black Breastfeeding Week; Back to School; Black Business Month; Jamaican Independence | S14, S15, S16, S21 | May |
| Aug, last weekend | Notting Hill Carnival (UK) | S17 | May |
| Sept-Oct | HBCU homecoming; Black History Month UK (Oct); Sickle Cell (Sept); Breast Cancer (Oct); Nigerian Independence (Oct 1) | S18, S19, S21, S22 | Jun-Jul |
| Nov 20 | Dia da Consciência Negra (Brazil) | S20 | Aug |
| November | Thanksgiving / Friendsgiving; Diabetes Month | S23, S22 | Aug |
| December | Christmas (Black Santa); Kwanzaa (Dec 26-Jan 1); NYE (see 15C) | S24, S25 | Sept |

**S1 — MLK Day of Service: intergenerational community clean-up**
```
Medium-wide gimbal tracking shot, then a medium close-up. A crisp January morning in a Philadelphia-style neighborhood park. A Black community volunteer group: a retired man in his 70s (deep brown skin, white beard, wool cap), a woman in her 40s (medium-dark skin, locs under a knit beanie), teens aged 14-16 and a girl of 8, all in plain winter coats and work gloves with no logos or text. Beats: 0-3s the teens and the elder plant a young tree together, the elder showing them how to tamp the soil; 3-6s the woman and the girl paint a fresh coat on a park bench; 6-10s the group steps back, admires the work and shares warm laughter, with breath visible in the cold air. Camera: gimbal tracking at chest height, then a slow push. Lighting tuned for melanin-rich skin: low winter sun as a warm side key with snow and pavement bounce, faces exposed, no gray winter grade. Mood: service, unity, hope. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: shovels, chatter, birds. Avoid: any likeness of Dr. King or other real people, readable banners or signs, logos.
```
*Stock title:* Black community volunteers of all ages planting tree on MLK Day of Service
*Keywords:* MLK Day, day of service, volunteering, community service, Black community, intergenerational, volunteers, tree planting, January, unity

**S2 — Black History Month: family visiting a museum**
```
Medium shot, slow dolly. A Black family visits a modern history and art museum: a mum in her 30s (deep brown skin, short natural cut, camel coat), a dad in his late 30s (medium-dark skin, glasses), a grandmother in her 70s (silver locs), and two kids (6 and 10). Beats: 0-3s they walk slowly past large abstract paintings and sculptures by unnamed artists (no readable placards); 3-6s the grandmother crouches beside the younger child and points at a sculpture, telling a story; 6-10s the older child looks up in wonder and the parents share a proud glance. Setting: a gallery with white walls and warm spotlights. Camera: slow dolly slide, shallow depth of field. Lighting tuned for melanin-rich skin: warm gallery spots with soft ambient bounce, faces exposed, no harsh top-light shadows on the eyes. Mood: pride, curiosity, heritage. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: hushed gallery echo. Avoid: readable placards, real artworks or artists, historical figures' likenesses, logos.
```
*Stock title:* Black multigenerational family exploring art museum together during Black History Month
*Keywords:* Black History Month, museum visit, Black family, heritage, culture, education, grandparents, kids, art gallery, February

**S3 — Black History Month: father and kids reading together**
```
Medium close-up, slow push-in. A Black dad in his early 40s (very deep brown skin, salt-and-pepper beard, a cozy sweater) reads a large illustrated picture book to his daughter (5, 4c puffs) and son (8, short twists) curled up on either side of him on a window seat. Beats: 0-3s he reads with an animated face, doing voices; 3-6s he turns the page (illustrations show Black children in colorful abstract scenes, no readable words) and the kids lean in; 6-10s both kids laugh and the daughter points at the page. Setting: a US home reading nook with bookshelves (spines blurred) and winter light. Camera: tripod slow push, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key with a warm reading-lamp fill, faces exposed, no gray. Mood: wonder, pride, closeness. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: page turns, giggles. Avoid: readable book titles or text, real book covers, logos.
```
*Stock title:* Black father reading picture book to young children in cozy home reading nook
*Keywords:* Black History Month, reading, Black father, children's books, family, literacy, kids, storytime, education, home

**S4 — Valentine's Day: older Black couple dancing in the kitchen**
```
Medium shot, slow gimbal orbit. A Black couple in their late 60s: the woman (deep brown skin, a short silver TWA, a red wrap dress) and the man (medium-dark skin, bald with a white mustache, a crisp shirt and suspenders). Beats: 0-3s he takes her hand from where she stands at the counter and pulls her into a slow dance; 3-6s they sway, she laughs and rests her head on his shoulder; 6-10s he spins her gently and they share a kiss on the cheek. Setting: a warm kitchen with a vase of red roses and candlelight on the table. Camera: slow gimbal orbit, shallow depth of field. Lighting tuned for melanin-rich skin: warm candle and pendant glow with soft fill, faces exposed, rich undertones. Mood: romantic, playful, enduring love. 10s, 16:9 plus 9:16, 24fps, 4K, loop option (return to the opening embrace). Ambient audio: soft room tone, a faint record crackle. Avoid: frailty cues, text, logos.
```
*Stock title:* Senior Black couple slow dancing in kitchen on Valentine's Day
*Keywords:* Valentine's Day, older couple, Black couple, romance, love, senior couple, dancing, anniversary, marriage, kitchen

**S5 — Valentine's Day: Black LGBTQ+ couple cooking dinner**
```
Medium two-shot, handheld-steady. Two Black men in their early 30s: one with deep brown skin, shoulder-length locs and a linen shirt; one with medium-dark skin, a short fade, glasses and a burgundy sweater. Beats: 0-3s they cook pasta together in a small apartment kitchen, one stirring sauce and the other chopping basil; 3-6s one feeds the other a taste from a wooden spoon and they laugh; 6-10s they clink wine glasses at a candlelit table. Setting: a cozy urban apartment with plants, warm string lights and red tulips. Camera: steady handheld, intimate, shallow depth of field. Lighting tuned for melanin-rich skin: warm practicals and candlelight with soft window fill, faces exposed, no muddy shadows. Mood: affectionate, everyday romance. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: sizzling, soft laughter. Avoid: stereotyped styling, text, logos, morphing hands.
```
*Stock title:* Black gay couple cooking romantic Valentine's dinner together at home
*Keywords:* Valentine's Day, LGBTQ couple, Black gay couple, romance, cooking together, date night, love, home, queer, relationship

**S6 — Women's History Month: Black woman electrician and apprentice**
```
Medium shot, gimbal push with close inserts. A Black woman master electrician in her mid 40s (very deep brown skin, short locs under a plain white hard hat, high-vis vest and work shirt with no logos) mentors a Black woman apprentice in her early 20s (medium-dark skin, braids in a low bun, safety glasses). Beats: 0-3s close-up of gloved hands stripping and connecting wires in a panel; 3-6s the master points out a detail and the apprentice nods and completes the connection; 6-10s the panel lights up, and they exchange a proud fist bump and grin. Setting: a bright commercial building site in progress. Camera: gimbal push, macro inserts on the hands. Lighting tuned for melanin-rich skin: daylight through open structure with a warm work-light fill, faces exposed under the hard hats, no shadowed eyes. Mood: skilled, confident, mentorship. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: site hum, tools. Avoid: text on vests or helmets, logos, morphing wires or fingers.
```
*Stock title:* Black woman electrician mentoring female apprentice on construction site
*Keywords:* Women's History Month, women in trades, electrician, Black woman, apprentice, mentoring, skilled trades, construction, International Women's Day, STEM

**S7 — Black Maternal Health Week: prenatal visit with a Black midwife**
```
Medium close-up, slow push-in. A pregnant Black woman in her late 20s (deep brown skin, a 4c afro, a soft dress, about 7 months) reclines on an exam couch while a Black midwife in her 40s (medium-dark skin, locs tied back, navy scrubs) checks the baby's heartbeat with a handheld Doppler. Her partner (Black man, 30s, short fade) holds her hand. Beats: 0-3s the midwife places the Doppler gently; 3-6s they listen and the mother's face lights up; 6-10s the partner squeezes her hand and the midwife smiles and says something reassuring. Setting: a warm, non-clinical birth-center room with wood, plants and soft blankets. Camera: tripod slow push, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key and warm lamp fill, faces exposed. Mood: empowered, safe, joyful. 10s, 9:16 plus 16:9, 24fps, 4K. Ambient audio: a fast fetal heartbeat whoosh, soft voices. Avoid: fear framing, readable screens or charts, logos.
```
*Stock title:* Black midwife checking baby heartbeat for pregnant Black woman and partner
*Keywords:* Black Maternal Health Week, prenatal care, midwife, pregnancy, Black mother, birth center, maternal health, expecting parents, healthcare, April

**S8 — Mother's Day: three generations of Black women**
```
Medium shot, slow motion, gimbal. Three generations of Black women in a sunlit backyard garden: a grandmother in her late 70s (deep brown skin, a white natural afro, a floral blouse), a mother in her late 40s (medium-dark skin, shoulder-length locs, a linen dress) and a daughter in her early 20s (very deep brown skin, long braids, a yellow sundress). Beats: 0-3s the daughter surprises them with a bouquet of peonies; 3-6s the grandmother laughs, hand to her chest; 6-10s all three embrace in a group hug, swaying. Camera: gimbal, 60fps conformed to slow motion, shallow depth of field. Lighting tuned for melanin-rich skin: warm late-afternoon backlight with front bounce, faces exposed, no silhouettes. Mood: love, legacy, gratitude. 10s, 16:9 plus 9:16, 60fps conformed to 24fps, 4K. Ambient audio: birds, laughter. Avoid: text, logos, "strong Black woman" overburdened framing.
```
*Stock title:* Three generations of Black women hugging in garden on Mother's Day, slow motion
*Keywords:* Mother's Day, three generations, Black women, grandmother, mother and daughter, family love, garden, flowers, celebration, slow motion

**S9 — Mental Health Awareness Month: friend check-in walk**
```
Medium two-shot, gimbal walking backward. Two Black men in their early 30s walk along a riverside path in spring: one with deep brown skin, a high-top fade and a navy jacket, and one with medium-dark skin, short locs and a grey hoodie. Beats: 0-3s they walk in comfortable silence and one glances over with concern; 3-6s he asks how his friend is really doing, and the friend pauses, then opens up, gesturing slowly; 6-10s the first friend listens, nods and puts an arm around his shoulder, and they both smile and keep walking. Setting: a London riverside path with green trees and soft morning light. Camera: smooth gimbal backward track. Leave negative space for copy. Lighting tuned for melanin-rich skin: soft overcast key with warm natural bounce, faces exposed. Mood: caring, open, hopeful. 10s, 9:16 plus 16:9, 24fps, 4K. Ambient audio: river, birds, footsteps. Avoid: despair clichés, aggressive or emotionless framing, text, logos.
```
*Stock title:* Black man checking in on friend's mental health during riverside walk
*Keywords:* Mental Health Awareness Month, friend check-in, Black men, mental health, friendship, support, wellbeing, conversation, walk, May

**S10 — Juneteenth: family reunion with red foods**
```
Wide-to-medium gimbal glide plus an overhead insert. A large Black family reunion in a Texas park pavilion on a sunny June afternoon. Subjects of all ages, from a great-grandmother in her 80s (deep brown skin, white hair under a sun hat) in a lawn chair, to toddlers, teens, aunties and uncles, in matching plain red, black and green T-shirts with no text or logos. Beats: 0-3s a gimbal glide past tables of red foods (red velvet cake, watermelon, strawberry soda in plain glass bottles, hibiscus tea, barbecue); 3-6s overhead insert of hands passing slices of red velvet cake; 6-10s the family gathers around the great-grandmother for a group hug and cheer. Camera: gimbal glide, overhead insert. Lighting tuned for melanin-rich skin: warm shade under the pavilion with bright fill from outdoor bounce, faces exposed across all skin tones. Mood: freedom, celebration, legacy. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: laughter, music from a distance, kids. Avoid: readable banners or shirts, brand logos, historical figures' likenesses.
```
*Stock title:* Black family reunion celebrating Juneteenth with red foods in park pavilion
*Keywords:* Juneteenth, family reunion, Black family, celebration, red velvet cake, freedom day, June 19, cookout, multigenerational, heritage

**S11 — Juneteenth: community parade spectators (commercial-safe)**
```
Medium shot, slow motion. Black families line a sunny small-town US street watching a community parade (floats and marchers soft-focus in the background, no readable banners). Featured: a dad (30s, deep brown skin) with his daughter (5, puffs with red bobbles) on his shoulders; a grandmother (70s, a colorful head wrap) waving; teens laughing. Beats: 0-3s the girl waves excitedly from his shoulders; 3-6s confetti and streamers float down in slow motion; 6-10s the grandmother claps and dances in place as the dad laughs. Camera: handheld-steady at 120fps, conformed to slow motion. Lighting tuned for melanin-rich skin: bright midday sun softened by tree shade, warm bounce from the street, faces exposed. Mood: joyful, proud, community. 10s, 16:9 plus 9:16, 120fps conformed to 24fps, 4K. Ambient audio: drums in the distance, cheers. Avoid: readable signs, logos, real people's likenesses.
```
*Stock title:* Black families watching Juneteenth community parade, girl on dad's shoulders, slow motion
*Keywords:* Juneteenth, parade, Black community, celebration, family, father and daughter, June, freedom, festival, slow motion

**S12 — Father's Day: dad and teen son fixing a bike**
```
Medium shot, gimbal, then a close insert. A Black dad in his late 40s (very deep brown skin, a grey beard, a denim shirt) and his son (15, medium-dark skin, twists, a plain T-shirt) repair a bicycle together in a sunny garage. Beats: 0-3s close-up of both pairs of hands adjusting the chain, the dad guiding his son's hand; 3-6s the son spins the wheel and it runs smoothly, and he looks up surprised; 6-10s the dad laughs and pulls him into a side hug, then the son rides off down the driveway and the dad watches proudly. Setting: a suburban US garage with organized tools and a driveway with trees. Camera: gimbal medium shot, macro insert on the hands. Lighting tuned for melanin-rich skin: warm sun through the open garage door with bounce from the concrete, faces exposed. Mood: pride, mentorship, bond. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: ratchet clicks, spinning wheel, birds. Avoid: logos on tools or bike, text, morphing chain or fingers.
```
*Stock title:* Black father and teenage son fixing bicycle together in garage on Father's Day
*Keywords:* Father's Day, Black father, father and son, teenager, mentorship, DIY, bicycle repair, bonding, family, June

**S13 — Pride Month: Black LGBTQ+ family everyday morning**
```
Medium shot, handheld-steady. Two Black mothers in their late 30s, one with deep brown skin, a short natural cut and a rainbow-striped scarf, and one with medium-dark skin, long locs and a denim jacket, get their son (7, short curls) ready for the day in a bright kitchen. Beats: 0-3s one packs a lunchbox while the other ties the boy's shoelace; 3-6s the boy hugs both moms around their waists and they laugh; 6-10s they walk out the front door together hand in hand. Setting: a modern US townhouse kitchen with morning light. Camera: steady handheld, documentary feel. Lighting tuned for melanin-rich skin: soft window key with warm fill, faces exposed. Mood: loving, ordinary, proud. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: kitchen bustle, a laugh. Avoid: text, logos, stereotyped styling; this is everyday family life, not only a parade.
```
*Stock title:* Black lesbian mothers getting son ready for school in morning kitchen
*Keywords:* Pride Month, LGBTQ family, Black lesbian couple, two moms, same-sex parents, family life, parenting, morning routine, queer family, everyday

**S14 — Black Breastfeeding Week: breastfeeding at home**
```
Medium close-up, slow motion, tastefully framed. A Black mother in her early 30s (very deep brown skin, a 4c hair puff, a loose soft-grey nursing top) breastfeeds her 3-month-old baby (deep brown skin, a white swaddle) in a rocking chair, with a muslin cloth and her arm framing the baby so the shot is modest and non-explicit. Beats: 0-4s she rocks gently, looking down, the baby's hand resting on her chest; 4-7s she strokes the baby's cheek; 7-10s she looks up toward the window with a peaceful smile. Setting: a nursery with plants, a wooden mobile and soft morning light. Camera: tripod-steady, 60fps conformed to slow motion, shallow depth of field. Lighting tuned for melanin-rich skin: soft window key through sheer curtains with a warm white bounce, skin rich and detailed, no gray. Mood: nurturing, natural, peaceful. 10s, 9:16 plus 16:9, 60fps conformed to 24fps, 4K, loopable. Ambient audio: soft rocking creak, baby sighs. Avoid: explicit framing, text, logos, morphing baby features.
```
*Stock title:* Black mother breastfeeding baby in rocking chair at home, Black Breastfeeding Week
*Keywords:* Black Breastfeeding Week, breastfeeding, Black mother, newborn, nursing, motherhood, infant feeding, maternal health, nursery, August

**S15 — Back to school: Black teacher welcoming students**
```
Medium shot, gimbal. A Black male second-grade teacher in his early 30s (deep brown skin, a neat fade, a cardigan and bow tie) greets his students at the classroom door on the first day. Mostly Black children aged 7, in age-appropriate clothes and natural hairstyles (puffs, cornrows, short afros), carrying plain backpacks. Beats: 0-3s he crouches to eye level and gives a girl a high-five; 3-6s a shy boy gets a gentle handshake and a reassuring smile; 6-10s the kids stream into a colorful classroom and the teacher waves to parents out of frame. Setting: a bright US elementary school hallway, artwork on the walls (no readable text). Camera: gimbal at child eye level. Lighting tuned for melanin-rich skin: bright window light with warm fill, faces exposed, no fluorescent cast. Mood: welcoming, hopeful, joyful. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: hallway chatter, giggles. Avoid: readable text, logos, adultified styling.
```
*Stock title:* Black male teacher greeting young students at classroom door on first day of school
*Keywords:* back to school, Black teacher, male teacher, elementary school, first day of school, students, education, classroom, kids, August

**S16 — Black Business Month: florist arranging an order**
```
Medium close-up, handheld with a timelapse insert. A Black woman florist in her late 40s (medium-dark skin, a short grey-streaked natural cut, a canvas apron) arranges a bouquet in her small flower shop. Beats: 0-3s she trims stems and tucks in a ranunculus; 3-6s timelapse insert of the bouquet growing from bare stems to full arrangement; 6-10s she wraps it in kraft paper, ties a ribbon and hands it across the counter with a warm smile. Setting: a sunlit corner shop in an Oakland-style neighborhood, buckets of flowers, a chalkboard (unreadable). Camera: handheld documentary plus a locked-off timelapse. Lighting tuned for melanin-rich skin: soft window key with warm bounce from the wood counter, face exposed. Mood: craft, pride, community. 10s, 9:16 plus 16:9, 30fps, 4K. Ambient audio: snipping shears, paper rustle, door chime. Avoid: readable signs, logos, morphing flowers or fingers.
```
*Stock title:* Black woman florist arranging and wrapping bouquet in her flower shop, timelapse
*Keywords:* Black Business Month, Black-owned business, florist, flower shop, small business owner, entrepreneur, bouquet, timelapse, local business, August

**S17 — Notting Hill Carnival prep: costume making**
```
Medium shots, handheld with macro inserts. A Caribbean-British community costume workshop in a West London church hall in the week before carnival. A Trinidadian-British woman in her 60s (deep brown skin, grey locs wrapped up, reading glasses) leads; a Jamaican-British man in his 30s (medium-dark skin, a fade) and two teen girls (natural hair, age-appropriate T-shirts) help. Beats: 0-3s macro of hands gluing sequins and feathers onto a bright headpiece; 3-6s the elder holds up a finished feathered headpiece and everyone cheers; 6-10s one teen tries it on and twirls, laughing, as the others clap. Setting: a hall with tables of fabric, feathers and sewing machines, bunting (no text), a rainy window. Camera: handheld documentary with macro inserts. Lighting tuned for melanin-rich skin: overhead hall light plus warm practicals, faces exposed, sequins sparkling without blowing out. Mood: community, creativity, anticipation. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: sewing machines, chatter, soca in the distance. Avoid: real event branding, hypersexualized costume framing, text, logos.
```
*Stock title:* Caribbean-British community making carnival costumes in London church hall
*Keywords:* Notting Hill Carnival, carnival costumes, Caribbean British, Black British, community, costume making, London, Trinidad, Jamaica, August

**S18 — HBCU homecoming season: alumni tailgate and marching-band energy**
```
Medium-wide gimbal glide plus a slow-motion insert. An autumn homecoming tailgate on a generic US college campus lawn with brick buildings. Black alumni aged 25-70 in plain maroon and gold apparel with no letters, logos or Greek symbols: a couple in their 60s dancing, friends in their 30s hugging after years apart, a recent graduate taking a selfie with the group (phone screen blank). Beats: 0-3s gimbal glide through tents and grills; 3-6s slow-motion insert of an unbranded marching band passing in the background, brass flashing in the sun; 6-10s old friends spot each other, run in and hug, laughing. Camera: gimbal glide, 120fps slow-motion insert. Lighting tuned for melanin-rich skin: golden autumn afternoon sun with natural bounce, faces exposed. Mood: reunion, pride, celebration. 10s, 16:9 plus 9:16, 24fps with 120fps insert, 4K. Ambient audio: drumline, cheers, laughter. Avoid: trademarked HBCU logos, Greek letters, real school names, text.
```
*Stock title:* Black alumni reunite at college homecoming tailgate with marching band, slow motion
*Keywords:* homecoming, HBCU style, alumni reunion, Black college, tailgate, marching band, campus, celebration, autumn, friends

**S19 — Black History Month UK (October): Ghanaian-British family on the high street**
```
Medium tracking shot, gimbal. A Ghanaian-British family walks along a busy South London high street on an October Saturday: a dad in his 40s (deep brown skin, a kente-accent scarf over a wool coat), a mum in her 40s (medium-dark skin, a headwrap in a muted ankara print), and kids aged 9 and 13 in puffer jackets. Beats: 0-3s they stroll past shopfronts (no readable signage), the mum carrying a shopping bag; 3-6s they stop at a Caribbean-African food stall and the dad buys spicy kelewele (fried plantain) in a paper cone; 6-10s they share it, laughing, as autumn leaves blow past. Camera: gimbal tracking, shallow depth of field. Lighting tuned for melanin-rich skin: soft overcast UK daylight with warm stall-light bounce, faces exposed, no cool gray grade. Mood: belonging, everyday pride, community. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: high-street bustle, buses, chatter. Avoid: readable shop signs, logos, mixing textiles inaccurately.
```
*Stock title:* Ghanaian-British family sharing street food on London high street in autumn
*Keywords:* Black History Month UK, Ghanaian British, Black British family, London high street, African diaspora, street food, kelewele, October, community, belonging

**S20 — Dia da Consciência Negra (Brazil): Afro-Brazilian family day in the park**
```
Medium-wide shot, gimbal. An Afro-Brazilian family in Ibirapuera-style park, São Paulo, on a sunny November holiday: grandparents in their 60s (deep brown skin, grey hair), parents in their 30s (medium-dark and deep brown skin, a man with locs, a woman with a big 4b afro), and kids aged 4 and 9. Beats: 0-3s they spread a picnic of fruit, pão de queijo and juice on a blanket; 3-6s the dad and son kick a football and the grandmother laughs; 6-10s the whole family lies back on the blanket, the girl reading a picture book (no readable text) to her grandfather. Camera: gimbal glide, shallow depth of field. Lighting tuned for melanin-rich skin: dappled tree shade with warm sun bounce, faces exposed, vivid greens. Mood: rest, pride, togetherness. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: park birds, Portuguese chatter. Avoid: samba, capoeira or religious-ritual defaults, text, logos.
```
*Stock title:* Afro-Brazilian multigenerational family picnic in São Paulo park
*Keywords:* Dia da Consciência Negra, Black Consciousness Day, Afro-Brazilian, Brazil, São Paulo, family picnic, park, multigenerational, November, leisure

**S21 — Diaspora independence and Africa Day celebrations (Nigeria Oct 1, Jamaica Aug 6, Ghana Mar 6, Africa Day May 25)**
```
Medium shot, gimbal, adapt the details per occasion. Example (Nigerian Independence, US diaspora): a Nigerian-American family gathering in a Houston backyard. Subjects aged 5-75, deep to medium-dark skin, wearing coordinated green-and-white outfits and well-styled traditional attire (an agbada for the grandfather, an iro and buba with gele for the grandmother, modern ankara shirts for the younger adults). Beats: 0-3s aunties serve jollof rice, suya and puff-puff at a buffet; 3-6s grandparents dance and the kids cheer them on; 6-10s the family poses for a group photo (camera seen from behind) and breaks into laughter. Camera: gimbal glide, shallow depth of field. Lighting tuned for melanin-rich skin: warm late-afternoon sun with bounce, faces exposed, fabrics vivid. Mood: pride, heritage, joy. 10s, 16:9 plus 9:16, 24fps, 4K. Variants: Jamaica (black-green-gold outfits, ackee and saltfish, Toronto or London); Ghana (kente accents, waakye, in Accra or London). Avoid: mixing nations' textiles or symbols, readable flags or banners with text, logos.
```
*Stock title:* Nigerian-American family celebrating Nigerian Independence Day in backyard (adapt per country)
*Keywords:* Nigerian Independence Day, October 1, Nigerian American, African diaspora, celebration, family, traditional attire, jollof rice, heritage, Africa Day

**S22 — Health awareness hooks (Heart Month Feb, Sickle Cell Sept, Breast Cancer Oct, Diabetes Nov): home health check**
```
Medium close-up, slow push-in, adapt per campaign. Example (Heart Month): a Black man in his mid 50s (deep brown skin, a grey goatee, a polo shirt with no logo) checks his blood pressure with an upper-arm cuff at his dining table while his wife (50s, medium-dark skin, short locs) sits beside him with tea. Beats: 0-3s he wraps the cuff and presses start (monitor display blurred, no readable numbers); 3-6s they wait, she rests a hand on his shoulder; 6-10s he looks at the result, relieved, and they share a smile and a high-five. Setting: a sunny US kitchen with a fruit bowl and a walking shoe by the door. Camera: tripod slow push. Lighting tuned for melanin-rich skin: soft window key with warm bounce, faces exposed. Mood: proactive, hopeful, partnership. 10s, 16:9 plus 9:16, 24fps, 4K. Variants: Sickle Cell (a young woman, 20s, hydrating and resting after a clinic infusion chat with a Black hematologist, calm, not pain-focused); Breast Cancer (Black women friends, 40s-60s, walking together in pink scarves with no text); Diabetes (an older woman checking glucose with a finger-prick meter beside a healthy meal). Avoid: fear or pain framing, readable device numbers, logos.
```
*Stock title:* Black couple checking blood pressure at home for heart health (awareness-month variants)
*Keywords:* Heart Month, blood pressure, hypertension, heart health, Black men's health, home health monitoring, sickle cell awareness, breast cancer awareness, diabetes awareness, preventive care

**S23 — Thanksgiving / Friendsgiving: Friendsgiving table toast**
```
Medium-wide shot, slow dolly along the table. A Friendsgiving dinner of eight Black friends in their late 20s-30s in a cozy Brooklyn apartment, wearing autumn knitwear: a range of deep to medium-dark skin and hair (locs, a big 4c afro, braids, a fade, a shaved head), including a wheelchair user at the table and a couple holding hands. Table: roast turkey, candied yams, mac and cheese, cranberry sauce, candles, eucalyptus. Beats: 0-3s friends pass dishes, laughing over each other; 3-6s the host stands and raises a glass for a toast and everyone quiets and smiles; 6-10s glasses clink in the center and the group cheers. Camera: slow dolly slide, shallow depth of field. Lighting tuned for melanin-rich skin: warm candle and pendant key with soft window dusk fill, faces exposed, no muddy shadows. Mood: gratitude, chosen family, warmth. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: laughter, clinking glasses. Avoid: text, branded bottles, morphing glasses or hands.
```
*Stock title:* Black friends toasting at Friendsgiving dinner in cozy apartment
*Keywords:* Friendsgiving, Thanksgiving, Black friends, dinner party, toast, chosen family, gratitude, holiday meal, November, celebration

**S24 — Christmas: Black Santa visit**
```
Medium close-up, slow push-in. A Black Santa in his 60s (deep brown skin, a real full white beard, a classic red velvet suit with no logos, round spectacles) sits in a cozy armchair by a decorated tree in a community-center holiday setting. A Black girl, age 5 (4c puffs with red ribbons, a velvet holiday dress), climbs onto the armchair arm beside him while her mum (30s, medium-dark skin) watches. Beats: 0-3s Santa leans in, listening as the girl whispers her wish; 3-6s his eyes widen theatrically and he laughs a deep belly laugh; 6-10s he hands her a small wrapped gift (no text) and she hugs him, and her mum smiles. Camera: tripod slow push, bokeh from the tree lights. Lighting tuned for melanin-rich skin: warm tree-light glow as key with soft fill, faces exposed, red suit not clipping. Mood: magical, joyful, representation. 10s, 16:9 plus 9:16, 24fps, 4K. Ambient audio: soft holiday music, giggles. Avoid: text, logos, any real or trademarked character likeness, morphing beard.
```
*Stock title:* Black Santa Claus listening to little girl's Christmas wish
*Keywords:* Black Santa, Santa Claus, Christmas, holiday, Black girl, Christmas wish, festive, representation, December, family

**S25 — Kwanzaa: kinara candle lighting (culturally accurate)**
```
Medium close-up, slow push-in, with a macro insert. A Black family of five in their living room on the evening of December 26 (Umoja, the first day of Kwanzaa): grandfather (70s, deep brown skin, white beard, a kente-accent kufi), mother (40s, medium-dark skin, locs, a mudcloth-print dress), father (40s, deep brown skin), and kids aged 8 and 12. The table holds a mkeka (woven straw mat) with a wooden kinara holding exactly seven candles: one black candle in the center, three red candles on the left and three green candles on the right. Also on the mat: a kikombe cha umoja (unity cup), muhindi (ears of corn, one per child), mazao (a bowl of fruits and vegetables) and small handmade zawadi (gifts). Beats: 0-3s the youngest child, guided by the grandfather's hand, lights the center black candle only; 3-6s macro of the single flame catching, the other six candles unlit; 6-10s the family raises the unity cup, passes it, and smiles together in the candlelight. Camera: tripod slow push, macro insert. Lighting tuned for melanin-rich skin: warm candle glow with a soft hidden warm fill, faces exposed, no crushed shadows. Mood: reverent, warm, unity. 10s, 16:9 plus 9:16, 24fps, 4K, loopable on the flame macro. Ambient audio: a match strike, soft voices, room tone. Avoid: wrong candle count or colors, Christmas decor mixed in, readable text, logos.
```
*Stock title:* Black family lighting the first Kwanzaa candle on kinara for Umoja
*Keywords:* Kwanzaa, kinara, Umoja, candle lighting, Black family, African American holiday, unity cup, mkeka, December 26, heritage, culture
