/**
 * ============================================================================
 *  Us <3 — Editable Love-Letter Content & Personal Memories
 * ============================================================================
 *  Rath! Everything written in YOUR voice lives right here in one clean file.
 *  Edit any draft text below whenever you want — zero layout code to touch!
 * ============================================================================
 */

export interface FirstCommentBubble {
  sender: 'rath' | 'naadia';
  date: string;
  label?: string;
  text: string;
}

export interface OffLetterboxdMemory {
  id: string;
  title: string;
  subtitle: string;
  when: string;
  how: string;
  badge: string;
  note: string;
  favoriteMoment: string;
}

export interface CuratedMarginLetter {
  id: string;
  date: string;
  contextLabel: string;
  vibe: 'sweet' | 'chaos';
  exchanges: Array<{
    sender: 'rath' | 'naadia';
    text: string;
  }>;
}

export const US_CONTENT = {
  // Hero Header
  heroTitle: 'Us <3',
  heroSubtitle:
    'a gift for my pondaati, i love you naadia! a kutty deep dive into how we met n grew together thru boxd',

  // Editable "How We Grew" Reflection (DRAFT — rewrite in your own words anytime!)
  howWeGrewNote:
    'DRAFT FOR INSPO — feel free to rewrite this in your own words! It’s wild to look back and realise we literally found each other in the comment section of a La La Land review when we were both wishing we had our own person. Four days later you put me onto Before Sunrise, then came the chaotic Harry Potter comment wars, the 3 AM Conjuring watch where you hid behind a teddy, and finally watching La La Land together nine months after the review that started everything.',

  // Chapter I: The First Comment (Real verbatim thread — Feb 5 to Feb 12, 2025)
  firstCommentIntro:
    'Everything started right here — my 6th La La Land log on 5 Feb 2025, where I half-joked about my future chellakutty needing to love this movie and asked where my soulmate was. Three days later, you showed up in the comments.',
  firstReviewExcerpt: {
    date: '2025-02-05',
    film: 'La La Land (2016) — Screening #6',
    uri: 'https://letterboxd.com/rathhh/film/la-la-land/6/#comments',
    excerpt:
      'bro lowkey if my future chellakutty doesn’t like this film thats gonna be BARE controversial cos wdym you don’t wanna do a day trip and see all the locations from the movie ?!?!?!? ... one thing thats been in my mind a lot lately is the fact that i dont really have my own best friend ... where’s my soulmate'
  },
  firstCommentThread: [
    {
      sender: 'naadia',
      date: '2025-02-08',
      label: 'The very first comment',
      text: 'omg this is probably the cutest review i’ve EVER READDD!! la la land is genuinely one of those movies where you can escape and forget all of your worries. and you’re SO RIGHT, can’t imagine having a chellakutty that doesn’t know this film, like this film honestly just changes your life after you watch it and it becomes a part of you. to love this film is to love a part of oneself honestly. also, love the life update, but once u mentioned u were from england i had to read everything with a british accent LOLLL. anyways, i totally get you, have true connections is such an intimate and rare thing... i’m currently in the same boat as you as i navigate through college and trying to find my own space and my own people. and AGHH IM SO PROUD OF YOUUU!! ur suchhh a cooking guru thats sooo cute to see how you’ve had such a productive day!! prioritize yourself i promise uni work can happen later 💗'
    },
    {
      sender: 'rath',
      date: '2025-02-08',
      label: 'Shooting the shot immediately',
      text: 'NOOOO way u read the entire review 😭😭 icl i super stole the recipe off tiktok but add my insta ill acc send u it😛'
    },
    {
      sender: 'rath',
      date: '2025-02-09',
      text: 'nads this genuinely might be the sweetest comment i’ve ever gotten my reviews thank u 😭😭😭😭😭🫶🏽🫶🏽\nbut FUCK U LMAO why does everyone get onto me for being british am i not paavam da 😭 im so glad ive found someone who loves this movie as much as me tho , ur right it has lowkey changed my life ! i hope you manage to find your own people soon ur so nice im sure it won’t take long dude'
    },
    {
      sender: 'naadia',
      date: '2025-02-09',
      text: 'IM SO GLAD U LIKED MY COMMENT AND LMAOAOA DWW i was an ex britisher, lived there for 3 years so i know ur pain… DUDEEEE NO WAYYYY I MOSS THE UK SOOOO BADD. it’s so peaceful although gloomy like all the time, but the TRANSPORTATION!! and it’s just soo prettyy. i live in the US NOWWWW 🙈🙈'
    },
    {
      sender: 'rath',
      date: '2025-02-09',
      text: 'WHAT THE FUCK MUST BE NICE 💔💔💔 i wanna move to us or canada so bad u don’t even know dude 😭 if nobody got me i know TFL got me but i go uni in cov we don’t even have the red buses here 😭😭'
    },
    {
      sender: 'naadia',
      date: '2025-02-09',
      text: 'NOOOO REDD BUSESS!?! WHAAAAT 😣😣 DUDE THE US RN IS SOOO BAD TRUMP NEEDS TO GET HIS NECK SNAPPED!! EVERYTHINT IS SO EXPENSIVEEE'
    }
  ] as FirstCommentBubble[],
  firstCommentPayoff: {
    date: '2025-02-12 → 2025-02-15',
    title: 'Four Days Later: The Before Trilogy',
    caption:
      'On 12 Feb 2025, I logged Before Sunrise with my very first "nadu !" tag, watched Before Sunset on Valentine’s Day, and finished Before Midnight the next night — and you showed up in the comments screaming "OMGGG RATHHH YOU WATCHEDD ITTTTT".'
  },

  // Chapter II: Off-Letterboxd Memory — Game of Thrones Seasons 1–4 (DRAFT — fill in your real details!)
  offLetterboxdMemories: [
    {
      id: 'got-s1-s4',
      title: 'Game of Thrones (Seasons 1 – 4)',
      subtitle: 'Off-Letterboxd Memory · 40 Episodes Together',
      when: 'DRAFT — e.g. 2025–2026',
      how: 'DRAFT — e.g. Late-night calls / watch parties',
      badge: 'Off-Letterboxd Memory 🐉',
      note: 'DRAFT FOR INSPO — Letterboxd doesn’t let us log TV seasons, so this card lives right here beside La La Land and The Conjuring. Watching the first four seasons of Game of Thrones together (peak television!) became our favourite ritual — reacting to every plot twist, yelling over Tyrion and Oberyn, and refusing to let each other press next episode alone.',
      favoriteMoment: 'DRAFT — Add your favourite shared moment or reaction from S1–S4 here!'
    }
  ] as OffLetterboxdMemory[],

  // Chapter V: Curated Highlights for "Letters in the Margins" (Real comments from both CSVs)
  curatedMarginLetters: [
    {
      id: 'letter-before-feb',
      date: '2025-02-14 → 02-15',
      contextLabel: 'Before Trilogy Week · On Writing & Grief',
      vibe: 'sweet',
      exchanges: [
        {
          sender: 'naadia',
          text: 'OMGGG RATHHH YOU WATCHEDD ITTTTT'
        },
        {
          sender: 'naadia',
          text: 'oh stopp itttt 😣 rath im so fr i absolutely adore ur reviews to bits i would hate for u to make ur reviews like mine. your format of your reviews, your authenticity and genuineness in your reviews are effortless and so refreshing, i wouldn’t want you to change it. ... i’m grateful for the immense depth i feel for people, and i will always have a part of them with me!!'
        }
      ]
    },
    {
      id: 'letter-rath-riddle',
      date: '2025-02-19 → 02-20',
      contextLabel: 'Harry Potter Marathon Chaos',
      vibe: 'chaos',
      exchanges: [
        {
          sender: 'naadia',
          text: 'tom riddle? more like RATH riddle 🤭'
        },
        {
          sender: 'naadia',
          text: 'rath back at it w the bum ahh long ahh reviews…'
        },
        {
          sender: 'rath',
          text: 'AAAMAAA TAMIL RIDDLE VARAARUUUUUU'
        }
      ]
    },
    {
      id: 'letter-april-proud',
      date: '2025-04-09',
      contextLabel: 'Checking In When Life Was Heavy',
      vibe: 'sweet',
      exchanges: [
        {
          sender: 'naadia',
          text: 'i also do want you to know that im so proud of you da. i know how much you’ve struggled in the past and it takes great strength to change your ways... anyways, beautiful review as always, and i’m always always proud of u rathu ma ☺️ you’re doing amazing! keep doing you 💗'
        },
        {
          sender: 'rath',
          text: 'dai nadu 😭😭😭😭😭😭 ur so sweet da love u — this means so much coming from u of all ppl yk i acc had to pause for a min to read it im so glad to have someone like u in my life 💔 i hope u know you’ve helped me to get thru a lot of those struggles asw thank u for being there for me !!!'
        }
      ]
    },
    {
      id: 'letter-96-essay',
      date: '2025-05-25',
      contextLabel: 'Under Rath’s "96" Review · Pure Poetry',
      vibe: 'sweet',
      exchanges: [
        {
          sender: 'naadia',
          text: 'HI RATHU MAAAA, def my fav review you have ever written and i can hear myself in your review in the subtle poetry scattered here and there and the little ‘yk?’ at the end of sentences. ... reality is too real, too empty, too cold, too heartless, that the comfort of what we don’t have in this moment leaves us drunk and hazy. ... you have suchhh a big heart and feel so deeply it’s something to always be immensely proud of 🤍'
        },
        {
          sender: 'rath',
          text: 'NADU MA!!! had to reread ur comment a few times da u have a way w words man ur my inspiration 😖 ... i love you endlessly da, thank u for reading sumn so long and personal and still seeing me in it so clearly. i rly needed that reminder ab being proud of how deeply i feel things, espec from someone who feels so beautifully herself 🤭'
        }
      ]
    },
    {
      id: 'letter-kannu-ma',
      date: '2025-10-07 → 2026-01-04',
      contextLabel: 'Chellamma & New Year’s Wishes',
      vibe: 'sweet',
      exchanges: [
        {
          sender: 'naadia',
          text: '@rath KANNU MAAAA I WILL START LOGGING STUFF TONIGHTTT 😣😣 DONT MISSS ME TOOO MUCH'
        },
        {
          sender: 'rath',
          text: 'NADU BACK ON BOXD YEUUUHHHH'
        },
        {
          sender: 'naadia',
          text: 'HAPPYY NEW YEAR MY CHELLAMAAAA!! so grateful to have you in my life as always 💗'
        }
      ]
    }
  ] as CuratedMarginLetter[],

  // Closing Love Note Footer (DRAFT — rewrite in your own words anytime!)
  closingNoteTitle: 'to my pondaati, always',
  closingNoteBody:
    'DRAFT FOR INSPO — thank you for reading my way-too-long reviews, for calling me out when I’m being dramatic, for putting me onto Highway and Before Sunrise, and for turning a random La La Land comment section into my favourite story of all time. Here’s to a hundred more shared watchlist nights, bad horror movies behind teddy bears, and growing together — one film at a time.',
  closingSignature: 'yours, rathu 🤍'
};
