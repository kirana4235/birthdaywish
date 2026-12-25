/**
 * Central configuration for the Midnight Memories digital birthday album.
 * Replace `personName`, copy, letter content, and audio path with your own details.
 */
export const websiteConfig = {
  // Replace with the birthday person's name (e.g., "Aarav", "Maya", "Elena")
  personName: 'Madam ❤️',
  albumTitle: 'Midnight Memories',
  yearLabel: 'A Celebration of You',

  intro: {
    eyebrow: 'A Digital Keepsake',
    title: 'A Little Surprise...',
    subtitle: 'A beautiful collection of moments, made just for you.',
    buttonLabel: 'Enter Experience',
    audioHint: 'Best experienced with sound on',
  },

  hero: {
    eyebrow: 'Celebrating Your Day',
    greetingPrefix: 'Happy Birthday,',
    subtitle: 'Today is all about celebrating you.',
    celebrateButton: 'Make a Wish',
    wishedMessage: 'Wish made — may it find its way to you.',
    scrollLabel: 'Scroll to begin',
  },

  emotionalIntro: {
    eyebrow: 'Prelude',
    heading: 'Some People Are Memories...',
    message: 'And some people make every memory worth keeping.',
  },

  photoWall: {
    eyebrow: 'In Motion',
    heading: 'A Journey Through Memories',
    description:
      'Hover or focus any frame to pause time for a moment, or select a photograph to view it in full.',
    // Seconds per full cycle for each horizontal track (recommended: 35–45s)
    speeds: {
      track1: 40, // Left → Right
      track2: 44, // Right → Left
      track3: 37, // Left → Right
    },
  },

  gallery: {
    eyebrow: 'Captured Stills',
    heading: 'Every Picture Has a Story',
    description: 'Select any photograph to view it up close.',
  },

  letter: {
    eyebrow: 'Sealed With Care',
    initialTitle: 'A Few Words For You...',
    openHint: 'Tap the envelope to open your letter',
    closeLabel: 'Fold Letter',
    replayLabel: 'Open Again',
    dateLabel: 'On Your Birthday',
    salutation: 'To My Favourite Person, ❤️',
    paragraphs: [
      'First of all, a very, very Happy Birthday to you! ❤️',
      'On your special day, I want to tell you a few things that I sometimes cannot express properly through messages.',
      'I want you to remember one thing: **You are never alone.** No matter how difficult your days become, no matter how heavy your heart feels, and no matter what life puts you through, I want you to know that I am always here for you.',
      "Whenever you feel sad, whenever everything feels overwhelming, or whenever you simply need someone to listen, please don't hesitate to text me. You don't need a reason, an explanation, or even the right words. Just text me. You never have to think twice before reaching out.",
      "And please, don't ever feel that you have forgotten someone or that someone has forgotten you. Even if we don't talk every day, you are still someone very close to my heart. I may not always be around you physically, but my care and prayers for you will always be there.",
      "I don't want to be just a person who stays in your life during your happiest moments. I want to be someone you can count on during your hardest ones, too. I don't want to disappear from your life today, tomorrow, or in the years ahead. I genuinely wish to stay by your side, in whatever way life allows us to.",
      "And one more thing, please never feel that you don't have anyone to share your happiness or sadness with. I know that no one can ever replace your father or the place he holds in your heart. But sometimes, I feel that God sends certain people into our lives to make difficult journeys a little easier. Maybe He chose me to be one of those people in your life, as a friend or in whatever way you feel comfortable having me.",
      "I may not be able to solve every problem you face, but I can promise you that you won't have to face every difficult moment feeling alone. Whenever you are happy, genuinely, my heart feels happy too. Your smile means a lot to me.",
      "I truly pray that you achieve everything you dream of. May you reach every goal you've been working towards, overcome every difficulty that comes your way, and become the person you've always wanted to be. You deserve happiness, peace, success, and all the beautiful things life has to offer.",
      "And whenever you need anything, whether it's a little help, a conversation, or simply someone to sit with you in silence, please remember that you have me. Never hesitate to ask. And please, don't let sadness convince you that you are not important to anyone. You matter more than you know.",
      '## About your birthday...',
      'Honestly, I had imagined celebrating this special day with you at your home. I wanted to be there, share a few happy moments, see you smile, and make this birthday a little more memorable.',
      "But sometimes, circumstances don't work out the way we imagine. Some parents may not feel comfortable with someone visiting at night, and I completely understand and respect that. That's why I thought of expressing my feelings through this letter instead.",
      "Maybe this year things didn't happen the way I imagined, but if life gives us the opportunity, I hope I can celebrate your birthday with you in the coming years. There is no disappointment in that; some moments are simply waiting for the right time.",
      "Finally, I don't know how many times I can say this, but I genuinely wish to see you happy. Please take care of yourself, keep smiling, believe in yourself, and never give up on your dreams.",
      '**Happy Birthday once again, my favourite person! ❤️**',
      'May God protect you, guide you, and fill your life with countless reasons to smile.',
      'And remember...',
      "*You don't have to be happy all the time. You don't have to pretend to be strong all the time. Even on your weakest days, you can reach out to me.*",
      "**I'll be here. Not just on your birthday, but on ordinary days, difficult days, and all the days in between.**",
    ],
    closing: 'With lots of care and prayers,',
    senderName: 'Someone who genuinely wishes to see you happy. ❤️',
  },

  surprise: {
    eyebrow: 'The Finale',
    heading: 'One Last Surprise...',
    hint: 'Click the gift box to unwrap',
    replayLabel: 'Wrap Again',
    finalWish:
      'May life always give you countless reasons to smile. Happy Birthday!',
    subWish: 'Here is to quiet joys, bright mornings, and unforgettable years ahead.',
    revealImage: {
      src: '/images/photo-14.jpg',
      alt: 'Timeless portrait glowing softly beneath dappled light',
      caption: 'Always keep that smile. Happy Birthday! ❤️',
    },
  },

  music: {
    // Drop your own MP3/WAV into public/audio/ and update this path.
    src: '/audio/birthday-song.wav',
    trackTitle: 'Midnight Music Box',
    subtitle: 'Soft Ambient Loop',
    defaultVolume: 0.42,
    unavailableLabel: 'Audio unavailable',
  },

  navigation: [
    { label: 'Home', href: '#hero' },
    { label: 'Journey', href: '#photo-wall' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Letter', href: '#letter' },
    { label: 'Surprise', href: '#surprise' },
  ],
};
