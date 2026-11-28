# Image-Generation Prompts: Black People in Stock Imagery

Source: `stock-content/research.md` (Section 2 Top 25 image concepts, Section 4 seasonal calendar, Section 5 pitfalls).
Prompts are written to paste into Midjourney, Flux or Imagen. Midjourney parameters (`--ar`, `--style raw`) are at the end of each prompt; delete them for Flux/Imagen and set the aspect ratio in the tool instead.

**Aspect-ratio policy (see `research.md` Section 7):**
- **3:2 horizontal is the default master.** Horizontal images lead stock sales in the available data, and 3:2 crops to 16:9, 4:5 and 1:1.
- **16:9** is used only for genuinely wide scenes: big groups, long tables and landscapes.
- **2:3 vertical** is the master for close-up beauty, hair and portrait shots. Elsewhere it is an *Also generate* alternate on at least one prompt per concept. 2:3 crops to 4:5 for feeds and 9:16 for Stories, and also serves covers.
- **An alternate is a separate, re-framed generation, not a crop.** Agencies (Adobe especially) reject near-identical horizontal and vertical versions as "similar content". If one is still flagged, upload only the stronger version to that site.
- **Every prompt includes a crop-safe framing clause.**
- **Upscale every final to at least 4 MP** (the Adobe Stock and Shutterstock minimum): about 2,450 x 1,630 px for 3:2.

---

## How to use this file

