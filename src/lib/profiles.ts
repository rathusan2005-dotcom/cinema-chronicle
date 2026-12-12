import { ArchiveProfileBundle, FilmRecord, ProfileId } from '../types';
import {
  RATH_PROFILE,
  PRELOADED_LISTS,
  PRELOADED_COMMENTS,
  PRELOADED_WATCHLIST,
  getPreloadedFilmRecords
} from './letterboxdArchive';
import {
  NAADIA_PROFILE,
  NAADIA_LISTS,
  NAADIA_COMMENTS,
  NAADIA_WATCHLIST,
  getNaadiaFilmRecords
} from './naadiaArchiveData';

const RATH_DIRECTOR_PSYCHOANALYSIS: Record<string, string> = {
  'Damien Chazelle':
    "Your 12 screenings of Chazelle (with La La Land reigning as your #1 film of all time) diagnose a deep romantic melancholia. Chazelle's obsession with artistic sacrifice, bittersweet yearning, and the dissonance where love and ambition cannot coexist mirrors your own desire for greatness while carrying a quiet emotional ache.",
  'Christopher Nolan':
    "With 8 Nolan films logged (including 5★ for Interstellar and The Prestige), Nolan represents your intellectual sanctuary. You turn to him when you need grand cinematic architecture and cosmic high-concept stories anchored by aching, unshakeable grief—a father trying to reach his daughter across spacetime.",
  'Vetrimaaran':
    "Logging Vetrimaaran's raw filmography (Asuran, Vada Chennai, Viduthalai Part 1, Aadukalam) reveals your hunger for uncompromising moral realism. You reject sterile, formulaic entertainment when engaging with Tamil cinema—you crave soil-deep authenticity, systemic confrontation, and visceral justice.",
  'Mani Ratnam':
    "Your reverence for Mani Ratnam (Iruvar, Nayakan, Alaipayuthey, Bombay, Thalapathi) shows your deep cultural root in classical cinematic poetry. Mani Ratnam's interplay of shadows, rain, and AR Rahman's melodies connects directly to your innate sentimentality and historical romanticism.",
  'Gautham Vasudev Menon':
    "Your 5★ love for Vaaranam Aayiram and Vinnaithaandi Varuvaayaa diagnoses an acute vulnerability to boyhood nostalgia, father-son bonds, and devastating first-love heartbreaks that never fully heal.",
  'Lokesh Kanagaraj':
    "Your immersion into the LCU (Kaithi, Vikram, Master, Leo) functions as your cinematic adrenaline engine. You relish high-octane mass storytelling when it carries stylistic grit, Anirudh's intoxicating pulse, and layered world-building.",
  'Rajkumar Hirani':
    "Your 5★ devotion to 3 Idiots and PK points to a deep craving for heartfelt humanist warmth, critique of societal pressure, and laughter that softens existential anxiety.",
  'Prashanth Neel':
    "Your screenings of K.G.F 1 & 2 and Salaar represent your attraction to unapologetic, larger-than-life scale, mythic hero elevation, and theatrical euphoria.",
  'Karthik Subbaraj':
    "Your appetite for Karthik Subbaraj (Jigarthanda DoubleX, Petta, Mahaan, Iraivi) reveals a cinephile who worships metacinema, retro swagger, and the tension between art and violence.",
  'S. S. Rajamouli':
    "Bāhubali and RRR are your epic mythic compass—stories of brotherhood, impossible devotion, and unbridled cinematic spectacle that remind you why movies were invented.",
  'Richard Linklater':
    "Devouring the Before Trilogy in 3 days exposes your desire for unfiltered conversational intimacy—watching two souls speak across decades with zero pretense.",
  'Mari Selvaraj':
    "Pariyerum Perumal and Karnan strike straight at your emotional core through poetic resistance, symbolic animal grief, and the agonizing weight of caste oppression."
};

const NAADIA_DIRECTOR_PSYCHOANALYSIS: Record<string, string> = {
  'Mani Ratnam':
    'Fourteen screenings and your sole curated Letterboxd list ("mani ratnam ranked") make it undeniable: Mani Ratnam + A.R. Rahman (and Ilaiyaraaja) is the heartbeat of your cinema. As you wrote under Guru, "we all know that mani ratnam is my favorite director and that mani + ar rahman is my favorite duo ever." From Nayakan and Mouna Raagam to Bombay, Dil Se.., Iruvar, and O Kadhal Kanmani, you gravitate toward fierce emotions—love, struggle, and rain-drenched yearning.',
  'Greta Gerwig':
    'Three 5★ rewatches of Little Women (2019) in a single autumn plus Barbie ("a ken out of ken" with Ayse) reveal why Greta Gerwig feels like home to you: she writes women who refuse to shrink their hunger for love, ambition, and tenderness at the same time.',
  'Luca Guadagnino':
    'Between Bones and All (3× 5★!) and Call Me by Your Name (5★), Guadagnino is where your romantic sensibility goes all the way to the bone. You are drawn to his "eerily beautiful romances" where devotion feels hungry, vulnerable, slightly terrifying, and completely consuming.',
  'Yash Chopra':
    'Lamhe (5★, your 6,400-character epic review), Silsila (rewatched alongside Eternal Sunshine in April 2025), and Darr (4.5★ with mommy) prove your deep pull toward operatic Hindi yearning—unhealthy obsessions, silk scarves in rain, and hearts that refuse to move on quietly.',
  'Richard Linklater':
    'Your Letterboxd bio literally quotes Before Sunrise ("isn’t everything we do in life a way to be loved a little more?"). From screaming "AHHHHHH NOBODY TALKKKK TO ME" during your Dec 2024 Before Trilogy binge to writing a 5,900-character essay in Nov 2025 on how rare human connection transcends time, Linklater speaks directly to your ideal of being fully seen and understood.',
  'Paul Thomas Anderson':
    'Crowning Phantom Thread (5★) into your Top 4 Patron Saints ("alma putting me onnnn with the mushroom method!") alongside One Battle After Another (5★ with Nihal) shows your sharp taste for wicked, obsessive power dynamics disguised as prestige cinema.',
  'Imtiaz Ali':
    'Highway sits at #1 in your Patron Saints for a reason: your 5,500-character rewatch essay reframed a movie you misunderstood as a kid into a deeply personal portrait of finding solace, voice, and healing in the places you least expect.',
  'Hayao Miyazaki':
    'Spirited Away (5★) and Howl’s Moving Castle (5★) anchor your "daydreaming" sanctuary—lush, hand-painted worlds where wonder and gentleness coexist with quiet melancholy.',
  'Tim Burton':
    'Edward Scissorhands (5★), Corpse Bride, and Sleepy Hollow show your lifelong soft spot for gothic outsiders and "vulnerable men! my fav!"—gentle misfits wrapped in dark fairytales.',
  'M. Night Shyamalan':
    'Five diary logs (Signs 4.5★, The Sixth Sense 4★, Trap, Split) capture your cozy late-night spooky streak—you love a tense premise and a twisty mood watch, especially during Winter ’24 marathons.',
  'Damien Chazelle':
    'La La Land (2× 5★, including a Christmas Day 2024 rewatch) and Whiplash (5★) hit both ends of your spectrum: dizzying romantic longing and obsessive artistic perfectionism.',
  'James Wan':
    'From surviving the Insidious trilogy alongside mommy ("got to see my goat elise for one last time!") to late-night horror binges, Wan is the soundtrack of your hilarious family spooky nights.'
};

