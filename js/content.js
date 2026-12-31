/* EDIT EVERYTHING PERSONAL HERE.
   Photos: put a file with the same name in assets/images/ and it replaces the labelled block.
   "alt" describes the photo for screen readers: rewrite it to match your picture. */
const img = (file) => "assets/images/" + file;

const CONTENT = {
  greeting: "To my favorite person,\nBefore we welcome another year, I wanted to give you something a little different.\nSomething made with love, just for you.",

  // TIMELINE: real dates and events only. Photos 4:3 (1200×900).
  memories: ["The beginning", "Our first conversations", "Our first special moment", "A favorite memory", "That funny, unexpected moment", "Today"].map((title, i) => ({
    title,
    date: ["12/30/2024", "12/30/24", "1/26/2025", "1/09/2026", "1/09/2026", "8/5/2026"][i],
    text: [
      "Si Natoy ka pala eh :ppp",
      "Asawa n ngaun...",
      "I'm actually not sure if etong date ba HAHAHAHA T_T",
      "Oceanpark and SISIGGG",
      "Yung food HAHAHAHA T_T",
      "Us <33",
      ""
    ][i],
    src: img(["Beginning.PNG", "FirstConvo.PNG", "FirstMoment.PNG", "FavMemory.PNG", "Unexpected.PNG", "Today.PNG"][i]),
    alt: `Photo of us: ${title.toLowerCase()}`
  })),

  // REASONS: these are prompts. Make each one specific to her (15–25 is ideal).
  reasons: ["Your laugh", "Your smile", "Your eyes", "The way you care", "How you make ordinary days special", "How you make me feel",
    "Your patience", "The way you listen", "Your kindness", "Your taste in everything", "Your determination", "Our jokes",
    "Your sense of humor", "The comfort of being with you", "How you help me grow"],

  // GALLERY: portrait 4:5 (1000×1250). Add or remove captions to change the count.
  photos: ["I wish I could relive this day.", "One of my favorite versions of us.", "I didn’t know it then, but this would become a favorite memory.",
    "Just us.", "You, being you.", "Take me back.", "My favorite view.", "A good day.", "Still smiling about this.", "More of these, please."]
    .map((caption, i) => ({
      caption,
      src: img(["Relive.jpg", "Version.PNG", "Memory.PNG", "LastPart.PNG", "YouBeingYou.PNG", "TakeMeBack.PNG", "FavView.PNG", "GoodDay.PNG", "Smiling.PNG", "MoreOf.PNG"][i]),
      alt: `Photo of us, number ${i + 1}`
    })),

  // LETTER: write in your own voice. One string per paragraph.
  letter: ["My Baby,",
    "With this year coming to an end I just wanted you to know how happy and grateful I am to have you in my life. It makes the simplest day seem special having you by my side. You have become such an important part of my world that I honestly don’t think I could have gotten through this year without you. I am so lucky to have someone like you to love, laugh with and to share the little things in life.",
    "There are so many things that I appreciate about you. Your kindness, your patience, the smile that you put on my face, and all the little things that you do and don’t realize how much they mean to me. I appreciate you for being you, for letting me into your life and loving me when things aren’t always easy. Please know how much you mean to me and please don’t ever doubt that.",
    "One of my favorite things about us is just looking back at all the memories we have made together. Each laugh, conversation, little moment that we share has become something I will always cherish. We’ve had good days and bad but I have learned that love isn’t all about the pretty moments. Love is about understanding each other, being patient, communicating and wanting to stay and grow together.",
    "I know I’m not perfect and that there is so much I could work on. I would like to become a better partner to you. I want to learn more about you, listen better and make you feel loved and appreciated. In the next year I hope we can make more memories, do new things, achieve our own goals and continue to grow. I hope that we get stronger not because it’s going to be easy but because we learn how to love one another better.",
    "Thank you for being a part of my life and making this year more special. No matter what comes in the next year I just want u to know that I want to continue to make memories with u, choose u and love u through all the little and big things in life.",
    "Happy New Year baby. Here’s to another year of us. I love u so much.", 
    "Yours, Kenny."],

  wishes: ["More dates", "Spontaneous adventures", "So many photos", "Late-night conversations", "More trips", "Laughing until it hurts", "Patience with each other", "Understanding", "Growing together"],
  afterWishes: "That’s my list. I can’t wait to make these memories with you.",

  // FINALE photo: landscape 3:2 (1500×1000).
  finalPhoto: { src: img("LastPart.PNG"), alt: "Our favorite photo together" },
  closing: ["Another year is coming to an end.",
    "If there’s anything that I do know, it’s that I am grateful that I get to call you mine.",
    "I don’t know what next year holds for us. It could have some hard days, some changes that we don’t see coming and some things that we just haven’t figured out yet.",
    "I hope that we get to go through all of that together.",
    "Thank you for being a part of my life. To another year of loving, learning and making memories with you.",
    "Happy New Year, my love.",
    "I’d choose you, again and again. ♡"]
};