- **Every prompt keeps Black people as the protagonists.** In group scenes they are the majority or the center of the frame. Never add a single Black person to a white group (Section 5.1).
- **Skin-tone language:** prompts name a range, e.g. "deep brown", "dark ebony", "medium-dark brown", "rich mahogany", "warm umber". Lean toward deep tones (Fitzpatrick V-VI) across the set to counter colorism (Section 5.6).
- **Hair language:** name the texture (4a-4c coils, TWA, locs, box braids, cornrows, twist-out, silver locs, low fade, waves) so the model does not default to loose curls.
- **Lighting language** for deep skin is built into every prompt: soft warm key, bounce or reflector fill, exposure set for faces, gentle specular highlights, shadows that still hold detail.
- **Keywording:** use the keyword line under each prompt as a starting point. Add a specific ethnicity or nationality only when you know it applies, e.g. a self-identified model on a real shoot, or a location you have named (Section 5.15). Do not add the names of real people, brands or institutions.
- **Before upload:** check the generated hands, text, signage and any text on screens. Remove anything that looks like a logo, a real product or a real person. Label the images as AI-generated wherever the platform requires it (e.g. Adobe Stock's "Created using generative AI" flag; Getty/iStock do not accept AI-generated submissions).

---

## Universal negative prompt (paste into the negative field or append as "avoid ...")

```
ashy skin, gray or desaturated skin, underexposed face, crushed shadows, blown highlights on skin,
skin lightening, whitewashed skin tone, overly smoothed plastic skin, orange or muddy skin cast,
lone token Black person in a white group, white savior, poverty, crime, distress, despair, head in hands,
hypersexualized, sassy hand-on-hip pose, neck roll, aggressive or angry expression, mugshot framing,
adult styling on children, heavy makeup on children, frail isolated elderly,
safari, mud huts, generic tribal pattern mash-up, mixed or inaccurate traditional dress,
logos, brand names, trademarks, readable text, watermarks, university crests, Greek letters,
celebrity likeness, real identifiable person, famous landmark replicas used as branding,
extra fingers, distorted hands, warped faces, uncanny eyes, cartoon, illustration, 3D render, CGI
```

**Short Midjourney version:** `--no ashy skin, underexposed, skin lightening, token, logo, text, watermark, celebrity, distorted hands, cartoon`

**Per-concept additions** are noted where needed, e.g. for children (`--no makeup, adult clothing, provocative pose`) or Africa (`--no safari, poverty, huts`).

---

# Part 1: Top 25 Image Concepts

## #1 Black patients in everyday healthcare

**1.1 Primary-care consult**
> Photorealistic stock photo of a Black woman in her early 60s with deep brown skin and a short natural silver TWA, wearing a soft cardigan, sitting in a bright modern primary-care exam room and asking her Black female doctor (40s, medium-dark brown skin, locs pulled back, white coat, stethoscope) a question. They both look at a tablet showing a blank chart, and the patient is engaged and smiling slightly. The mood is calm, respectful and collaborative. Medium two-shot at eye level, subjects on the left third, clean wall on the right for copy space. Soft window key light with warm bounce fill, exposure set for deep skin, gentle highlights on cheekbones, rich shadow detail. 50mm lens at f/2.8, shallow depth of field, natural color grade, authentic healthcare stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Senior Black woman discussing results with Black doctor" — patient, primary care, doctor visit, healthcare, senior, African American, consultation, trust, tablet, copy space

**1.2 Telehealth at the kitchen table**
> Photorealistic lifestyle photo of a Black man in his mid-40s with dark ebony skin, a low fade and a neatly trimmed beard, wearing a casual henley, sitting at a sunlit kitchen table in a US suburban home on a telehealth video call on a laptop. The screen faces away from camera and shows no readable interface. He holds a pill bottle with a blank label and nods attentively. The mood is relaxed and proactive about managing a chronic condition. Over-the-shoulder three-quarter angle with plenty of negative space on the right. Morning daylight from a window with a white reflector filling the face so deep skin keeps its texture and warmth. 35mm lens at f/2.5, true-to-life color, editorial stock look. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black man on telehealth appointment at home" — telemedicine, virtual doctor, chronic illness, hypertension, medication, remote healthcare, laptop, home, African American man

**1.3 Pharmacy pickup and vaccination**
> Photorealistic stock photo inside a clean neighborhood pharmacy. A Black grandfather in his early 70s with rich mahogany skin, a white goatee and glasses, wearing a flat cap and a quilted vest, smiles warmly as a Black female pharmacist in her 30s (deep brown skin, 4c hair in a puff, pharmacy coat) gives him a vaccination in his upper arm and applies a bandage. Shelves in the background are blurred, with no readable labels or brands. The mood is reassuring and community-centered. Waist-up framing, subject slightly off-center, soft overhead light balanced with a warm side fill so both deep skin tones look luminous and detailed. 85mm lens at f/2, creamy bokeh, natural stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Senior Black man receiving vaccine from Black pharmacist" — vaccination, flu shot, pharmacy, immunization, senior health, pharmacist, community health, African American

---

## #2 Dermatology and skincare on deep skin

**2.1 Macro skincare routine**
> Photorealistic macro beauty photo of the cheek and jawline of a Black woman in her late 20s with very deep ebony skin (Fitzpatrick VI) and visible natural pores and texture, gently smoothing a clear unbranded serum onto her skin with her fingertips. Short natural nails, no heavy makeup. Extreme close-up at a slight angle, with clean neutral negative space on one side for product copy. Soft diffused daylight from a large window, color-calibrated, a subtle warm reflector under the chin, a gentle natural sheen on the skin and no gray cast. 100mm macro lens at f/4, crisp texture detail, true-to-life skin, high-end skincare stock photography, no retouching that erases texture. Crop-safe framing: subject centered with headroom and side margin so the frame crops cleanly to 4:5 and 9:16. --ar 2:3 --style raw

*Also generate:* `--ar 3:2` as a separate horizontal variation for web banners. Replace the framing wording with: "Horizontal frame, main subject on the left third, clean negative space on the right for copy." Keep it visibly different from the vertical version (research.md Section 7.2).

*Keywords/title:* "Skincare serum on deep dark skin, macro" — skincare, dark skin, melanin-rich skin, serum, skin texture, beauty routine, hydration, Fitzpatrick VI, copy space

**2.2 Dermatology consult for eczema**
> Photorealistic stock photo of a dermatology consultation in a modern clinic. A Black man in his 30s with deep brown skin and short 4c hair, wearing a t-shirt, extends his forearm, which shows mild eczema patches with realistic texture. A Black female dermatologist (50s, medium-dark skin, grey-streaked natural hair in a low bun, white coat) examines it closely with a handheld dermatoscope, and they talk calmly. The mood is clinical but warm. Medium close-up focused on the forearm and the two faces, with a softly blurred clinic background. Bright, even daylight-balanced key light with soft fill; exposure set for deep skin so the eczema detail stays visible. 60mm lens at f/3.2, accurate color, medical stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Dermatologist examining eczema on dark skin" — dermatology, eczema, skin of color, dermatoscope, skin condition, clinic, Black dermatologist, medical

**2.3 Men's bathroom routine**
> Photorealistic lifestyle photo of a Black man in his mid-20s with rich dark brown skin, a few faint hyperpigmentation marks along his jaw and a short beard, standing at a bright bathroom mirror and applying an unbranded moisturizer after shaving. He wears a white towel over his shoulders. His relaxed, self-care expression is seen in the mirror reflection. Medium close-up in a three-quarter view, with white tile and plants on the right for copy space. Soft natural window light with a warm bounce off the white walls, highlights on his forehead and cheekbones, shadows that keep their detail. 50mm lens at f/2.2, clean natural grade, men's grooming stock photography, no before/after messaging. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black man moisturizing face in bathroom mirror" — men's skincare, grooming, self-care, hyperpigmentation, moisturizer, morning routine, dark skin, bathroom

---

## #3 Black girls being kids

Add to the negatives: `--no makeup, adult clothing, provocative pose, mature styling, sad`

**3.1 Playground joy**
> Photorealistic candid photo of a 7-year-old Black girl with deep brown skin and 4c hair in two puffs with colorful bobbles, wearing a yellow t-shirt, denim shorts and sneakers, laughing with her head thrown back as she flies down a playground slide. Two friends (Black girls aged 6-8, medium-dark and dark skin, braids and an afro) cheer at the bottom. The mood is pure, silly, innocent childhood joy. Action shot at the children's eye level, with a gap of bright sky on the left for copy space. Late-afternoon golden sun from behind with a fill-side reflector so the faces glow and the deep skin keeps its detail. 70-200mm lens at 135mm, f/2.8, fast shutter, natural lifestyle stock photography, age-appropriate. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black girls laughing on playground slide" — childhood, Black girls, play, joy, friendship, playground, kids, summer, innocence

**3.2 Science fair curiosity**
> Photorealistic stock photo of a 10-year-old Black girl with dark ebony skin, glasses and neat box braids with beads, wearing a school polo and cardigan, peering wide-eyed through a magnifying glass at a homemade volcano model at a school science fair. A trifold poster board behind her shows only simple drawings, no readable text. The mood is curious, proud and studious. Medium shot from slightly below her eye level, with the busy gym background softly blurred. Soft overhead gym light supplemented by a warm key from the side, with catchlights in her eyes and luminous, detailed skin. 50mm lens at f/2, education stock photography, unposed. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Curious Black girl at school science fair" — STEM girls, science fair, curiosity, education, elementary school, learning, Black girl, glasses

**3.3 Messy art and reading nook**
> Photorealistic candid photo of two Black sisters, ages 5 and 8, with medium-dark and deep brown skin and hair in cornrows and a twist-out, kneeling at a low table in a cozy UK home, giggling as they finger-paint with paint all over their hands. They wear oversized old t-shirts as smocks, and a bookshelf of children's books is behind them. The mood is playful, messy and unposed. Slightly overhead angle with colorful paper filling the lower frame and the wall above for copy space. Soft natural window light from the side with a warm bounce fill, bright skin with real texture. 35mm lens at f/2.8, vibrant but true colors, family lifestyle stock photography, age-appropriate. Crop-safe framing: subject centered with headroom and side margin so the frame crops cleanly to 4:5 and 9:16. --ar 2:3 --style raw

*Keywords/title:* "Black sisters finger painting at home" — kids art, creativity, sisters, childhood, messy play, home, Black girls, UK family

---

## #4 Black fathers in hands-on caregiving

**4.1 Braiding his daughter's hair**
> Photorealistic warm lifestyle photo of a Black father in his mid-30s with deep brown skin, short locs and a beard, wearing a grey hoodie, sitting on a living-room sofa and carefully braiding the 4c hair of his 6-year-old daughter, who sits on a cushion between his knees reading a picture book. A comb and a jar of unbranded hair cream are beside them. The mood is tender, patient and focused. Medium shot at eye level, with the window and plants on the right for copy space. Soft morning window light with warm bounce fill; both deep skin tones look rich and detailed. 50mm lens at f/2, natural color, authentic family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black dad braiding daughter's natural hair" — fatherhood, Black father, hair braiding, daughter, natural hair, parenting, caregiving, family, home

**4.2 Diaper change and baby giggles**
> Photorealistic candid photo of a Black father in his late 20s with dark ebony skin and a low fade, wearing a t-shirt, changing his laughing baby's diaper on a changing table in a bright nursery. He leans in close, smiling and making a silly face. The mood is joyful, competent and hands-on. Close-medium shot from the side, with soft pastel walls giving copy space above. Diffused daylight from a window with a warm reflector fill, gentle highlights on the deep skin, no harsh shadows. 35mm lens at f/2.2, airy natural grade, parenting stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black father changing baby's diaper" — new dad, baby care, fatherhood, nursery, infant, parenting, caregiving, African American father

**4.3 School drop-off walk**
> Photorealistic lifestyle photo of a Black father in his early 40s with medium-dark brown skin, a salt-and-pepper beard and glasses, wearing a smart casual jacket with a backpack slung on one shoulder, holding hands with his 8-year-old son (deep brown skin, short twists) and his 5-year-old daughter (afro puffs) as they walk along a leafy suburban sidewalk toward school, chatting and laughing. Autumn leaves. The mood is warm, everyday and connected. Full-length shot from a low frontal angle, with the path stretching into the background and open space at the top. Golden morning backlight with fill from a reflector; the faces are well exposed and the deep skin luminous. 85mm lens at f/2.5, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black dad walking kids to school" — school run, father and kids, back to school, morning routine, fatherhood, family, suburban

---

## #5 Black mental health and emotional openness, especially men

**5.1 Therapy session**
> Photorealistic stock photo of a therapy session in a warm, non-clinical office with plants, a rug and bookshelves. A Black man in his early 30s with deep brown skin and a short beard, wearing a knit sweater, sits on a sofa leaning forward and speaking openly with a reflective, hopeful expression. A Black male therapist in his 50s (dark skin, grey temples, glasses, button-down shirt) listens attentively in an armchair, notebook on his knee. The mood is vulnerable, dignified and safe. Medium-wide shot from the side, with the client in focus and soft wall space on the left for copy. Soft lamp light and window light with warm bounce; both faces are well lit and the deep skin keeps its tonal detail. 50mm lens at f/2, gentle muted grade, mental-health stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black man talking with Black therapist" — therapy, mental health, Black men, counseling, emotional wellbeing, psychotherapy, support, openness

**5.2 Men's peer support circle**
> Photorealistic candid photo of a men's peer support group of five Black men aged 25-65 with a range of skin tones from medium brown to deep ebony, varied hair (locs, bald, fade, grey afro) and varied body types, one in a wheelchair, sitting in a circle of chairs in a bright community center room. One man in his 40s speaks while the others listen; one rests a supportive hand on his shoulder. The mood is brotherhood, trust and openness. Eye-level medium-wide shot with the speaker sharp and others softly focused. Soft daylight through tall windows with warm fill; all skin tones well exposed and rich. 35mm lens at f/2.8, natural documentary-style stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black men's support group sharing feelings" — men's mental health, support group, brotherhood, peer support, community, vulnerability, wellbeing

**5.3 Journaling and a friend checking in**
> Photorealistic lifestyle photo of a Black man in his mid-20s with rich mahogany skin and short twists, wearing an oversized cardigan, sitting by a window in a London flat writing in a journal, a mug of tea beside him. He glances at his phone, which shows a blank message bubble from a friend, with a small, relieved smile. The mood is quiet reflection and hope. Medium close-up from the side, with soft rainy-day window light filling the left side and copy space on the right. Window key with a warm practical lamp fill so the deep skin holds detail and warmth; no gloom. 50mm lens at f/1.8, soft muted grade, wellbeing stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Young Black man journaling, self-care moment" — journaling, mental health, self-reflection, wellbeing, Black British, mindfulness, friendship, check-in

---

## #6 Older Black adults living active, social lives

**6.1 Brunch with friends**
> Photorealistic candid photo of four Black women in their late 60s and 70s with skin tones from medium brown to deep ebony, silver locs, a short grey natural afro and a stylish headwrap, dressed in colorful fashionable outfits and laughing together over brunch at a sunny café table with mimosas and pastries. The mood is joyful, stylish and lively. Medium-wide shot at table height, with the window bright behind them and space on the right for copy. Soft natural daylight with warm fill; faces glowing, skin texture and silver hair crisp. 35mm lens at f/2.5, warm lifestyle grade, senior lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Senior Black women friends laughing at brunch" — active seniors, friendship, retirement, older women, brunch, joy, silver hair, aging well

**6.2 Line dancing night**
> Photorealistic photo of older Black adults aged 60-80, men and women with medium to deep brown skin, grey hair and natural styles, line dancing in matching steps in a community hall decorated with string lights. A man in his 70s in a fedora and a woman in a sequined top lead the line, grinning. The mood is energetic, celebratory and youthful in spirit. Medium-wide shot at a slight low angle, with slight motion blur on the feet. Warm practical lights with a soft key from the front so all faces are well exposed, rich skin tones. 24-70mm lens at 35mm, f/2.8, vibrant lifestyle stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Older Black adults line dancing together" — seniors dancing, active aging, community, line dance, fun, retirement, social life

**6.3 Gardening grandparents with grandchild**
> Photorealistic lifestyle photo of a Black grandfather in his mid-70s with dark ebony skin, a white beard and a straw hat, and a Black grandmother in her late 60s with medium-dark skin and silver twists, kneeling in a lush backyard vegetable garden and showing their 9-year-old grandson (deep brown skin, short fade) a freshly picked tomato. Everyone is laughing. The mood is vital, warm and multigenerational. Medium shot at the eye level of the kneeling adults, with green leaves framing the shot and open sky top left for copy. Late-afternoon golden light with a reflector fill, deep skin luminous with texture. 50mm lens at f/2.2, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black grandparents gardening with grandson" — grandparents, gardening, active seniors, grandchild, backyard garden, family, harvest, healthy aging

---

## #7 Black multigenerational families at home

**7.1 Sunday dinner**
> Photorealistic stock photo of a Black multigenerational family of eight (a grandmother in her 70s with a silver natural afro, parents in their 40s, an auntie, teens and young children) with skin tones from medium brown to deep ebony, passing dishes of home-cooked food around a crowded dining table in a lived-in US home, laughing mid-conversation. The mood is warmth, abundance and belonging. Wide shot from a slightly elevated angle at the end of the table, with the grandmother at the center. Warm tungsten practical lights mixed with soft window fill, exposure set for faces, every deep skin tone glowing and detailed. 35mm lens at f/2.8, natural warm grade, authentic family stock photography, a real home, not a showroom. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black multigenerational family Sunday dinner" — family dinner, grandmother, extended family, Sunday dinner, togetherness, home cooking, multigenerational

**7.2 Hair-braiding session**
> Photorealistic candid photo in a cozy living room. A Black grandmother in her late 60s with deep brown skin and grey cornrows sits on the sofa braiding her 11-year-old granddaughter's 4c hair into box braids, while the girl's mother (30s, medium-dark skin, locs) sits on the floor parting another section and a younger cousin watches. The mood is intimate, generational tradition and laughter. Medium shot at eye level, with the window light from the left and wall space on the right. Soft daylight with warm bounce; hands, hair texture and skin richly detailed. 50mm lens at f/2.2, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Three generations braiding hair together" — hair braiding, natural hair, grandmother, mother and daughter, tradition, family bonding, box braids, 4c hair

**7.3 Game night, UK home**
> Photorealistic lifestyle photo of a Black British multigenerational family (a grandfather in his 70s with a flat cap and grey beard, parents in their 40s, an uncle, two teenagers) with skin tones from warm umber to dark ebony, gathered around a coffee table playing dominoes and cards in a terraced-house living room. The grandfather slams down a domino triumphantly as everyone erupts in laughter. The mood is lively, competitive and affectionate. Medium-wide shot at table height. Warm lamp light and a soft key from the side; faces bright and detailed. 35mm lens at f/2.5, authentic stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black British family playing dominoes at home" — game night, dominoes, family fun, multigenerational, UK family, Caribbean British, grandfather

---

## #8 Black pregnancy, postpartum and breastfeeding

**8.1 Prenatal visit with a Black midwife**
> Photorealistic stock photo of a pregnant Black woman in her early 30s with deep ebony skin and short natural 4c hair, in a loose dress, lying back on an exam bed in a calm, softly decorated midwifery clinic, smiling as a Black female midwife in her 40s (medium-dark skin, braids tied up, scrubs) listens to the baby's heartbeat with a handheld fetal doppler. Her partner (Black man, 30s, dark brown skin, beard) holds her hand. The mood is tender, empowered and reassuring. Medium shot from the side of the bed, with copy space above. Soft window light and warm fill, skin luminous with fine detail. 50mm lens at f/2.2, gentle grade, maternal-health stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Pregnant Black woman at prenatal visit with midwife" — prenatal care, pregnancy, midwife, Black maternal health, expecting parents, doppler, partner support

**8.2 Breastfeeding at home**
> Photorealistic intimate photo of a Black mother in her late 20s with rich dark brown skin and locs piled on her head, wearing a soft open cardigan, breastfeeding her newborn while seated in a nursing chair by a sunny window, gazing down at the baby with a calm smile. Tasteful, discreet framing that focuses on connection. Medium close-up from a slight angle, with sheer curtains on the right for copy space. Soft diffused window light and warm reflector fill, deep skin glowing with natural texture. 85mm lens at f/2, airy natural grade, breastfeeding stock photography, non-sexualized. Crop-safe framing: subject centered with headroom and side margin so the frame crops cleanly to 4:5 and 9:16. --ar 2:3 --style raw

*Also generate:* `--ar 3:2` as a separate horizontal variation for web banners. Replace the framing wording with: "Horizontal frame, main subject on the left third, clean negative space on the right for copy." Keep it visibly different from the vertical version (research.md Section 7.2).

*Keywords/title:* "Black mother breastfeeding newborn at home" — breastfeeding, nursing, newborn, motherhood, postpartum, Black mother, infant feeding, bonding

**8.3 Postpartum support from partner and doula**
> Photorealistic lifestyle photo of a postpartum Black woman in her mid-30s with medium-dark brown skin and a silk bonnet, resting on a sofa under a blanket, holding her sleeping baby while her Black doula (50s, deep brown skin, headwrap) hands her a mug of tea and her partner (Black woman, 30s, dark skin, short natural hair) sits beside her with an arm around her shoulders. The mood is care, rest and community support. Medium-wide shot at eye level, with a softly lit room. Warm lamp light and window fill, all deep skin tones well exposed. 35mm lens at f/2.5, soft natural grade, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Postpartum Black mother supported by doula and partner" — postpartum, doula, recovery, newborn, LGBTQ family, support, Black maternal health, fourth trimester

---

## #9 Black people with disabilities in non-medical life

**9.1 Wheelchair user leading at work**
> Photorealistic stock photo of a Black woman in her late 30s with deep brown skin and shoulder-length locs, wearing a tailored blazer, using a sleek manual wheelchair at the head of a conference table in a modern office and presenting to colleagues who are mostly Black, with diverse skin tones. She gestures confidently toward a screen with an abstract chart and no readable text. The mood is competent, authoritative and engaged. Camera at her seated eye level, medium-wide, with her in the left third and the room in soft focus. Soft daylight from floor-to-ceiling windows and warm fill; skin rich and detailed. 35mm lens at f/2.8, corporate stock photography, not inspirational framing. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black businesswoman in wheelchair leading meeting" — disability, wheelchair user, leadership, workplace inclusion, accessibility, business meeting, Black professional

**9.2 Deaf friends signing at a café**
> Photorealistic candid photo of two Deaf Black friends in their 20s, a woman with dark ebony skin and a short bleached TWA and a man with medium-dark skin and waves, signing animatedly in American Sign Language across a café table with lattes, both laughing mid-conversation. The mood is lively, everyday friendship. Medium shot at table height that clearly shows hands and facial expressions. Soft window light and warm bounce; faces and hands well exposed with detail in the deep skin. 50mm lens at f/2, shutter fast enough to keep the hands crisp, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Deaf Black friends using sign language in café" — Deaf, sign language, ASL, friendship, disability inclusion, café, conversation, accessibility

**9.3 Parent with a prosthetic leg at the park**
> Photorealistic lifestyle photo of a Black father in his early 40s with deep brown skin and a short beard, wearing shorts that show a modern running-blade-style prosthetic leg, chasing his giggling 6-year-old daughter (dark skin, afro puffs) across the grass of a sunny city park. The mood is playful, active and joyful, with no focus on overcoming. Full-length action shot at child height, with open sky top right for copy. Golden-hour backlight with reflector fill, deep skin luminous. 85mm lens at f/2.8, fast shutter, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black dad with prosthetic leg playing with daughter" — amputee, prosthetic, disability, fatherhood, park, active family, play, inclusion

---

## #10 Black women in tech and engineering

**10.1 Coding at dual monitors**
> Photorealistic stock photo of a Black woman software engineer in her late 20s with deep ebony skin and a voluminous 4c afro, wearing a casual graphic-free sweatshirt and headphones around her neck, concentrating on code across dual monitors with blurred, unreadable code in a modern tech office. The mood is focused, capable and in flow. Medium shot from a three-quarter rear angle so her face and screens are visible, with copy space on the left wall. Cool monitor glow balanced by a warm soft key from the side so her deep skin stays warm and detailed, not gray. 35mm lens at f/2, tech stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black woman software developer coding" — women in tech, software engineer, programmer, coding, STEM, developer, natural hair, tech office

**10.2 Leading an architecture whiteboard session**
> Photorealistic photo of a Black woman engineering lead in her early 40s with medium-dark brown skin and long box braids, wearing a denim shirt, standing at a whiteboard covered in boxes and arrows with no readable words and explaining a system design to a team of four engineers, three of them Black women and men, who lean in with interest. The mood is collaborative and confident leadership. Medium-wide shot from behind the team, with her in focus. Soft overhead daylight panels and warm fill, skin tones rich and detailed. 35mm lens at f/2.8, corporate tech stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black woman tech lead at whiteboard with team" — engineering manager, leadership, system design, whiteboard, tech team, women in STEM, collaboration

**10.3 Hardware lab**
> Photorealistic stock photo of a Black woman electrical engineer in her mid-30s with dark ebony skin and a short natural cut, wearing safety glasses and an anti-static lab coat, soldering a circuit board under a magnifier lamp in a bright hardware lab with oscilloscopes in the background. The mood is precise, skilled and absorbed. Medium close-up from a low side angle, with lab space on the right for copy. Cool lab light balanced by a warm key from the magnifier lamp; skin texture and highlights crisp. 50mm lens at f/2.5, industrial tech stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black woman engineer soldering circuit board" — electrical engineer, hardware, electronics lab, STEM, women in engineering, technology, innovation

---

## #11 Black people outdoors and in nature

**11.1 Solo woman hiker**
> Photorealistic outdoor stock photo of a Black woman in her early 30s with deep brown skin and 4c hair in a high puff under a cap, wearing technical hiking gear (unbranded backpack, trekking poles, merino layers), standing on a rocky ridgeline trail in a national-park-style mountain landscape and taking in the view with a satisfied smile. The mood is freedom, confidence and adventure. Wide environmental shot with her in the lower third and big sky and mountains providing generous copy space. Golden-hour side light with natural fill from the sky; her face well exposed and skin luminous. 24mm lens at f/8, outdoor adventure stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black woman hiker on mountain trail" — hiking, outdoors, adventure, solo female hiker, nature, national park, outdoor recreation, Black outdoors

**11.2 Family camping**
> Photorealistic lifestyle photo of a Black family (mother and father in their late 30s with medium-dark and deep ebony skin, a 10-year-old son and a 6-year-old daughter) sitting around a campfire outside a tent in a pine forest at dusk, roasting marshmallows and laughing. Unbranded camping gear. The mood is cozy, adventurous and joyful. Medium-wide shot at seated height. Warm firelight as the key with a subtle blue-hour ambient and a soft fill so faces hold detail and don't fall into shadow. 35mm lens at f/2, outdoor lifestyle stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black family camping around campfire" — camping, family outdoors, campfire, marshmallows, nature, forest, adventure, summer

**11.3 Community garden and urban farm**
> Photorealistic stock photo of a group of Black neighbors aged 20s to 70s, with varied skin tones and body types, harvesting collard greens and peppers together in a thriving urban community garden with raised beds and city buildings in the background. A young woman with locs and an older man in a sun hat hold up a basket of produce and laugh. The mood is community, sustainability and abundance. Medium-wide shot at eye level, with open sky for copy. Bright morning sun with reflector fill, deep skin tones warm and detailed. 35mm lens at f/4, lifestyle sustainability stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black community members harvesting urban garden" — community garden, urban farming, sustainability, harvest, neighbors, green living, local food

---

## #12 Natural hair textures (4a-4c), routines and styles

**12.1 Wash day detangling**
> Photorealistic close-up of a Black woman in her mid-20s with deep brown skin, sitting on a bathroom stool and finger-detangling her damp, conditioner-coated 4c hair, which is sectioned with clips, a wide-tooth comb and a spray bottle beside her. Relaxed, patient expression. The mood is honest, real self-care. Medium close-up from a three-quarter angle, with the tiled wall on the right for copy space. Soft window light with a warm bounce; the coil definition and moisture sheen are crisp and the skin rich. 50mm lens at f/2.5, natural hair-care stock photography, no brands. Crop-safe framing: subject centered with headroom and side margin so the frame crops cleanly to 4:5 and 9:16. --ar 2:3 --style raw

*Also generate:* `--ar 3:2` as a separate horizontal variation for web banners. Replace the framing wording with: "Horizontal frame, main subject on the left third, clean negative space on the right for copy." Keep it visibly different from the vertical version (research.md Section 7.2).

*Keywords/title:* "Black woman detangling 4c natural hair on wash day" — wash day, natural hair, 4c hair, detangling, hair care routine, coily hair, self-care

**12.2 Natural hair in a corporate setting**
> Photorealistic stock photo of a confident Black woman executive in her late 40s with dark ebony skin and a large, perfectly shaped 4c afro, wearing a tailored navy suit, walking through a glass-walled corporate office holding a tablet and smiling as she speaks with a colleague. The mood is professional, poised and authentic. Medium shot tracking alongside her, with the blurred office providing copy space on the right. Soft daylight and warm fill; her skin luminous and the hair texture detailed. 85mm lens at f/2, corporate stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black businesswoman with natural afro in office" — natural hair at work, CROWN, professional, executive, afro, corporate, confidence, Black woman leader

**12.3 Barbershop and locs retwist**
> Photorealistic candid photo inside a warm neighborhood barbershop. In the foreground a Black loctician in her 30s (medium-dark skin, headwrap) retwists the shoulder-length locs of a Black man in his 20s (deep ebony skin) who is laughing with friends; in the background a barber gives a young boy a fresh fade. The mood is community, conversation and craft. Medium-wide shot at eye level, with mirrors adding depth and no readable signage. Warm practical light balanced with a soft key; skin and hair textures crisp. 35mm lens at f/2.5, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black man getting locs retwisted in barbershop" — locs, barbershop, loctician, natural hair, men's grooming, community, hair salon, fade

---

## #13 Black professionals collaborating and belonging at work

**13.1 Black manager mentoring**
> Photorealistic stock photo of a Black male manager in his mid-50s with deep brown skin, a grey beard and rimless glasses, wearing an open-collar shirt, sitting side by side with a Black woman in her mid-20s (medium-dark skin, twist-out hair) at a laptop in a bright open-plan office, pointing at the screen and giving encouraging feedback while she smiles. The mood is mentorship, respect and growth. Medium two-shot at desk height, with blurred office on the right for copy. Soft window light with warm fill, both skin tones well exposed. 50mm lens at f/2.2, corporate stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black manager mentoring young colleague" — mentorship, career development, Black professionals, workplace, feedback, leadership, coaching

**13.2 Black-majority team brainstorm**
> Photorealistic candid photo of a Black-majority team of six professionals aged 25-60, with skin tones from light brown to dark ebony and hair from locs to bald to box braids, gathered around a table covered with sticky notes in a modern creative agency and laughing during an energetic brainstorm. One woman in her 40s stands and leads. The mood is belonging, creativity and momentum. Wide shot at standing eye level. Soft daylight and practical pendant lights with warm fill; every face well exposed. 24mm lens at f/2.8, workplace stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black professionals brainstorming in office meeting" — teamwork, collaboration, belonging, workplace, creative team, meeting, Black-led team

**13.3 After-work socializing, London**
> Photorealistic lifestyle photo of five Black British colleagues in their late 20s to 50s, with varied skin tones and styles in smart casual workwear, standing around a high table at a stylish after-work bar in London, raising drinks and laughing. The mood is camaraderie and genuine belonging. Medium-wide shot at eye level, with warm bokeh lights behind. Warm practical light with a soft key from the front so the deep skin glows with detail. 35mm lens at f/1.8, lifestyle stock photography, no readable labels. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black British colleagues celebrating after work" — after work drinks, colleagues, workplace culture, friendship, London, Black British professionals

---

## #14 Black-owned small business owners and entrepreneurs

**14.1 Bakery owner at opening**
> Photorealistic stock photo of a Black woman bakery owner in her early 40s with deep brown skin and locs tied in a headwrap, wearing a linen apron dusted with flour, arranging fresh croissants and loaves in a glass display case of her bright neighborhood bakery early in the morning. She looks up at the camera with a proud, candid smile. Behind-the-scenes feel. Medium shot from customer height, with the window on the left for copy. Warm morning light through the window with soft fill; skin rich and detailed. 35mm lens at f/2.2, small-business stock photography, no readable signage. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black woman bakery owner in her shop" — small business owner, entrepreneur, bakery, Black-owned business, local shop, proud owner, morning

**14.2 E-commerce packing orders**
> Photorealistic candid photo of a Black man entrepreneur in his late 20s with dark ebony skin, short twists and a hoodie, packing handmade candles into kraft-paper boxes at a workbench in a sunlit home studio, a laptop showing a blurred order dashboard and stacked parcels around him. The mood is hustle, pride and BTS authenticity. Medium shot from a slight high angle, with the shelves of products softly blurred. Soft window light with warm bounce; the deep skin well exposed. 35mm lens at f/2.5, small-business stock photography, unbranded packaging. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black entrepreneur packing online orders" — e-commerce, small business, packing orders, home business, handmade, entrepreneur, shipping

**14.3 Auto shop owner doing the books**
> Photorealistic stock photo of a Black woman auto-repair shop owner in her 50s with medium-dark skin and short grey natural hair, wearing work coveralls, sitting at a desk in her garage office reviewing figures on a laptop, with a car on a lift visible through the window behind her. The mood is competent, grounded and proud. Medium shot at desk height, with the garage in soft focus. Mixed light: warm desk lamp key and cool garage fill, with exposure set for her face. 35mm lens at f/2.8, small-business stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black woman auto shop owner doing accounts" — small business owner, auto repair, mechanic, entrepreneur, bookkeeping, woman-owned business, garage

---

## #15 Black friends, everyday leisure ("Black joy")

**15.1 Coffee shop laughter**
> Photorealistic candid photo of three Black friends in their mid-20s (a woman with deep ebony skin and long knotless braids, a man with medium-dark skin and a fade, a woman with warm umber skin and a short 4b cut) sitting by the window of a cozy coffee shop and laughing so hard one of them covers her mouth. Lattes on the table. The mood is unposed, real Black joy. Medium shot at table height, with the window bright behind them. Soft window light and warm bounce; skin glowing with detail. 35mm lens at f/1.8, golden lifestyle grade, stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black friends laughing in coffee shop" — Black joy, friendship, coffee shop, laughter, young adults, leisure, candid, lifestyle

**15.2 Road trip**
> Photorealistic lifestyle photo of four Black friends in their late 20s with a range of skin tones and hairstyles, sitting in a vintage convertible on an open coastal highway, singing along with arms raised and hair blowing in the wind. The mood is freedom, fun and adventure. Shot from the front seat looking back at the passengers, with ocean and sky providing copy space. Golden-hour backlight with natural fill, faces luminous. 24mm lens at f/4, warm lifestyle grade, stock photography, no license plates or logos. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black friends on summer road trip" — road trip, Black joy, friends, summer, convertible, adventure, freedom, travel

**15.3 Backyard game night**
> Photorealistic candid photo of a group of Black friends in their 30s with varied body types, including a plus-size woman and a tall slim man, and skin tones from medium to deep brown, playing a lively card game at a backyard table under string lights at dusk, with one friend celebrating a win while others groan and laugh. The mood is warm, competitive and full of joy. Medium-wide shot at seated height. Warm string-light practicals with a soft LED fill so all faces hold detail. 35mm lens at f/2, golden lifestyle grade, stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black friends playing cards at backyard party" — game night, Black joy, friends, backyard, string lights, fun, celebration, leisure

---

## #16 Afro-Latin American and Afro-Brazilian everyday life

Add to the negatives: `--no samba costume, carnival, religious ritual, favela cliché`

**16.1 São Paulo office**
> Photorealistic stock photo of an Afro-Brazilian woman in her mid-30s with deep brown skin and voluminous 4b curls, wearing a modern blouse, leading a meeting with a team of mostly Afro-Brazilian colleagues in a contemporary São Paulo office with a city skyline view. She smiles and gestures toward a laptop. The mood is professional, confident and aspirational. Medium-wide shot at table height, with the skyline window giving copy space. Soft daylight and warm fill; skin rich and detailed. 35mm lens at f/2.8, corporate stock photography, no readable text. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Afro-Brazilian businesswoman leading meeting in São Paulo" — Afro-Brazilian, Brazil, São Paulo, business, leadership, office, Black Latin American professional

**16.2 Morning run in Salvador**
> Photorealistic lifestyle photo of an Afro-Brazilian couple in their 40s, a man with dark ebony skin and a shaved head and a woman with medium-dark skin and short twists, jogging side by side along the Salvador, Bahia waterfront at sunrise, with the ocean and the old town in soft focus. Unbranded athletic wear. The mood is healthy, energized and happy. Medium-wide tracking shot, with sky and sea giving copy space. Warm sunrise side light with natural fill, skin glowing. 85mm lens at f/2.8, wellness stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Afro-Brazilian couple jogging in Salvador at sunrise" — Afro-Brazilian, Salvador, Bahia, running, healthy lifestyle, fitness, couple, wellness, Brazil

**16.3 Family lunch in Cartagena**
> Photorealistic candid photo of an Afro-Colombian multigenerational family (a grandmother with silver curls, parents in their 30s, two children) with skin tones from medium brown to deep ebony, sharing a lunch of fried fish, coconut rice and patacones on a colorful balcony in Cartagena, Colombia, laughing together. The mood is everyday warmth and belonging. Medium-wide shot at table height, with the colonial street in soft focus. Bright open shade with warm bounce; all faces well exposed. 35mm lens at f/2.5, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Afro-Colombian family lunch in Cartagena" — Afro-Colombian, Afro-Latino, family meal, Cartagena, Colombia, multigenerational, Latin American family

---

## #17 Contemporary urban and professional Africa

Add to the negatives: `--no safari, poverty, huts, dirt road, charity`

**17.1 Lagos fintech user**
> Photorealistic stock photo of a Nigerian woman in her late 20s with deep brown skin and long braids, wearing a stylish ankara-print blazer over a plain top, standing on a busy modern Lagos street with glass office towers and smiling as she makes a mobile payment on her smartphone, whose screen shows a blank interface. The mood is modern, confident and aspirational. Medium shot at eye level, with the city in soft bokeh on the right for copy. Bright open daylight with soft fill, skin luminous. 85mm lens at f/2, urban lifestyle stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Nigerian woman using mobile banking in Lagos" — Lagos, Nigeria, fintech, mobile payment, African city, young professional, smartphone, modern Africa

**17.2 Nairobi startup office**
> Photorealistic photo of a Kenyan startup team of five in their 20s and 30s, with skin tones from medium brown to dark ebony, in a bright open-plan Nairobi tech office with plants and a window view of the city, gathered around a laptop and celebrating a milestone with high-fives. The mood is energetic, innovative and proud. Medium-wide shot at standing height. Daylight and warm fill; every face well exposed. 24mm lens at f/2.8, corporate stock photography, no readable screens. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Kenyan tech startup team celebrating in Nairobi" — Nairobi, Kenya, startup, tech team, African innovation, office, success, modern Africa

**17.3 Accra family at a modern mall**
> Photorealistic lifestyle photo of a middle-class Ghanaian family in Accra (a father in his 40s with dark ebony skin wearing a smart shirt, a mother with medium-dark skin and a sleek natural updo, a teenage daughter and a young son) strolling through a bright, modern shopping mall carrying shopping bags and laughing. The mood is relaxed and aspirational everyday life. Full-length shot at eye level, with the mall in soft bokeh. Bright interior light with warm fill. 50mm lens at f/2.2, lifestyle stock photography, no storefront logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Ghanaian family shopping at mall in Accra" — Accra, Ghana, family, shopping, middle class, modern Africa, lifestyle, consumer

---

## #18 Black British life, specific diaspora cultures

**18.1 Nigerian-British family on a high street**
> Photorealistic stock photo of a Nigerian-British family (a mother in her 40s with deep brown skin wearing a gele-inspired headwrap with a smart coat, a father in his 40s with dark skin and glasses, two teenagers in school uniforms) walking along a busy South London high street with terraced shops and red buses blurred behind, chatting and laughing. The mood is everyday belonging and pride. Medium-wide shot at eye level, with copy space in the overcast sky. Soft overcast daylight with a reflector fill so the deep skin holds warmth. 50mm lens at f/2.5, lifestyle stock photography, no readable shop signs. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Nigerian British family walking on London high street" — Black British, Nigerian British, London, high street, family, UK, diaspora, everyday life

**18.2 Somali-British mother and kids in a park**
> Photorealistic lifestyle photo of a Somali-British mother in her 30s with medium-dark brown skin, wearing a colorful hijab and long dress, pushing her laughing 5-year-old son on a swing in a green council-estate park in Birmingham, while her daughter (10, also in a hijab) watches and smiles. The mood is warm and everyday. Medium-wide shot at eye level, with trees and estate buildings in soft focus. Soft overcast light and warm reflector fill, faces well exposed. 85mm lens at f/2.8, UK lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Somali British mother with children in park" — Somali British, Black British, Muslim family, park, UK, motherhood, community, diaspora

**18.3 Carnival costume prep**
> Photorealistic candid photo inside a community hall in West London, where Jamaican-British and Trinidadian-British women and men aged 15 to 70, with skin tones from medium brown to deep ebony, sew sequins and feathers onto vibrant carnival costumes at long tables, chatting and laughing. An older woman with silver locs shows a teenage girl a stitch. The mood is craft, heritage and community. Wide shot at a slight elevation. Warm practical light with soft window fill; every face well exposed. 35mm lens at f/2.8, documentary-style stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Caribbean British community preparing carnival costumes" — carnival prep, Caribbean British, Jamaican British, Trinidadian British, costume making, community, London, heritage

---

## #19 Black students: college, HBCU and campus life

Add to the negatives: `--no university logo, crest, Greek letters, readable text`

**19.1 Study group on campus**
> Photorealistic stock photo of four Black college students aged 19-22 with skin tones from medium to deep brown and hair in braids, a fade, locs and a TWA, studying together around a table in a sunlit campus library with laptops and textbooks, one explaining a concept as the others take notes and nod. The mood is focused, ambitious and supportive. Medium-wide shot at table height, with tall windows behind them. Soft daylight and warm fill; skin rich and detailed. 35mm lens at f/2.5, education stock photography, no logos. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black college students in study group" — college students, HBCU, study group, university, library, education, Black students, campus life

**19.2 Graduation celebration**
> Photorealistic photo of a Black woman graduate in her early 20s with deep ebony skin and a sleek natural afro puff under her mortarboard, wearing a plain black gown with a kente-pattern stole, hugging her tearful, proud grandmother (70s, silver hair, church hat) on a sunny campus lawn as family cheers in the background. The mood is overwhelming joy and pride. Medium shot at eye level, with the lawn and trees in soft bokeh. Bright sun with reflector fill, deep skin luminous. 85mm lens at f/2, celebration stock photography, no university insignia. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black graduate hugging grandmother at graduation" — graduation, college graduate, HBCU, proud family, grandmother, achievement, celebration, kente stole

**19.3 Black teacher in K-12 classroom**
> Photorealistic stock photo of a Black male teacher in his early 30s with dark ebony skin, glasses, a cardigan and a bow tie, kneeling beside the desk of an 8-year-old Black boy in a bright elementary classroom and helping him with a math problem while other children of mostly Black and brown backgrounds work nearby. The mood is encouraging, patient and joyful learning. Medium shot at the children's eye level, with colorful classroom walls (no readable text) giving copy space. Soft daylight with warm fill. 35mm lens at f/2.5, education stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black male teacher helping student in classroom" — Black teacher, elementary school, education, male educator, classroom, learning, student support

---

## #20 Black LGBTQ+ couples and families

**20.1 Grocery shopping together**
> Photorealistic candid photo of a Black gay couple in their late 30s, one man with deep brown skin and short locs and the other with medium-dark skin and a beard, shopping in the produce aisle of a neighborhood grocery store, one holding up an avocado as they laugh, with their 5-year-old daughter riding in the cart. The mood is everyday, domestic and affectionate. Medium shot at eye level, with the produce in soft focus. Bright store light with warm fill, skin well exposed. 50mm lens at f/2.2, family lifestyle stock photography, no brands. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black gay dads grocery shopping with daughter" — LGBTQ family, gay dads, Black family, grocery shopping, parenting, everyday life, same-sex parents

**20.2 Anniversary dinner at home**
> Photorealistic lifestyle photo of a Black lesbian couple in their 50s, one with dark ebony skin and a silver close-cropped natural cut and the other with warm umber skin and long locs, sharing a candlelit anniversary dinner at their dining table at home, clinking wine glasses and smiling lovingly. The mood is romantic, mature and tender. Medium two-shot from the side. Warm candlelight key with a soft ambient fill so the deep skin holds detail. 50mm lens at f/1.8, warm grade, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black lesbian couple celebrating anniversary at home" — LGBTQ couple, lesbian couple, anniversary, romance, mature couple, Black love, dinner

**20.3 Wedding prep**
> Photorealistic candid photo of a Black nonbinary person in their late 20s with deep brown skin and a short bleached fade, in a tailored suit, adjusting the bow tie of their partner, a Black woman with medium-dark skin and a 4c updo in a wedding jumpsuit, both laughing in a sunlit hotel room before their wedding ceremony. The mood is joy, nerves and love. Medium close-up at eye level, with the bright window giving copy space. Soft window light with warm bounce, skin glowing. 85mm lens at f/2, wedding stock photography. Crop-safe framing: subject centered with headroom and side margin so the frame crops cleanly to 4:5 and 9:16. --ar 2:3 --style raw

*Also generate:* `--ar 3:2` as a separate horizontal variation for web banners. Replace the framing wording with: "Horizontal frame, main subject on the left third, clean negative space on the right for copy." Keep it visibly different from the vertical version (research.md Section 7.2).

*Keywords/title:* "Black LGBTQ couple getting ready for wedding" — LGBTQ wedding, queer couple, nonbinary, Black love, wedding day, getting ready, celebration

---

## #21 Black wealth-building and personal finance

**21.1 First-home keys**
> Photorealistic stock photo of a Black couple in their early 30s, a woman with deep ebony skin and box braids and a man with medium-dark brown skin and a fade, standing on the porch of their new suburban home and holding up a set of house keys with big smiles. A plain "sold" sign without text stands blurred in the yard. The mood is achievement, pride and new beginnings. Medium shot from a slightly low angle, with the house and blue sky giving copy space. Late-afternoon sun with reflector fill, skin luminous. 50mm lens at f/2.5, real-estate stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black couple holding keys to new home" — first-time homebuyers, homeownership, mortgage, new home, real estate, Black couple, wealth building

**21.2 Meeting a Black financial advisor**
> Photorealistic stock photo of a Black couple in their late 50s (a woman with medium-dark skin and silver locs, a man with dark ebony skin and a grey beard) meeting with a Black woman financial advisor in her 40s (deep brown skin, sleek natural bun, blazer) in a bright modern office, reviewing a retirement plan chart on a tablet with no readable numbers. Everyone is engaged and smiling. The mood is trust, planning and confidence. Medium-wide shot at table height, with the window giving copy space. Soft daylight and warm fill. 35mm lens at f/2.8, financial services stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black couple meeting financial advisor for retirement planning" — financial planning, retirement, financial advisor, investing, wealth management, Black couple, trust

**21.3 Intergenerational money talk**
> Photorealistic lifestyle photo of a Black mother in her mid-40s with rich mahogany skin and a short natural cut, sitting at the kitchen table with her 16-year-old son (dark skin, twists) and showing him an investing app on her phone (blank screen) while he takes notes in a notebook. The mood is empowering, educational and warm. Medium shot at table height. Warm morning window light and soft fill; skin well exposed. 50mm lens at f/2.2, lifestyle finance stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black mother teaching teen son about investing" — financial literacy, investing, generational wealth, parenting, teen, money management, family finance

---

## #22 Diverse Black body types in fitness and wellness

**22.1 Plus-size yoga**
> Photorealistic stock photo of a plus-size Black woman in her mid-30s with deep brown skin and a high 4c puff, wearing unbranded fitted activewear, holding a strong warrior II pose on a yoga mat in a sunlit studio with wooden floors and plants. The mood is strength, calm and self-confidence. Full-length shot at waist height, with a clean wall on the right for copy space. Soft natural window light and warm fill, skin luminous with highlights. 35mm lens at f/2.8, wellness stock photography, body-positive, unretouched shape. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Plus-size Black woman doing yoga" — body positive, plus size fitness, yoga, wellness, strength, self-care, Black woman, curvy

**22.2 Strength training**
> Photorealistic photo of a Black woman in her early 50s with dark ebony skin, a muscular build and short grey natural hair, lifting a barbell in a deadlift in a bright modern gym, with a focused, determined expression. A Black male trainer in his 30s spots her nearby. The mood is power, discipline and pride. Low-angle medium-wide shot. Soft overhead light plus a warm side key that sculpts the muscles and holds skin detail. 35mm lens at f/2.8, fitness stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Mature Black woman weightlifting in gym" — strength training, weightlifting, fitness over 50, gym, healthy aging, power, deadlift

**22.3 Swimming with a natural-hair swim cap**
> Photorealistic lifestyle photo of a Black woman in her late 20s with deep brown skin, wearing an oversized swim cap that fits her locs, smiling in the shallow end of a bright indoor pool alongside two friends (a larger-bodied woman with medium-dark skin, and a man with dark skin and a fade). They have just finished laps. The mood is joyful, healthy and inclusive. Medium shot at water level, with the turquoise water giving copy space. Bright skylight with reflections bouncing onto faces, skin glowing. 35mm lens at f/2.8, wellness stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black woman in swim cap for locs at pool" — swimming, natural hair swim cap, locs, fitness, friends, pool, inclusive wellness, body diversity

---

## #23 Lone-parent and co-parenting households, shown positively

**23.1 Single dad morning routine**
> Photorealistic lifestyle photo of a Black single father in his late 30s with deep ebony skin and a short beard, wearing a crisp shirt, packing lunchboxes at a bright kitchen counter while his 9-year-old daughter (medium-dark skin, two French braids) eats cereal and tells him a story, and they both laugh. The mood is competent, loving and organized. Medium-wide shot at counter height, with the window light giving copy space on the left. Warm morning sun and soft fill. 35mm lens at f/2.5, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black single dad making lunch with daughter" — single father, morning routine, parenting, fatherhood, family, school lunch, single parent

**23.2 Single mom homework help**
> Photorealistic stock photo of a Black single mother in her early 40s with rich mahogany skin and shoulder-length locs, wearing a comfy sweater, sitting at a dining table in the evening and helping her 11-year-old son (dark skin, short fade) with homework on a laptop. Both smile as he finally solves the problem. The mood is warm, capable and proud. Medium two-shot at table height. Warm pendant lamp key with soft fill, faces well exposed. 50mm lens at f/2, family lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black single mom helping son with homework" — single mother, homework, parenting, education, family, evening, single parent household

**23.3 Co-parents at a birthday party**
> Photorealistic candid photo of Black co-parents in their 30s, a mother with medium-dark skin and braids and a father with deep ebony skin and locs, standing together and smiling as their 7-year-old son (deep brown skin, afro) blows out the candles on his birthday cake at a backyard party with balloons. The mood is cooperative, celebratory and loving. Medium shot at the child's eye level. Bright afternoon shade with warm fill. 50mm lens at f/2.2, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black co-parents celebrating son's birthday" — co-parenting, birthday party, separated parents, family, celebration, child, positive parenting

---

## #24 Black weddings and life milestones

Cultural accuracy: keep each ceremony to one culture (Section 5.14).

**24.1 Nigerian Yoruba traditional wedding**
> Photorealistic stock photo of a Yoruba Nigerian couple in their early 30s at their traditional engagement ceremony in Lagos, the bride with deep brown skin wearing coordinated aso-oke with a tall gele and coral beads and the groom with dark ebony skin in a matching agbada and fila, dancing joyfully as guests in coordinated aso-ebi spray money around them. The mood is celebration, heritage and joy. Medium-wide shot at eye level, with festive décor in bokeh. Warm event lighting with a soft front key; skin luminous and fabric detail rich. 50mm lens at f/2, wedding stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Yoruba couple dancing at traditional Nigerian wedding" — Nigerian wedding, Yoruba, traditional wedding, aso-oke, gele, agbada, African wedding, celebration

**24.2 Jumping the broom**
> Photorealistic photo of an African American bride and groom in their late 20s, the bride with medium-dark skin and an elegant natural updo in a white gown and the groom with deep ebony skin in a tailored suit, holding hands and jumping over a decorated broom at an outdoor garden wedding as family members cheer. The mood is joyful, traditional and loving. Full-length shot at a slightly low angle, freezing the jump, with the garden behind. Golden-hour backlight and reflector fill. 70-200mm lens at 100mm, f/2.8, wedding stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "African American couple jumping the broom at wedding" — jumping the broom, Black wedding, African American tradition, bride and groom, celebration, marriage

**24.3 Ghanaian baby naming ceremony**
> Photorealistic candid photo of a Ghanaian outdooring (baby naming) ceremony in a family courtyard in Kumasi: a grandmother in her 70s with deep brown skin, wearing white cloth, gently holds the newborn while proud parents in their 30s, also in white, look on. Family members gather around smiling. The mood is reverent, joyful and generational. Medium-wide shot at eye level. Early-morning soft daylight with warm fill, skin well exposed. 35mm lens at f/2.5, cultural lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Ghanaian family at baby naming ceremony" — outdooring, baby naming ceremony, Ghana, Kumasi, African tradition, newborn, family, grandmother

---

## #25 Black people with technology and AI in daily life

**25.1 Grandmother on a video call**
> Photorealistic lifestyle photo of a Black grandmother in her late 70s with dark ebony skin, silver locs and reading glasses, sitting in a cozy armchair and laughing as she waves at her grandchildren on a tablet video call (blurred screen faces). The mood is connection, joy and tech confidence. Medium close-up from a slight angle, with the warm living room giving copy space. Soft window light and warm lamp fill; skin texture and silver hair crisp. 50mm lens at f/2, senior lifestyle stock photography, no app interface. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black grandmother video calling grandkids on tablet" — seniors and technology, video call, grandparent, digital connection, tablet, active aging, family

**25.2 Teen building a robot**
> Photorealistic stock photo of a Black teenage boy, 14, with deep brown skin and short twists, wearing a hoodie, carefully adjusting the wiring of a small wheeled robot at a makerspace workbench while a Black woman mentor in her 30s (medium-dark skin, locs, safety glasses on her head) watches encouragingly, laptop open beside them. The mood is curiosity and innovation. Medium shot at bench height. Cool workshop light balanced with a warm side key so skin stays rich. 35mm lens at f/2.5, STEM stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black teen building robot at makerspace" — robotics, STEM education, teen, makerspace, engineering, mentor, coding, innovation

**25.3 Farmer using an app in Rwanda**
> Photorealistic stock photo of a Rwandan farmer in her 40s with dark ebony skin and a patterned headwrap, wearing a work shirt, standing in a lush terraced green field in the hills outside Kigali and checking crop data on a smartphone (blank screen) with a confident smile. The mood is modern, empowered agriculture. Medium shot, with the rolling green hills giving copy space. Bright morning light with natural fill, skin luminous. 50mm lens at f/2.8, agritech stock photography, no poverty framing. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Rwandan farmer using smartphone app in field" — agritech, Rwanda, African farmer, mobile technology, smart farming, agriculture, digital Africa

---

# Part 2: Seasonal Prompts

Upload at least 3 months before each date (Section 4). Tag holiday work as each platform asks (e.g. Shutterstock "sstkholiday"). Keep everyday imagery as the bulk of the portfolio (Section 5.13).

## MLK Day / Day of Service (January, upload Oct-Nov)
> Photorealistic stock photo of intergenerational Black volunteers (a man in his 70s with a grey beard, a woman in her 40s with locs, teenagers aged 14-17) with skin tones from medium to deep brown, wearing plain volunteer t-shirts with no text, painting a community center mural and sorting food-drive boxes together on a crisp winter day, all smiling. The mood is service, unity and hope. Medium-wide shot at eye level, with open wall space for copy. Soft winter daylight with warm reflector fill. 35mm lens at f/2.8, community stock photography, no portraits or likeness of any historical figure, no readable text. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black volunteers on day of service" — day of service, volunteering, community service, intergenerational, MLK Day, giving back

## Black History Month, US/Canada (February, upload Nov)
> Photorealistic lifestyle photo of a Black family (a mother with deep brown skin and a natural afro, a father with medium-dark skin and glasses, two kids aged 6 and 10) curled up together on a living-room sofa reading a picture book about a Black inventor (illustrated cover with no readable title or real likeness), the children pointing excitedly. The mood is pride, curiosity and contemporary everyday life. Medium shot at eye level, with copy space on the right. Warm afternoon window light and soft fill. 50mm lens at f/2.2, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black family reading together for Black History Month" — Black History Month, family reading, children's books, heritage, education, pride

## Valentine's Day (February, upload Nov-Dec)
> Photorealistic stock photo of an older Black couple in their 70s, a woman with dark ebony skin and silver locs in a red dress and a man with medium-dark skin and a white beard in a blazer, slow dancing in their living room by soft lamplight, foreheads touching and eyes closed, with a small vase of roses nearby. The mood is enduring love and tenderness. Medium shot, with a dark warm background giving copy space. Warm lamp key with soft fill so the deep skin glows with detail. 85mm lens at f/1.8, romantic stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Senior Black couple slow dancing on Valentine's Day" — Valentine's Day, older couple, Black love, romance, anniversary, enduring love

## Women's History Month / International Women's Day (March, upload Dec)
> Photorealistic stock photo of a Black woman electrician in her early 30s with deep ebony skin and box braids tied back, wearing a hard hat, safety glasses and hi-vis vest, confidently installing wiring on a modern construction site with a city skyline behind, looking at camera with a quiet smile. The mood is skilled, strong and proud. Medium shot from a slightly low angle, with sky for copy space. Bright daylight with reflector fill so her face stays well exposed under the hard hat. 50mm lens at f/2.8, workplace stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black woman electrician on construction site" — women in trades, International Women's Day, electrician, construction, skilled trades, women's history month

## Black Maternal Health Week (April 11-17, upload Jan)
> Photorealistic stock photo of a pregnant Black woman in her late 20s with medium-dark brown skin and short locs doing a prenatal yoga stretch on a mat at home while her Black doula (40s, deep ebony skin, headwrap) supports her lower back and guides her breathing. The mood is empowered, calm and cared for. Medium-wide shot at floor level, with sunlit wall space for copy. Soft window light and warm fill. 35mm lens at f/2.5, maternal-health stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Pregnant Black woman with doula doing prenatal yoga" — Black Maternal Health Week, doula, prenatal yoga, pregnancy, maternal health, support

## Mother's Day (May, upload Feb)
> Photorealistic lifestyle photo of three generations of Black women (a grandmother in her 70s with silver curls, a mother in her 40s with deep brown skin and locs, a daughter aged 12 with a twist-out) laughing together in a sunny kitchen as they bake a cake, flour on their hands, the daughter hugging her grandmother from behind. The mood is love, legacy and joy. Medium shot at counter height. Warm morning light with soft fill, all skin tones rich. 35mm lens at f/2.2, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Three generations of Black women baking on Mother's Day" — Mother's Day, grandmother, mother and daughter, family, baking, generations

## Mental Health Awareness Month (May, upload Feb)
> Photorealistic stock photo of a Black woman in her mid-30s with deep ebony skin and a short 4c cut, sitting cross-legged on a cushion by a sunny window and meditating with eyes closed and a gentle smile, with plants and a journal beside her. The mood is peace and restoration. Medium shot at floor level, with generous copy space to the right. Soft diffused daylight and warm bounce, luminous skin. 50mm lens at f/2, wellness stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black woman meditating at home" — mental health awareness, meditation, mindfulness, self-care, wellbeing, calm

## Juneteenth (June 19, upload Mar)
> Photorealistic stock photo of a joyful Black family reunion cookout in a sunny backyard: multiple generations aged 2-85 with skin tones from medium to deep ebony gather around a picnic table loaded with red foods and drinks (watermelon, red velvet cake, strawberry soda in plain bottles, barbecue). A grandfather raises a glass in a toast while kids run in the background. The mood is freedom, celebration and togetherness. Wide shot at standing eye level, with blue sky for copy space. Bright afternoon sun with reflector fill; all faces well exposed, no squinting. 35mm lens at f/4, celebration stock photography, no flags with text or logos. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black family Juneteenth cookout with red foods" — Juneteenth, family reunion, cookout, freedom day, celebration, red foods, summer

## Father's Day (June, upload Mar)
> Photorealistic lifestyle photo of a Black father in his 40s with dark ebony skin and a grey-flecked beard teaching his 12-year-old son (medium-dark skin, short locs) to cook in a home kitchen, both in aprons and laughing as the son flips a pancake. The mood is warmth, mentorship and fun. Medium two-shot at counter height. Warm window light with soft fill. 35mm lens at f/2.2, family stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black father teaching son to cook" — Father's Day, father and son, cooking together, fatherhood, family

## Pride (June, upload Mar)
> Photorealistic candid photo of a Black trans woman in her early 30s with deep brown skin and long locs and her Black boyfriend (30s, medium-dark skin, fade) walking hand in hand through a city neighborhood on a sunny Saturday, with a small plain rainbow ribbon on her tote bag, laughing together. The mood is everyday love and pride. Medium-wide shot at eye level, with the street in soft bokeh. Golden daylight with reflector fill. 85mm lens at f/2, lifestyle stock photography, no logos. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black trans woman and partner walking in city" — Pride month, LGBTQ, transgender, Black love, couple, everyday life

## Men's Health Month (June, upload Mar)
> Photorealistic stock photo of three Black men in their 50s and 60s with skin tones from medium to deep ebony, in unbranded athletic wear, finishing an early-morning walk in a park and laughing as one checks his heart rate on a plain smartwatch. The mood is health, friendship and vitality. Medium-wide shot at eye level, with sky for copy space. Golden morning light with fill. 85mm lens at f/2.8, healthy lifestyle stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Mature Black men walking for heart health" — Men's Health Month, heart health, walking group, active seniors, fitness, friendship

## Black Breastfeeding Week (last week of August, upload May)
> Photorealistic stock photo of a Black mother in her early 30s with dark ebony skin and a natural afro, breastfeeding her baby on a park bench under a shady tree while her partner (Black man, 30s, medium-dark skin) sits beside her offering a water bottle. Discreet, tasteful framing. The mood is normal, confident and supported. Medium shot at bench height, with greenery giving copy space. Dappled shade with warm reflector fill, skin glowing. 85mm lens at f/2, breastfeeding stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black mother breastfeeding in park with partner" — Black Breastfeeding Week, breastfeeding in public, nursing mother, partner support, infant feeding

## Back to School (August, upload May)
> Photorealistic stock photo of a smiling Black female teacher in her 50s with deep brown skin and a short grey natural cut, kneeling to greet a nervous 6-year-old Black girl (medium-dark skin, braids with beads, new backpack) at the classroom door on the first day of school while the girl's mother looks on. The mood is welcome and reassurance. Medium shot at child height, with the bright classroom giving copy space. Soft daylight and warm fill. 35mm lens at f/2.5, education stock photography, age-appropriate, no readable text. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black teacher welcoming student first day of school" — back to school, first day, Black teacher, elementary, education, welcome

## Black Business Month (August, upload May)
> Photorealistic stock photo of a Black man florist in his 40s with deep ebony skin, short locs and a canvas apron, standing proudly at the doorway of his flower shop surrounded by buckets of colorful blooms and flipping a blank "open" sign. The mood is pride and community. Medium shot at eye level, with the storefront giving copy space. Morning sun and soft fill. 50mm lens at f/2.2, small-business stock photography, no readable signage. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black florist opening his flower shop" — Black Business Month, small business owner, florist, entrepreneur, Black-owned business

## Notting Hill Carnival (late August, upload May)
> Photorealistic stock photo of a Jamaican-British family in a West London kitchen preparing carnival food: a grandmother in her 70s with deep brown skin seasoning jerk chicken, a mother with medium-dark skin stirring rice and peas, and kids helping wrap festival dumplings, with feathered costumes hanging in the doorway. The mood is anticipation, heritage and joy. Medium-wide shot at counter height. Warm window light and fill. 35mm lens at f/2.5, lifestyle stock photography, commercial-release style with no real event branding. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Caribbean British family cooking for carnival" — carnival, Caribbean food, Jamaican British, family cooking, jerk chicken, London, heritage

## HBCU Homecoming season (Sept-Oct, upload Jun-Jul)
> Photorealistic stock photo of Black alumni in their 30s to 60s, with varied skin tones and styles, in plain-colored school-spirit sweaters without letters or logos, reuniting on a sunny autumn campus lawn, hugging and laughing, with a marching band blurred in the background. The mood is pride, nostalgia and celebration. Medium-wide shot at eye level. Golden autumn light with reflector fill. 50mm lens at f/2.5, celebration stock photography, no university insignia or Greek letters. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black alumni reuniting at college homecoming" — homecoming, HBCU, alumni reunion, college, celebration, autumn

## Black History Month, UK (October, upload Jun-Jul)
> Photorealistic stock photo of a Ghanaian-British family (a father in his 40s with dark ebony skin wearing a kente-pattern scarf over a coat, a mother with medium-dark skin, two children) visiting a bright modern museum gallery in London and looking at contemporary African-diaspora art (abstract paintings, no real artworks reproduced). The mood is curiosity, pride and belonging. Medium-wide shot from behind at a three-quarter angle. Soft gallery light with warm fill, faces well exposed. 35mm lens at f/2.8, cultural stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Ghanaian British family at museum, Black History Month UK" — Black History Month UK, Ghanaian British, museum visit, family, heritage, London

## Dia da Consciência Negra, Brazil (November 20, upload Aug)
> Photorealistic stock photo of an Afro-Brazilian family in São Paulo (a grandmother with silver curls and deep brown skin, parents in their 30s, two children) enjoying a relaxed holiday picnic in a city park with home-cooked food, the father reading to the kids and the grandmother laughing. The mood is pride, rest and everyday Black Brazilian joy. Medium-wide shot at seated height, with trees and sky for copy space. Soft afternoon light with fill. 35mm lens at f/2.8, lifestyle stock photography, no samba or ritual clichés. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Afro-Brazilian family picnic on Black Consciousness Day" — Dia da Consciência Negra, Afro-Brazilian, Brazil, family, picnic, São Paulo, Black Consciousness Day

## Thanksgiving / Friendsgiving (November, upload Aug)
> Photorealistic stock photo of a Black multigenerational family Thanksgiving: a grandfather in his 80s with a white beard carving a turkey at the head of a table set with mac and cheese, collard greens, candied yams and sweet potato pie, surrounded by family aged 3-60 with skin tones from medium to deep ebony, all holding hands for grace with smiles. The mood is gratitude and togetherness. Wide shot from the end of the table. Warm practical lights with soft window fill, faces well exposed. 35mm lens at f/2.8, holiday stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black family Thanksgiving dinner saying grace" — Thanksgiving, family dinner, gratitude, soul food, multigenerational, holiday

## Christmas (December, upload Sept)
> Photorealistic stock photo of a Black Santa Claus in his 60s with deep ebony skin and a natural white beard, in a classic red suit, sitting in a cozy living room by a decorated tree and laughing as a 5-year-old Black girl (medium-dark skin, afro puffs, pajamas) whispers her wish in his ear. The mood is magic, warmth and wonder. Medium shot at child height, with tree lights in bokeh giving copy space. Warm tree and lamp light with a soft key on faces. 85mm lens at f/1.8, holiday stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "Black Santa listening to little girl's Christmas wish" — Black Santa, Christmas, holiday, child, wonder, festive, African American Christmas

## Kwanzaa (December 26-January 1, upload Sept)
> Photorealistic stock photo of an African American family (parents in their 40s with deep brown and medium-dark skin, grandmother with silver locs, two children) gathered around a table with a wooden kinara holding seven candles arranged correctly (three red on the left, one black in the center, three green on the right), a mkeka straw mat, ears of corn, a unity cup and fruit. A child lights a candle while the family watches. Simple kente-pattern or solid-color clothing. The mood is reflection, heritage and unity. Medium shot at table height, with the dark warm background for copy space. Warm candlelight with a soft fill so faces keep detail. 50mm lens at f/2, holiday stock photography, culturally accurate. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Also generate:* `--ar 2:3` as a separate, re-framed vertical variation, not a crop of this frame. Replace the shot-size and copy-space wording with: "Vertical medium close-up, main subject centered, clean space above the head for text." Keep the pose or angle visibly different from the horizontal version (research.md Section 7.2).

*Keywords/title:* "African American family lighting Kwanzaa kinara" — Kwanzaa, kinara, unity cup, mkeka, African American holiday, heritage, family tradition

## New Year's Eve (December, upload Sept)
> Photorealistic candid photo of a group of Black friends in their 30s, with varied skin tones and body types, in sparkly party outfits, laughing and raising champagne flutes at midnight in a stylish apartment with city fireworks visible through the window and gold confetti in the air. The mood is celebration and joy. Medium-wide shot at eye level. Warm practical lights with a soft key from the front so the deep skin holds detail against the bright window. 35mm lens at f/1.8, celebration stock photography, no labels. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Black friends toasting at New Year's Eve party" — New Year's Eve, party, celebration, friends, champagne toast, fireworks

## Diaspora independence days (year-round, upload 3 months prior)

**Jamaican Independence (Aug 6)**
> Photorealistic stock photo of a Jamaican-Canadian family in a Toronto backyard celebrating with a picnic of ackee and saltfish, festival and sorrel drinks, wearing black, green and gold clothing, a grandfather playing dominoes with grandkids. The mood is heritage and joy. Medium-wide shot, golden afternoon light with fill, deep skin luminous. 35mm lens at f/2.8, lifestyle stock photography, no text. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Jamaican Canadian family celebrating independence day" — Jamaican Independence, diaspora, Caribbean Canadian, Toronto, family, heritage

**Nigerian Independence (Oct 1)**
> Photorealistic stock photo of young Nigerian professionals in their 20s and 30s in Lagos, wearing green-and-white modern ankara outfits, laughing and dancing at a rooftop party with the city skyline at sunset. The mood is pride and celebration. Medium-wide shot, warm sunset backlight with soft front fill, faces well exposed. 35mm lens at f/2.2, celebration stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "Nigerians celebrating Independence Day on Lagos rooftop" — Nigerian Independence Day, Lagos, celebration, young professionals, Nigeria

**Ghana Independence (Mar 6)**
> Photorealistic stock photo of a Ghanaian-American family in their Atlanta home preparing jollof rice and kelewele together, wearing kente-pattern accessories, with the teenage daughter filming on her phone and everyone laughing. The mood is pride and family. Medium shot at counter height, warm window light and fill. 35mm lens at f/2.5, lifestyle stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Ghanaian American family cooking for Ghana Independence Day" — Ghana Independence Day, Ghanaian American, diaspora, jollof, family, heritage

**Africa Day (May 25)**
> Photorealistic stock photo of African-diaspora friends in their 20s and 30s from different African countries, with skin tones from medium to deep ebony, sharing a potluck of dishes at a long table in a London community space, each in contemporary clothing with subtle nods to their heritage (no mixed or arbitrary ceremonial dress). Laughing and toasting. Medium-wide shot, warm practical light and soft fill. 35mm lens at f/2.5, celebration stock photography. Crop-safe framing: keep the main subjects away from the frame edges so a centered 3:2 or 1:1 crop still works. --ar 16:9 --style raw

*Keywords/title:* "African diaspora friends celebrating Africa Day" — Africa Day, African diaspora, potluck, friendship, London, celebration

## Health awareness hooks (year-round for healthcare buyers)

**Heart Month (Feb)**
> Photorealistic stock photo of a Black woman in her late 50s with deep brown skin and grey locs checking her blood pressure with a home monitor (plain, no brand) at her dining table, her husband (60s, dark skin) reading the result with her and smiling. Calm and proactive. Medium shot, soft window light with warm fill. 50mm lens at f/2.2, healthcare stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black couple checking blood pressure at home" — heart health, hypertension, blood pressure, Heart Month, senior couple, home health

**Sickle Cell Awareness Month (Sept)**
> Photorealistic stock photo of a Black teenage boy, 15, with dark ebony skin and short twists, smiling while talking with a Black female hematologist (40s, medium-dark skin, braids) in a friendly clinic, his mother beside him. Hopeful and empowered, with no pain framing. Medium shot, soft daylight and warm fill. 50mm lens at f/2.2, healthcare stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black teen at hematology appointment with mother" — sickle cell awareness, hematology, teen patient, healthcare, Black doctor, family support

**Breast Cancer Awareness (Oct)**
> Photorealistic stock photo of three Black women in their 40s-60s, one a survivor with a short natural grey cut, walking arm in arm in plain pink tops at a sunny community charity walk and laughing. Hopeful and strong. Medium-wide shot, golden light with fill. 85mm lens at f/2.8, healthcare lifestyle stock photography, no logos or bibs with text. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Black women at breast cancer awareness walk" — breast cancer awareness, survivor, community walk, women's health, sisterhood

**Diabetes Month (Nov)**
> Photorealistic stock photo of a Black man in his early 60s with deep brown skin and a white goatee preparing a colorful healthy meal of grilled fish and vegetables in his kitchen, a plain glucose monitor on the counter, smiling. Active self-management. Medium shot, warm window light and fill. 35mm lens at f/2.5, healthcare stock photography. Crop-safe framing: generous margin around heads, hands and the key action so the frame crops cleanly to 16:9, 4:5 and 1:1. --ar 3:2 --style raw

*Keywords/title:* "Senior Black man cooking healthy meal, diabetes management" — diabetes, healthy eating, chronic condition, senior health, nutrition, self-care
