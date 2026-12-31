/**
 * ╔══════════════════════════════════════════════════════════════════════╗
 * ║          HOW WELL DO YOU KNOW OUR LOVE? ❤️ — GAME CONTENT            ║
 * ║                                                                      ║
 * ║  Edit ONLY this single file to customize your photos, captions,      ║
 * ║  relationship questions, funny reactions, music, and finale text!    ║
 * ╚══════════════════════════════════════════════════════════════════════╝
 */

import couplePhoto1 from '../assets/photos/couple-1.jpg';
import couplePhoto2 from '../assets/photos/couple-2.jpg';
import couplePhoto3 from '../assets/photos/couple-3.jpg';
import couplePhoto4 from '../assets/photos/couple-4.jpg';
import couplePhoto5 from '../assets/photos/couple-5.jpg';
import coupleStarPhoto from '../assets/photos/couple-star.jpg';

export const gameContent = {
  // ── Game Identity ────────────────────────────────────────────────────
  gameTitle: 'How Well Do You Know Our Love? ❤️',
  gameSubtitle: 'A New Year 2027 Romantic Surprise',
  year: '2027',

  // ── Optional Audio Files (leave '' to use built-in Web Audio chimes) ──
  audio: {
    backgroundMusic: '',
    clickSfx: '',
    successSfx: '',
    unlockSfx: '',
    heartSfx: '',
    giftSfx: '',
    fireworkSfx: '',
  },

  // ── Level Definitions (Used in Progress Map & Unlock Logic) ───────────
  levels: [
    { id: 1, label: 'Level 1', title: 'Welcome', short: 'Open your surprise gift' },
    { id: 2, label: 'Level 2', title: 'Photo Puzzles', short: 'Rebuild our memories' },
    { id: 3, label: 'Level 3', title: 'Who Loves More?', short: 'A sweet little debate' },
    { id: 4, label: 'Level 4', title: 'More Romantic', short: 'Who brings the magic?' },
    { id: 5, label: 'Level 5', title: 'More Supportive', short: 'Standing side by side' },
    { id: 6, label: 'Level 6', title: 'More Blocking 😂', short: 'Playful truth time' },
    { id: 7, label: 'Level 7', title: '8 Fun Questions', short: 'Rapid love lightning round' },
    { id: 8, label: 'Level 8', title: 'The Last Question', short: 'From the bottom of my heart' },
    { id: 9, label: 'Level 9', title: 'New Year Surprise', short: 'Unlocks at the very end… 👀' },
  ],

  // ── Level 1: Welcome Screen ──────────────────────────────────────────
  welcome: {
    eyebrow: 'New Year 2027 Surprise',
    heading: 'Hey My Beautiful Wife! ❤️',
    message:
      "Today, I have a little challenge for you. Let's see how well you know our love story!",
    giftHint: 'Tap the glowing gift box for a tiny hint…',
    giftSecret: 'Spoiler: No matter your score, you already won my whole heart! 💝',
    buttonText: "Let's Play, My Love 💝",
  },

  // ── Level 2: Multiple Personal Couple Photo Puzzles ───────────────────
  // To add more photos, drop them into src/assets/photos/, import above, and add here.
  puzzles: [
    {
      id: 'mem-1',
      title: 'Memory 1: Our Warmest Smile',
      image: couplePhoto1,
      defaultGrid: 3,
      objectPosition: '50% 25%',
      caption: 'Every piece of this picture reminds me how beautiful our journey is. ❤️',
    },
    {
      id: 'mem-2',
      title: 'Memory 2: Brighter Than the Night',
      image: couplePhoto2,
      defaultGrid: 3,
      objectPosition: '50% 20%',
      caption: 'Your smile is still my favorite light under every sky we ever stand beneath. ✨',
    },
    {
      id: 'mem-3',
      title: 'Memory 3: Golden Close-Up',
      image: couplePhoto3,
      defaultGrid: 3,
      objectPosition: '50% 22%',
      caption: 'Right beside you is the calmest, happiest, most magical place on earth. 💞',
    },
    {
      id: 'mem-4',
      title: 'Memory 4: Our Silly Side 😂',
      image: couplePhoto4,
      defaultGrid: 3,
      objectPosition: '50% 20%',
      caption: 'Because love is also goofy faces, endless teasing, and laughing until our cheeks hurt! 😂❤️',
    },
    {
      id: 'mem-5',
      title: 'Memory 5: Holding On Tight',
      image: couplePhoto5,
      defaultGrid: 3,
      objectPosition: '50% 22%',
      caption: 'No matter how busy life gets, one look at you brings my heart straight home. 🥹',
    },
    {
      id: 'mem-6',
      title: 'Memory 6: My Shining Star',
      image: coupleStarPhoto,
      defaultGrid: 3,
      objectPosition: '50% 30%',
      caption: 'Even among a million glowing stars, you are the brightest thing in my entire world. 🌟❤️',
    },
  ],

  // ── Levels 3–6: Dedicated Single-Question Screens ────────────────────
  singleQuestions: {
    3: {
      levelId: 3,
      eyebrow: 'Level 3 • Question 1',
      prompt: 'Who loves more? ❤️',
      subtitle: 'Choose honestly… your husband is watching closely! 👀',
      animationStyle: 'pulse',
      options: [
        {
          id: 'me',
          label: 'Me ❤️',
          reply: 'Are you sure? I think someone is secretly competing with you! 😂❤️',
          emoji: '😂❤️',
        },
        {
          id: 'you',
          label: 'You 🥰',
          reply: "That's what I wanted to hear! But I think we both win. ❤️",
          emoji: '🏆🥰',
        },
        {
          id: 'both',
          label: 'Both of us, equally 💞',
          reply: 'Perfect answer! Our love has no competition. 💞',
          emoji: '💞✨',
        },
      ],
    },
    4: {
      levelId: 4,
      eyebrow: 'Level 4 • Romance Check',
      prompt: 'Who is more romantic?',
      subtitle: 'Think carefully about late-night talks and sweet surprises!',
      animationStyle: 'float',
      options: [
        {
          id: 'me',
          label: 'Me 🌹',
          reply: 'Oh yes, you steal hearts effortlessly—I am still happily caught under your spell! 🌹😍',
          emoji: '🌹😍',
        },
        {
          id: 'you',
          label: 'You 💫',
          reply: 'Guilty as charged! And I will keep finding cute ways to make you blush all through 2027. 😉✨',
          emoji: '💫😉',
        },
        {
          id: 'both',
          label: 'Both of us 💕',
          reply: 'We are basically a two-person romance movie with unlimited cozy episodes! 🎬💞',
          emoji: '🎬💕',
        },
      ],
    },
    5: {
      levelId: 5,
      eyebrow: 'Level 5 • Heart & Soul',
      prompt: 'Who supports the other person more?',
      subtitle: 'A quiet truth about the strongest team I know.',
      animationStyle: 'glow',
      sweetNote:
        "Love is not just about saying I love you. It's about standing together through everything.",
      options: [
        {
          id: 'me',
          label: 'Me 🤍',
          reply: 'You have been my rock and my peace more times than words can ever thank you for. 🥹🤍',
          emoji: '🤍🙏',
        },
        {
          id: 'you',
          label: 'You 💪❤️',
          reply: 'I will always have your back—through every high, every storm, and every dream ahead! 💪❤️',
          emoji: '🛡️❤️',
        },
        {
          id: 'both',
          label: 'Both of us 🤝💞',
          reply: 'Always a team of two against the whole world. Unstoppable together! 🤝✨',
          emoji: '🤝✨',
        },
      ],
    },
    6: {
      levelId: 6,
      eyebrow: 'Level 6 • Official Comedy Trial 😂',
      prompt: 'Who is more blocking in our relationship? 😂',
      subtitle: 'Be brave… the cute court of love is officially in session!',
      animationStyle: 'bounce',
      options: [
        {
          id: 'me',
          label: 'Me 😂',
          reply: 'BREAKING NEWS: She actually confessed! Don’t worry, I still spam you with love anyway! 😂📱❤️',
          emoji: '🚨😂',
        },
        {
          id: 'you',
          label: 'You 🤭',
          reply: 'Hey!! That button was just a test… okay fine, maybe 2% guilty when I get dramatic! 🤭🙈',
          emoji: '🤭🙈',
        },
        {
          id: 'both',
          label: 'Both of us 😅',
          reply: 'Classic us: 5 minutes of dramatic silence, followed by 5 hours of non-stop talking & laughing! 😅💞',
          emoji: '😅💞',
        },
      ],
    },
  },

  // ── Level 7: 8 Fun Relationship Questions (One Per Screen) ───────────
  funQuestions: [
    {
      id: 'fq1',
      prompt: 'Who gets angry first? 😤',
      animationStyle: 'bounce',
      options: [
        { id: 'me', label: 'Me 😅', reply: 'And honestly, you still look dangerously cute even when annoyed! 🥰', emoji: '🥰' },
        { id: 'you', label: 'You 😜', reply: 'Okay, maybe I flare up quickly—good thing your smile resets me instantly! 😜', emoji: '😜' },
        { id: 'both', label: 'Both of us 😂', reply: 'Tiny sparks, huge love, and always back to laughing before dinner! 😂❤️', emoji: '😂' },
      ],
    },
    {
      id: 'fq2',
      prompt: 'Who says sorry first? 🥺',
      animationStyle: 'float',
      options: [
        { id: 'me', label: 'Me 🤍', reply: 'Your big heart always makes peace look so effortless. Thank you, love. 🥹', emoji: '🤍' },
        { id: 'you', label: 'You ❤️', reply: 'Because winning an argument means nothing compared to keeping your smile! ❤️', emoji: '❤️' },
        { id: 'both', label: 'Both of us 💞', reply: 'Saying sorry together is basically our superpower at this point! 💞', emoji: '💞' },
      ],
    },
    {
      id: 'fq3',
      prompt: 'Who is more possessive? 😏',
      animationStyle: 'pulse',
      options: [
        { id: 'me', label: 'Me 😌', reply: 'Good! I happily belong to you—zero complaints from me! 😌❤️', emoji: '😌' },
        { id: 'you', label: 'You 🤭', reply: 'I mean… when you have someone this amazing, can you really blame me?! 🤭', emoji: '🤭' },
        { id: 'both', label: 'Both of us 💞', reply: 'Two hearts proudly claiming each other forever! Deal sealed. 🔒💞', emoji: '🔒' },
      ],
    },
    {
      id: 'fq4',
      prompt: 'Who talks more? 🗣️😂',
      animationStyle: 'bounce',
      options: [
        { id: 'me', label: 'Me 🤭', reply: 'Please never stop—your random stories are literally my favorite podcast! 🎧❤️', emoji: '🎧' },
        { id: 'you', label: 'You 😄', reply: 'When I am excited to share my day with you, there is no pause button! 😄', emoji: '😄' },
        { id: 'both', label: 'Both of us 💞', reply: 'Hours pass like minutes when we get talking about everything and nothing! ⏳💞', emoji: '⏳' },
      ],
    },
    {
      id: 'fq5',
      prompt: 'Who misses the other person more? 💭',
      animationStyle: 'glow',
      options: [
        { id: 'me', label: 'Me 🥰', reply: 'My heart just did a happy little backflip reading that! Come here! 🥰', emoji: '🥰' },
        { id: 'you', label: 'You ❤️', reply: 'Five minutes apart and I am already checking my phone hoping for your name! 📱❤️', emoji: '📱' },
        { id: 'both', label: 'Both of us 🥹', reply: 'Distance never stands a chance against two hearts missing each other in sync! 🥹', emoji: '🥹' },
      ],
    },
    {
      id: 'fq6',
      prompt: 'Who is more stubborn? 🐐😂',
      animationStyle: 'bounce',
      options: [
        { id: 'me', label: 'Me 😜', reply: 'We prefer the phrase “passionately determined”… and I still adore you! 😜', emoji: '😜' },
        { id: 'you', label: 'You 😆', reply: 'Guilty sometimes! Good thing we are both stubborn about loving each other! 😆❤️', emoji: '😆' },
        { id: 'both', label: 'Both of us 😅', reply: 'Two unstoppable forces that always somehow meet in a warm hug! 😅🤗', emoji: '🤗' },
      ],
    },
    {
      id: 'fq7',
      prompt: 'Who makes the other person smile? 😊',
      animationStyle: 'float',
      options: [
        { id: 'me', label: 'Me ✨', reply: '100% truth! You make even my hardest days light up in seconds. ✨❤️', emoji: '✨' },
        { id: 'you', label: 'You 🥰', reply: 'Making you smile is honestly my favorite full-time job! 🥰', emoji: '🥰' },
        { id: 'both', label: 'Both of us 💞', reply: 'A permanent smile loop—certified adorable by the entire universe! 💞', emoji: '💞' },
      ],
    },
    {
      id: 'fq8',
      prompt: 'Who plans more surprises? 🎁',
      animationStyle: 'glow',
      options: [
        { id: 'me', label: 'Me 🎀', reply: 'You always surprise me with the sweetest moments when I least expect it! 🎀', emoji: '🎀' },
        { id: 'you', label: 'You 💝', reply: 'Hehe, well… you are literally playing inside one of my surprises right now! 💝', emoji: '💝' },
        { id: 'both', label: 'Both of us 🥳', reply: 'Bring on 2027—even more surprises and magic waiting for us! 🥳✨', emoji: '🥳' },
      ],
    },
  ],

  // ── Level 8: The Final Emotional Question (Exact Special Wording) ────
  finalQuestion: {
    eyebrow: 'THE LAST QUESTION',
    typingIntro: 'One last question, my love...',
    question: 'Will you choose me, again and again, in every year of our life? ❤️',
    options: [
      { id: 'lifetime', label: 'Yes, in every lifetime. 💞' },
      { id: 'forever', label: 'Forever is not enough with you. 🥹' },
      { id: 'always', label: 'I will always choose us. ❤️' },
    ],
    footerHint: 'THE BEST ANSWER IS THE ONE FROM HER HEART.',
    revealTitle: 'My Promise To You Forever ❤️',
    revealMessage:
      "I don't know what the future holds for us, but I know one thing. I want you beside me through every smile, every challenge, every dream, and every new beginning. I will keep choosing you, loving you, and supporting you. Every single day. ❤️",
    nextButton: 'Unlock Your New Year 2027 Surprise ✨',
  },

  // ── Level 9: Grand New Year 2027 Surprise Finale ─────────────────────
  finale: {
    bestCouplePhoto: couplePhoto2,
    photoCaption: 'Us • Forever & Always',
    heading: 'HAPPY NEW YEAR 2027, MY LOVE! ❤️',
    message:
      'Thank you for being my favorite person, my happiness, and my forever. No matter how many years pass, I want to keep making memories with you. This is just another chapter of our beautiful story. I love you endlessly!',
    replayButton: 'Play Our Love Story Again ❤️',
  },
};