const RATH_REWATCH_PSYCHOANALYSIS: Record<string, string> = {
  'La La Land':
    'More than a favourite film, La La Land is your emotional baseline and personal time capsule. Look at how your relationship with it evolved across 11 logs: in Oct 2022, your highest praise was that the songs felt like watching a South Indian movie and taking 70 screenshots. By 2023 and 2024, it became a physical part of your life—watching it with a live orchestra at the Royal Albert Hall, buying a guitar just to learn Mia & Sebastian’s theme, forcing your mum and sister to watch it, and putting three friends onto it until they cried. Notice when you reach for it: whenever life feels heavy or lonely, or when you want to induct someone special (like Movie Night with Nadu) into how your heart works. You love it because you secretly identify with Seb’s stubborn romanticism—the belief that loving someone enough to push them toward their dreams, even if you don’t end up together, is the purest form of devotion.',
  'Sapta Sagaradaache Ello (Side A & Side B Duology)':
    'You never treat Side A and Side B as two separate movies—to you, they are one continuous 5-hour emotional wound that you willingly reopen every six months. After Niki pestered you 300 times to watch it, Side A shattered you so badly that even at 3 AM you couldn’t sleep without immediately starting Side B. What’s fascinating psychologically is how Side B grew on you: on Watch #1 you gave it 3.5★ because the pacing after the 10-year jump caught you off guard, yet by Watch #2 and #3 it jumped to 4.5★ as you wrote "i adore how much manu loved priya man i can’t wait to love a woman like that!" Manu remembering her phone number after ten years in prison hits the exact nerve you share across your entire Top 4: you are deeply drawn to men who love with an almost self-destructive, unwavering permanence.',
  '96':
    'If La La Land is your technicolour dream, 96 is your midnight ache. You literally dreamed about this film two weeks before your October 2024 rewatch and woke up itching to feel that heartbreak again. Every time you watch Ram and Jaanu, you drop the "rath try not to use letterboxd as a journal challenge (IMPOSSIBLE)" disclaimer because this movie strips away your comedic armour. And notice May 2025: when mental fatigue hit and you couldn’t bring yourself to watch anything new, 96 was the exact comfort blanket you pulled over yourself—proving that for you, bittersweet nostalgia isn’t depressing; it’s where you feel most alive and understood.',
  'Vada Chennai':
    'Your 4 logs of Vada Chennai track your growth from a casual viewer into an obsessive detail-hunter. In 2021 it was a 4★ gangster flick; by 2023 you were dissecting why Samuthirakani’s Guna has that scar across his chest; and by late 2025 you were confessing that Dhanush’s bearded Anbu look literally inspired you to grow out your own beard. It satisfies the other half of your brain—when you aren’t yearning for poetic romance, you crave world-building with "holy aura", nonlinear puzzle pieces, and Santhosh Narayanan basslines that make you feel invincible.',
  'Bāhubali Duology (The Beginning & The Conclusion)':
    'Your July 2025 back-to-back double bill reads like pure inner-child euphoria. Having first logged them back in the 2021 IMDb era, sitting down for both parts in one go ten years after release made you feel like you’d been "living under a GINORMOUS ROCK". You aren’t cynical here at all—you let yourself completely geek out over Amarendra Baahubali knowing every soldier’s name in the Kunthala army, Keeravani’s god-tier score, and how gorgeous Rana and Anushka look. It’s the ultimate reminder that maximalist Indian myth-making still gives you goosebumps.',
  '(500) Days of Summer':
    'This is your most honest mirror. Many guys watch (500) Days of Summer and blame Summer, but across your 3 watches—from fresh off a breakup in 2021 to your Feb 2025 journal entry—you do the exact opposite: "everytime i watch this movie i get this deep feeling that i need to change myself cos i see a lot of myself in tom (which is NOT A GOOD THING !!!)". You use this film as a periodic self-audit against romantic projection and idealizing people in your head.',
  'Lover':
    'Alongside (500) Days of Summer, Lover is where you are bravest with yourself on this app. In Feb and May 2025, when life felt "bare stressful" and Letterboxd was your only outlet, you didn’t hide behind jokes—you admitted seeing flickers of Arun’s toxic insecurities in yourself and wanting badly to outgrow them. You return to Lover not because it’s easy, but because watching flawed people suffocate a relationship gives you the clarity to not repeat their mistakes.',
  'Velaiyilla Pattathari':
    'VIP is your pure dopamine reset button ("i’m SINGLE AND IM YOUNGUUUUUUUU !!!!"). Whenever adulthood or uni stress gets too serious, the first half of VIP—Dhanush’s comedic timing, Anirudh’s undefeated album, and your shameless Amala Paul crush—instantly restores your energy. Yet your refusal to emotionally process the "Amma Amma" sequence ("most depressing 15 mins of cinematic history, need it wiped off the face of the earth") shows how fiercely protective you are of family and maternal warmth.',
  'Sarpatta Parambarai':
    'From wanting to name your future kid Kabilan when it dropped in 2021 to your December 2024 rewatch, Sarpatta is your ultimate inertia-breaker. Even when you sat down in 2024 feeling zero motivation for a 3-hour boxing drama, the moment that first round bell rang and SaNa’s drums kicked in, you were locked in. It reminds you what it feels like to get off the canvas when you’re mentally exhausted.',
  'The Lego Batman Movie':
    'Behind all the tragic Tamil & Kannada romance in your Top 4, Lego Batman is your purest inner child. Ranked proudly as your #3 Batman movie right behind The Dark Knight and Matt Reeves’ The Batman, you reach for it with a plate of chicken biriyani whenever you feel homesick for uni accommodation or just need to laugh at dumb jokes ("alfred da buttler", the pirate ship bit, and Batman’s laugh that you admit is literally your own laugh).',
  'Rocky Aur Rani Kii Prem Kahaani':
    'The ultimate sleeper hit of your comfort vault. In Feb 2024 you started it thinking Ranveer might be cringey and gave it 3.5★; by December 2025, while sick in bed, you watched it TWO DAYS IN A ROW back-to-back and bumped it to 4.5★. Rocky Randhawa’s Shamshera-level golden-retriever himbo energy and English malapropisms ("hallos and walcomes") became your exact medicine when your body and mind needed pure, unpretentious warmth.',
  'Ante... Sundaraniki!':
    'You watched this 3-hour gem three times in barely six weeks (Nov 2024, Dec 2024 with your mum, and Jan 2025 with Niki). Notice why: Vivek Athreya’s non-linear, chaotic, deeply tender storytelling matches the exact rhythm of how you write your own "unnecessarily long and full of waffle" reviews. Even Nani’s terrible Tamil dubbing artist couldn’t ruin it for you—it became an instant safe harbour during late 2024.',
  'Vaaranam Aayiram':
    'The spiritual bedrock of your entire archive. You wrote it plain as day: "this film got me through a really tough time in life, and ava enna is nothing short of magic, that song lowkey saved my life in 2021." Every time you love a movie about grief, moving on, and rebuilding yourself from the ashes, you are echoing what Suriya and GVM gave you in 2021.',
  'Premalu':
    'Hidden inside your second Premalu review (Nov 2024) is the single most revealing sentence of your entire 2024–2025 marathon era: "lately i’ve only been feeling like peaceful when im watching a movie it’s acc a problem 😭😭😭😭". Premalu wasn’t just a cute Malayalam rom-com to you—it was nostalgia for your own friendship group and a 2.5-hour shelter where your racing brain could finally feel at peace.',
  'Monkey Man':
    'Your December 2024 rewatch of Monkey Man holds the key to why Cinema Chronicle exists: "i find reviewing movies easier than journalling bro i haven’t done an entry in over a month im actually SO cooked mentally it’s insane . i think thats y i like doing life updates on here lmao it’s less intimidating than a blank journal page." Movies gave you a prompt so you could talk about your life without the pressure of staring at an empty page.',
  'Raayan':
    'From ranting about Deadpool & Wolverine stealing showtimes to going to the cinema with your whole family for the first time in ages, Raayan became a 3-log summer 2024 fixation driven by A.R. Rahman’s score, Dhanush’s direction, and the rare joy of a shared family theatre night.',
  'Soul':
    'Three 4.5★–5★ logs across 2022–2024. Pixar’s quiet meditation on "spark" versus "purpose"—that you don’t need to be achieving some grand productivity milestone just to justify being alive—speaks directly to the part of you that burned out in 2026.'
};

const NAADIA_REWATCH_PSYCHOANALYSIS: Record<string, string> = {
  'Bones and All':
    'Three 5★ screenings and over 5,200 characters of breathtaking prose make Bones and All your unmistakable dark-romantic crown jewel. You tagged it simultaneously "super cute film", "vulnerable men! my fav!", "sobbed", "cutest", and "spooky"—because to you, the cannibalism isn’t shock value, it’s a metaphor for hunger and intimacy: "to love is to consume one in its entirety. it’s messy and obscene, but it is devotion."',
  'Little Women':
    'Three 5★ diary logs in just two months (Oct, Nov, and Dec 2024) plus revisiting the 1994 adaptation a year later ("i like greta’s adaptation more. sorry not sorry"). Greta Gerwig’s Little Women sits in your Top 4 Patron Saints because it is pure autumn hearthfire—sisterhood, fierce creative ambition, and the quiet ache of growing up.',
  'Before Sunrise':
    'The emotional trajectory between your two screenings is cinema magic in itself. On Dec 13, 2024 you could barely form sentences ("AHHHHHH NOBODY TALKKKK TO ME RIGHT NOWOWWWOWWWWWWWW"); eleven months later on Nov 18, 2025, you returned with a 5,900-character thesis on how rare human connection transcends time itself—and crowned its most famous line as your Letterboxd bio.',
  'Eternal Sunshine of the Spotless Mind':
    'Your two logs (Nov 2024 and Apr 2025) read like two chapters of a private diary. First, it felt painfully invasive as a mirror for how you cope with loss; five months later, you returned asking the question at the core of your heart: "does becoming void of memories also remove your love for an individual? people come and go and they leave imprints on your heart that the lack of memories cannot erase."',
  'Guru':
    'Your January 2025 rewatch captures your purest cinephile joy: declaring Mani Ratnam + A.R. Rahman your favorite duo ever and celebrating how "Aye Hairathe" and the soundtrack drench every frame in love, struggle, and yearning.',
  'La La Land':
    'Logged twice in a single week (Dec 19 and Christmas Day, Dec 25, 2024 — both 5★!). Proof that when winter nostalgia peaks, you reach straight for Mia & Sebastian’s technicolor heartbreak.',
  'Good Will Hunting':
    'Two 5★ logs capped by quoting Sean Maguire’s Sistine Chapel monologue in full. You are endlessly drawn to stories where someone finally sees past another person’s defensive armor to the terrified, tender soul underneath.',
  'Pride & Prejudice':
    'A warm "w mommy" comfort staple ("thank you Mr. Darcy for creating romance. will be using these lines on my crush now"). Pure yearning, wit, and incandescently happy endings.',
  'Cruella':
    'Three stylish 4★ screenings (including Christmas Eve and Christmas Day 2024!). Your unapologetic fashion-punk palate cleanser when you want camp, needle drops, and chaotic charisma.',
  'Bullet Train':
    'Your ultimate dopamine giggle fest ("was giggling my lungs out throughout this whole film… i wish assassins were this silly. i hope they are") anchored by Aaron Taylor-Johnson and Hiroyuki Sanada.',
  'Silsila':
    'Logged on New Year’s Day 2025 and rewatched again on April 8, 2025 on the exact same night as Eternal Sunshine of the Spotless Mind—pairing Yash Chopra’s poetry of forbidden memory with Michel Gondry’s.',
  'Highway':
    'Sitting proudly at #1 in your Patron Saints. Your Dec 2024 rewatch reframed a film you first watched too young into something deeply sacred—about finding voice, solace, and healing in the places you least expect.'
};

export const RATH_ARCHIVE_BUNDLE: ArchiveProfileBundle = {
  id: 'rath',
  displayName: 'Rath',
  handleBadge: '@rathhh 🐅',
  yearRangeLabel: '2021–2026',
  patronSubtitle: 'Poetic devotion, musical yearning & bittersweet romance',
  riverHeadline: 'Cinematic Currents & The 2024–2025 Supernova',
  riverSubcopy:
    'Scrub across your 6-year screening history to trace how Tamil New Wave grit, poetic heartbreak, South Indian soul, and IMAX sci-fi flowed into your 254-film marathon era.',
  directorsSubcopy:
    "From your 8-film Christopher Nolan & Karthik Subbaraj binges to Vetrimaaran's raw grit, Damien Chazelle's 12-screening reign, and Mani Ratnam / GVM poetic romance.",
  ratingDiagnosisTitle: 'Psychological Diagnosis · The Sacred 5★ & The Guarded Heart',
  ratingDiagnosisCopy:
    'Your rating histogram reveals extreme emotional protection: you almost never log films below 2.5★ because you curate your viewing with meticulous care. Meanwhile, your 5★ pantheon is an impenetrable emotional sanctuary—strictly reserved for films that touch romantic disillusionment, father-son grief, boyhood nostalgia, or transformative musical transcendence.',
  footerTagline: 'Cinema Chronicle — Personal 35mm Celluloid Archive for Rath (@rathhh · eelam 🐅)',
  ledgerEyebrow: "II · Rath's Inner Monologue & Personal Prose Archive",
  ledgerSubcopy:
    '550 KB of raw emotional honesty across your written reviews, 19 custom diary tags, 5 personal lists (including grieving & movies that make me feel something), and 754 post-theatre comments.',
  ledgerSearchPlaceholder:
    'Search 550KB of reviews by film, quote, feeling ("saved my life", "royal albert hall", "surya", "crying")...',
  velocityHeadline: 'The 2024–2025 Supernova vs 2026 Sanctuary',
  velocitySubcopy:
    'Watch your cinematic momentum surge from 2021–2023 into a staggering 256-film two-year supernova (2024–2025), then rest gently in the 2026 healing sanctuary. Click any year or month bar to inspect its complete filmography.',
  backfillConfig: {
    hasBackfill: true,
    cutoffDate: '2022-10-26',
    shortBadge: 'IMDb Dump',
    fullLabel: 'IMDb Retrospective Backfill (≤ Oct 2022)',
    toggleOrganicLabel: "Post-IMDb Only (Nov '22+)",
    toggleTooltip: 'Excludes the 177 pre-Oct 26, 2022 IMDb retrospective import logs',
    marathonSubheading: 'Real Peak Marathon Days (Excluding the Oct 26, 2022 IMDb Backfill Dump)',
    marathonFootnote:
      'All 177 retrospective IMDb logs imported on or before 26 Oct 2022 are filtered out so only your real back-to-back Letterboxd marathon days appear here.'
  },
  profile: RATH_PROFILE,
  records: getPreloadedFilmRecords(),
  lists: PRELOADED_LISTS,
  comments: PRELOADED_COMMENTS,
  watchlist: PRELOADED_WATCHLIST,
  eraWindows: [
    {
      id: 'era-1',
      roman: 'I',
      title: 'The IMDb Migration & Formative Backfill',
      periodLabel: 'Pre-Oct 2022 (IMDb Dump)',
      filterFn: (r: FilmRecord) => r.isImdbBackfill,
      narrative:
        'Your 177-film retrospective migration from IMDb onto Letterboxd on Oct 26, 2022: capturing the foundational movies that shaped your teenage years—Vaaranam Aayiram saving your life in 2021, Soorarai Pottru, Doctor in theatres, and your very first encounter with La La Land.'
    },
    {
      id: 'era-2',
      roman: 'II',
      title: 'The Selective Year & Royal Albert Hall',
      periodLabel: 'Nov 2022 – Dec 2023',
      filterFn: (r: FilmRecord) =>
        !r.isImdbBackfill && r.watchedDate >= '2022-10-27' && r.watchedDate <= '2023-12-31',
      narrative:
        'Your first true year of real-time Letterboxd logging: IMAX event cinema (Oppenheimer, Across the Spider-Verse), Tamil theatre highs (Vikram, Jailer, Leo, Chithha), and watching La La Land with a live orchestra at the Royal Albert Hall.'
    },
    {
      id: 'era-3',
      roman: 'III',
      title: 'The 254-Film Cinephile Supernova',
      periodLabel: '2024 – 2025',
      filterFn: (r: FilmRecord) =>
        !r.isImdbBackfill && r.watchedDate >= '2024-01-01' && r.watchedDate <= '2025-12-31',
      narrative:
        'An explosive two-year golden age: devouring 254 films, double-billing Sapta Sagaradaache Ello at 3 AM, binging Harry Potter and Linklater’s Before trilogy, and using Letterboxd reviews as your personal life journal ("less intimidating than a blank journal page").'
    },
    {
      id: 'era-4',
      roman: 'IV',
      title: 'Grief, Vaanu & The Quiet Sanctuary',
      periodLabel: '2026',
      filterFn: (r: FilmRecord) => !r.isImdbBackfill && r.watchedDate >= '2026-01-01',
      narrative:
        'After losing Vaanu in January 2026 and entering a deep depressive spiral, the appetite for constant movie-watching fell away. Left behind is your heartbreaking poem for Vaanu under Aftersun, the "grieving (i need to heal)" list, and a quiet space waiting gently for whenever you feel ready.'
    }
  ],
  directorPsychoanalysis: RATH_DIRECTOR_PSYCHOANALYSIS,
  rewatchPsychoanalysis: RATH_REWATCH_PSYCHOANALYSIS,
  companionGroups: [
    {
      tags: ['niko', 'with niki 🎥'],
      label: 'With Niko / Niki',
      emoji: '🎬',
      desc: '83 shared screenings & watch parties — your undisputed #1 cinema partner'
    },
    {
      tags: ['delsya'],
      label: 'With Delsya',
      emoji: '✨',
      desc: '9 screenings together'
    },
    {
      tags: ['nadu !'],
      label: 'With Nadu',
      emoji: '🍿',
      desc: '7 movie nights (incl. La La Land initiation!)'
    },
    {
      tags: ['karry potturr'],
      label: 'Karry Potturr Marathon',
      emoji: '⚡',
      desc: 'Wizarding World binge run'
    }
  ],
  yearPsychoanalysis: {
    '2021': {
      title: 'The Pre-Boxd Awakening (IMDb Retrospective Import)',
      narrative:
        'Screenings logged during peak lockdown and childhood memory. Reflects foundational Hollywood high-concept thrillers, childhood staples, and comfort cinema before systematic Letterboxd logging began.'
    },
    '2022': {
      title: 'The Gateway & The Genesis of the Letterboxd Era',
      narrative:
        'On 26 Oct 2022, 177 retrospective IMDb logs were imported into Letterboxd. Immediately following this was your first transformative screening of La La Land—the catalyst that permanently rewrote your emotional relationship with movies.'
    },
    '2023': {
      title: 'The Incubation Period & Palate Maturation',
      narrative:
        'A steady, deliberate cadence of 21 films exploring modern Indian cinema, festival darlings, and repeat comfort screenings as your critical and emotional palate matured.'
    },
    '2024': {
      title: 'The Cinephile Explosion & Escapist Torrent (144 films · 300+ hrs)',
      narrative:
        'A breathtaking cinematic supernova. Movies became your primary sanctuary and emotional processing center. You dove headfirst into auteur marathons, Tamil New Wave grit, and shared cinema nights with friends (over 50 screenings with Niko).'
    },
    '2025': {
      title: 'The High-Stakes Supernova (112 films · 240+ hrs)',
      narrative:
        'Total emotional mastery of the archive. You logged the Before Trilogy in 3 days, binged the 8-film Harry Potter run, celebrated La La Land in 35mm and at the Royal Albert Hall with a live orchestra, and wrote your longest, most vulnerable reviews.'
    },
    '2026': {
      title: 'The Grief, Burnout & Rest Sanctuary (16 films)',
      narrative:
        'In January 2026, you suffered the profound loss of your cat Vaanu, entering a deep depressive spiral and severe cinema burnout. Cinema Chronicle honors this period not as a failure of productivity, but as a tender, necessary season of healing, grieving, and rest.'
    }
  },
  vulnerabilityMilestones: [
    {
      title: 'Vaaranam Aayiram',
      date: '2021-09-08',
      year: 2008,
      rating: 5,
      quote: '"this movie genuinely saved my life"',
      tagline: 'Boyhood, grief & the father-son anchor',
      psychoanalysis:
        'The baseline of your emotional architecture: cinema as a lifeline. You returned to Surya and Krishnan to rebuild your sense of resilience from the ashes.',
      filmTitle: 'Vaaranam Aayiram'
    },
    {
      title: 'Monkey Man',
      date: '2024-04-06',
      year: 2024,
      rating: 4.5,
      quote: '"watched this when my mental health was in the gutter... physical gym as salvation"',
      tagline: 'Channeling visceral pain into discipline',
      psychoanalysis:
        'A raw confessional where film review dissolved into personal journal: documenting physical training and action cinema to claw out of a deep depressive trough.',
      filmTitle: 'Monkey Man'
    },
    {
      title: 'Sapta Sagaradaache Ello',
      date: '2024-11-20',
      year: 2023,
      rating: 5,
      quote: '"ocean-deep longing and self-sabotage... hurts in places i forgot existed"',
      tagline: 'The anatomy of romantic heartbreak & guilt',
      psychoanalysis:
        'Diagnoses your deepest romantic vulnerability—the agony of permanent separation, unspoken remorse, and love thwarted by circumstance.',
      filmTitle: 'Sapta Sagaradaache Ello – Side A'
    },
    {
      title: 'La La Land (Theatrical)',
      date: '2025-07-11',
      year: 2016,
      rating: 5,
      quote: '"finally seeing it where it belongs in a cinema... cried like a baby"',
      tagline: 'The sacred pilgrimage to your patron saint',
      psychoanalysis:
        'After 10 digital watches, sitting in theatrical darkness allowed you to surrender to catharsis without shame, defenses, or restraint.',
      filmTitle: 'La La Land'
    },
    {
      title: "La La Land (New Year's)",
      date: '2026-01-01',
      year: 2016,
      rating: 5,
      quote: '"entering 2026 reflecting on growth, loneliness, and cautious hope"',
      tagline: 'The annual life audit & existential checkpoint',
      psychoanalysis:
        'Using Sebastian and Mia as your personal emotional mirror every January 1st to assess how much you have grown, what you have lost, and what dreams remain.',
      filmTitle: 'La La Land'
    },
    {
      title: 'Aftersun (Elegy for Vaanu)',
      date: '2026-01-26',
      year: 2022,
      rating: 4,
      quote: '"dear vaanu, how lucky was i, to feel the pressure of your paws..."',
      tagline: 'Transmuting unbearable loss into eternal poetry',
      psychoanalysis:
        'The peak of vulnerability in your archive: casting aside film criticism entirely to transform Letterboxd into an eternal memorial for your cat Vaanu.',
      filmTitle: 'Aftersun'
    }
  ],
  sanctuaryHero: {
    anchorTitle: 'La La Land',
    pillLabel: '👑 La La Land (11x)',
    eyebrow: 'I · Crown Comfort Anchor — 11 Diary Logs · 23.5 Hours · 25,000+ Characters of Prose',
    headlinePrefix: 'The 11-Chapter ',
    headlineAccent: 'La La Land',
    headlineSuffix: ' Odyssey (2022–2026)',
    subcopy:
      '"update : hell nah la la land overtook it 😭😭😭" — From your first watch in Oct 2022 to the Royal Albert Hall live orchestra, buying a guitar to learn Justin Hurwitz\'s score, finally seeing it in a cinema in July 2025, and your New Year\'s Day 2026 reflection.',
    badgeLeft: '70GB SSD Print ·',
    badgeRight: 'Top #1 Saint'
  },
  sanctuarySpotlight: { kind: 'vaanu_memorial' }
};

export const NAADIA_ARCHIVE_BUNDLE: ArchiveProfileBundle = {
  id: 'naadia',
  displayName: 'Naadia',
  handleBadge: '@naadia_777 ✨',
  yearRangeLabel: '2022–2026',
  patronSubtitle: 'All-consuming devotion, Mani Ratnam poetry & tender self-reflection',
  riverHeadline: "Cinematic Currents & The Winter '24 Awakening",
  riverSubcopy:
    'Scrub across your screening history to trace how Mani Ratnam poetry, gothic & literary romance, Hindi longing, Studio Ghibli wonder, and late-night family horror marathons flowed into your Winter ’24 streak.',
  directorsSubcopy:
    'From Mani Ratnam’s 14-screening reign and Greta Gerwig’s autumn warmth to Luca Guadagnino’s dark devotion, Yash Chopra’s Hindi longing, Richard Linklater, and Hayao Miyazaki.',
  ratingDiagnosisTitle: 'Psychological Diagnosis · The Discerning Romantic & Honest Critic',
  ratingDiagnosisCopy:
    'Your star curve uses the entire emotional spectrum—you never shy away from handing out razor-sharp 0.5★–1.5★ roasts when a movie misses, which makes your 5★ pantheon even more luminous: reserved strictly for all-consuming devotion, Mani Ratnam + A.R. Rahman poetry, gothic yearning, and stories that make you feel genuinely seen.',
  footerTagline: 'Cinema Chronicle — Personal 35mm Celluloid Archive for Naadia (@naadia_777 · daydreaming)',
  ledgerEyebrow: "II · Naadia's Reflective Journal & Film Prose Archive",
  ledgerSubcopy:
    '170 deeply felt reviews where films act as mirrors for memory, love, and vulnerability — paired with your Mani Ratnam Ranked list, 226 comments, and a 2,487-film daydreamer watchlist.',
  ledgerSearchPlaceholder:
    'Search reviews by film, feeling, quote ("bones and all", "mani ratnam", "mr. darcy", "mommy", "yearning")...',
  velocityHeadline: "The Winter '24 Marathon & Reflective Arc",
  velocitySubcopy:
    'Trace your archive from your 207-film November 2024 catalog awakening into an unforgettable Winter ’24–Early ’25 binge of 90+ organic screenings and 6,000-character journal essays, before settling into unhurried, selective picks.',
  backfillConfig: {
    hasBackfill: true,
    cutoffDate: '2024-11-24',
    shortBadge: "Nov '24 Backfill",
    fullLabel: 'Retrospective Catalog Backfill (Nov 23–24, 2024)',
    toggleOrganicLabel: "Organic Only (Post-Nov '24)",
    toggleTooltip: 'Excludes the 207 retrospective films logged in one sitting on Nov 24, 2024',
    marathonSubheading: 'Real Peak Marathon Days (Excluding the Nov 24, 2024 Retrospective Backfill)',
    marathonFootnote:
      'All 207 retrospective catalog logs entered on 24 Nov 2024 are filtered out so only your real single-day double, triple, and Winter ’24 marathon days appear here.'
  },
  profile: NAADIA_PROFILE,
  records: getNaadiaFilmRecords(),
  lists: NAADIA_LISTS,
  comments: NAADIA_COMMENTS,
  watchlist: NAADIA_WATCHLIST,
  eraWindows: [
    {
      id: 'naadia-era-1',
      roman: 'I',
      title: 'The Great Catalog & Formative Canon',
      periodLabel: 'Pre-Nov 2024 (Archive Backfill)',
      filterFn: (r: FilmRecord) => r.isImdbBackfill || r.watchedDate < '2024-11-24',
      narrative:
        'Your 207-film retrospective migration on Nov 23–24, 2024 alongside sparse early 2022–2024 logs—walking out of Gargi, Barbie ("a ken out of ken" with Ayse), Bramayugam & Manjummel Boys with Nihal, and double-rewatching Little Women. Capturing the bedrock canon that built your taste: Mani Ratnam + A.R. Rahman classics (Mouna Raagam, Nayakan, Bombay, Iruvar), Ghibli wonder, and tender classics like Dead Poets Society and Good Will Hunting.'
    },
    {
      id: 'naadia-era-2',
      roman: 'II',
      title: "The Winter '24 Marathon & Journal Awakening",
      periodLabel: 'Nov 2024 – Feb 2025',
      filterFn: (r: FilmRecord) =>
        !r.isImdbBackfill && r.watchedDate >= '2024-11-24' && r.watchedDate <= '2025-02-28',
      narrative:
        'An extraordinary ~95-film winter supernova (tagged winter 24\', w mommy, with dad, with nihal, spooky, vulnerable men! my fav!) where reviews became intimate mirrors—falling back in love with drawing in Look Back, solace and healing in Highway, all-consuming devotion in Bones and All, feeling painfully seen in A Real Pain, Secretary, and Lamhe, plus ranking all 13 Mani Ratnam films alongside hilarious family horror marathons.'
    },
    {
      id: 'naadia-era-3',
      roman: 'III',
      title: 'Memory, Longing & Selective Year-End Gems',
      periodLabel: 'Mar 2025 – Dec 2025',
      filterFn: (r: FilmRecord) =>
        !r.isImdbBackfill && r.watchedDate >= '2025-03-01' && r.watchedDate <= '2025-12-31',
      narrative:
        'A slower, deeply contemplative cadence where every log cuts straight to the bone: wondering whether love outlives memory in Eternal Sunshine of the Spotless Mind & Silsila, writing your 5,900-character thesis on timeless human connection for Before Sunrise, birthday watch of Bugonia (Nov 5), and a crisp December run capped by Marty Supreme and crowning Phantom Thread 5★ ("alma putting me onnnn with the mushroom method!").'
    },
    {
      id: 'naadia-era-4',
      roman: 'IV',
      title: 'The 2026 Slow Burn',
      periodLabel: '2026',
      filterFn: (r: FilmRecord) => !r.isImdbBackfill && r.watchedDate >= '2026-01-01',
      narrative:
        'An unhurried, selective 2026 chapter: hilarious family Tamil/Hindi roast sessions with mom and dad (Tere Ishk Mein, Youth—"the glorification of pombala porrikis 🤩"), movie nights with Nihal, and savoring The Talented Mr. Ripley (4.5★) at your own pace.'
    }
  ],
  directorPsychoanalysis: NAADIA_DIRECTOR_PSYCHOANALYSIS,
  rewatchPsychoanalysis: NAADIA_REWATCH_PSYCHOANALYSIS,
  companionGroups: [
    {
      tags: ["winter 24'"],
      label: "Winter '24 Marathon",
      emoji: '❄️',
      desc: '62 screenings during your iconic winter cinema obsession'
    },
    {
      tags: ['with nihal'],
      label: 'With Nihal',
      emoji: '🎬',
      desc: '27 shared screenings — horror nights, birthday watches & prestige favorites'
    },
    {
      tags: ['w mommy'],
      label: 'With Mommy',
      emoji: '💗',
      desc: '25 cozy watches — Hindi yearning, Pride & Prejudice & laughing through Insidious'
    },
    {
      tags: ['with dad'],
      label: 'With Dad',
      emoji: '🍿',
      desc: '12 family watches — Atrangi Re comfort nights & Tamil/Hindi debates'
    }
  ],
  yearPsychoanalysis: {
    '2022': {
      title: 'Early Sparks & First Theatre Logs',
      narrative:
        'Your very first year on Letterboxd (joined April 2022)—logging 55 formative films in your watched catalog and kicking off your diary with Gargi alongside mommy and Nihal.'
    },
    '2023': {
      title: 'Summer Theatre Outings w/ Ayse',
      narrative:
        'A light, breezy diary year highlighted by summer cinema dates with Ayse—declaring Barbie "a ken out of ken" (4.5★) and roasting Indiana Jones for not being enough like Lego Indiana Jones.'
    },
    '2024': {
      title: "The Nov '24 Awakening & Winter '24 Explosion",
      narrative:
        'After cataloging 207 formative favorites on Nov 23–24, you launched straight into your legendary Winter ’24 marathon: devouring Lamhe, Highway, Anora, Before Sunrise/Sunset/Midnight, Bones and All, Look Back, Black Swan, and Bram Stoker’s Dracula—turning Letterboxd into your poetic emotional mirror.'
    },
    '2025': {
      title: 'Deep Essays, Family Horror & Year-End Gems',
      narrative:
        'Opening with a blistering 33-film January (A Real Pain, Good Will Hunting, Bones and All, Shōgun, Insidious trilogy w/ mommy), then shifting into unforgettable reflective milestones—your April double reflection on Eternal Sunshine & Silsila, your Nov 18 Before Sunrise thesis, and crowning Phantom Thread 5★ on Dec 30.'
    },
    '2026': {
      title: 'The 2026 Slow Burn & Unfiltered Roasts',
      narrative:
        'A selective, unhurried year so far—zero filler, sharp one-liner roasts from family movie nights (Tere Ishk Mein, Youth, People We Meet on Vacation), and a crisp 4.5★ revisit to The Talented Mr. Ripley.'
    }
  },
  vulnerabilityMilestones: [
    {
      title: 'Look Back',
      date: '2024-11-28',
      year: 2024,
      rating: 4.5,
      quote: '"growing up i loved drawing… all i knew was that i liked what i was doing. until i didn’t."',
      tagline: 'Creative joy, envy & reclaiming messy lines',
      psychoanalysis:
        'A tender flashback to childhood notebooks and comparison—using Tatsuki Fujimoto’s anime to grieve the exact moment self-consciousness crept into something you once loved purely.',
      filmTitle: 'Look Back'
    },
    {
      title: 'Highway',
      date: '2024-12-09',
      year: 2014,
      rating: 5,
      quote: '"a beautiful film about finding solace and healing in places you would least expect"',
      tagline: 'Patron Saint #1 · Finding voice & shelter',
      psychoanalysis:
        'Rewatching a film you first saw too young unlocked one of your deepest essays—reframing Veera’s journey as an intimate portrait of survival, silence, and unexpected sanctuary.',
      filmTitle: 'Highway'
    },
    {
      title: 'A Real Pain',
      date: '2025-01-04',
      year: 2024,
      rating: 5,
      quote: '"i’ve spent the last year trying to understand what to do with all this love in my heart"',
      tagline: 'Sensitivity in a world that calls affection "too much"',
      psychoanalysis:
        'Written when you needed it most—confessing the dull ache of carrying overflowing tenderness and being made to feel performative just for feeling deeply.',
      filmTitle: 'A Real Pain'
    },
    {
      title: 'Bones and All',
      date: '2025-01-23',
      year: 2022,
      rating: 5,
      quote: '"to love is to consume one in its entirety. it’s messy and obscene, but it is devotion."',
      tagline: 'All-consuming romantic hunger & vulnerability',
      psychoanalysis:
        'Your signature romantic thesis across three 5★ screenings: framing devotion not as polite perfection, but as a hungry, terrifying desire to be completely full of someone.',
      filmTitle: 'Bones and All'
    },
    {
      title: 'Eternal Sunshine of the Spotless Mind',
      date: '2025-04-08',
      year: 2004,
      rating: 4.5,
      quote: '"people come and go and they leave imprints on your heart that the lack of memories cannot erase"',
      tagline: 'Does love survive forgetting?',
      psychoanalysis:
        'A luminous April reflection asking whether affection depends on perfect recall—turning Michel Gondry’s memory machine into a gentle reckoning with faded closeness.',
      filmTitle: 'Eternal Sunshine of the Spotless Mind'
    },
    {
      title: 'Before Sunrise',
      date: '2025-11-18',
      year: 1995,
      rating: 5,
      quote: '"human connection with immense depth has the ability to transcend one’s definition of time itself"',
      tagline: 'The 5,920-character thesis on being truly seen',
      psychoanalysis:
        'Crowning your Letterboxd bio quote with your most philosophical essay—tracing the rarity of being emotionally awakened and how one unforgettable night reshapes every standard that follows.',
      filmTitle: 'Before Sunrise'
    }
  ],
  sanctuaryHero: {
    anchorTitle: 'Bones and All',
    pillLabel: '🦴 Bones and All (3x)',
    eyebrow: 'I · Crown Comfort Anchor — 3 Diary Logs · 5.0★ Unanimous · 5,200+ Characters of Prose',
    headlinePrefix: 'The 3-Chapter ',
    headlineAccent: 'Bones and All',
    headlineSuffix: ' Devotion (2024–2025)',
    subcopy:
      '"to love is to consume one in its entirety. it’s messy and obscene, but it is devotion." — Tagged simultaneously "super cute film", "vulnerable men! my fav!", "sobbed", and "spooky", Luca Guadagnino’s tender gothic romance is the truest mirror of your romantic intensity.',
    badgeLeft: 'Luca Guadagnino ·',
    badgeRight: '3× 5.0★ Anchor'
  },
  sanctuarySpotlight: {
    kind: 'journal_anthology',
    pillLabel: '🎞️ Mani Ratnam & Journal',
    eyebrow: 'IV · Signature Devotion · Mani Ratnam Ranked & Reflective Journal Anthology',
    headline: '"isn’t everything we do in life a way to be loved a little more?"',
    subcopy:
      'While your diary holds sharp humor and cozy family nights, its soul lives in two places: your unwavering reverence for Mani Ratnam + A.R. Rahman, and the luminous essays where cinema becomes a lens for memory, healing, and wanting to be understood.',
    curatedListId: 'mani-ratnam-ranked',
    highlights: [
      {
        filmTitle: 'Eternal Sunshine of the Spotless Mind',
        year: 2004,
        dateLabel: '08 Apr 2025 · Rewatch',
        ratingLabel: '4.5★',
        themeLabel: 'On Memory & Imprints',
        excerpt:
          'i’ve been wondering recently if the love we have for others is solely dependent on if we have memories of them. does becoming void of memories also remove your love for an individual? people come and go and they leave imprints on your heart that the lack of memories cannot erase.'
      },
      {
        filmTitle: 'Before Sunrise',
        year: 1995,
        dateLabel: '18 Nov 2025 · 5,920 chars',
        ratingLabel: '5.0★',
        themeLabel: 'On Being Truly Seen',
        excerpt:
          'the before trilogy is constructed upon the concept that human connection with immense depth has the ability to transcend one’s definition of time itself. across the three films, jesse and celine’s bond tenderly portrays the intensity in which people crave to be seen as a whole, understood, and emotionally awakened.'
      },
      {
        filmTitle: 'Highway',
        year: 2014,
        dateLabel: '09 Dec 2024 · Patron Saint #1',
        ratingLabel: '5.0★',
        themeLabel: 'On Solace & Healing',
        excerpt:
          'this film is very personal to me and has found a special space in my heart. this is my first rewatch and i remember the first time i watched it i was a lot younger… this is a beautiful film about finding solace and healing in places you would least expect.'
      },
      {
        filmTitle: 'A Real Pain',
        year: 2024,
        dateLabel: '04 Jan 2025 · dont talk to me rn',
        ratingLabel: '5.0★',
        themeLabel: 'On Holding Too Much Love',
        excerpt:
          'i hate how beautiful this movie is. i hate how it makes me feel so seen and represented. i’m so grateful to have seen this movie when i needed it most. i’ve spent the last year trying to understand what to do with all this love in my heart.'
      },
      {
        filmTitle: 'Look Back',
        year: 2024,
        dateLabel: '28 Nov 2024 · Winter ’24',
        ratingLabel: '4.5★',
        themeLabel: 'On Art & Growing Up',
        excerpt:
          '“Then why did you draw?” — growing up i loved drawing. it was what i enjoyed doing most in my free time. i never really cared much about my messy lines or my out-of-proportion drawings. all i knew was that i liked what i was doing. until i didn’t.'
      }
    ]
  }
};

export const PROFILE_BUNDLES: Record<ProfileId, ArchiveProfileBundle> = {
  rath: RATH_ARCHIVE_BUNDLE,
  naadia: NAADIA_ARCHIVE_BUNDLE
};

export function getProfileBundle(id: ProfileId): ArchiveProfileBundle {
  return PROFILE_BUNDLES[id] || RATH_ARCHIVE_BUNDLE;
}
