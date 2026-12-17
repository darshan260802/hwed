/* =====================================================================
   Harsimrat ❤ Rahul — shared invitation core
   Content (EN + ਪੰਜਾਬੀ), language switching, music, countdown, smooth
   scroll. Every design option loads this file and renders its own look.
   Edit names / dates / venues / music here once and all options update.
   ===================================================================== */
(function () {
  "use strict";

  // Asset paths below are relative to this script (site/assets/), so every
  // version page (/v1/, /v2/, …) can load the same song and photos.
  const ASSET_BASE = document.currentScript ? new URL(".", document.currentScript.src).href : "";
  const asset = (p) => ASSET_BASE + p;

  /* ---------- Music ----------
     The family's chosen wedding song (compressed copy of weddingsong.mp3).
     Tracks play in order and loop; add more entries for a playlist. */
  const TRACKS = [
    { src: asset("audio/weddingsong.m4a"), label: "Madhaniyan" },
  ];
  const VOLUME = 0.7;

  /* ---------- Photos (metadata stripped, web-sized) ----------
     pos = CSS object-position so faces stay in frame when cropped. */
  const PHOTOS = [
    { src: asset("photos/IMG_3763.jpg"), pos: "50% 42%", w: 590,  h: 1280 }, // main photo (couple section)
    { src: asset("photos/IMG_3272.jpg"), pos: "50% 28%", w: 1200, h: 1600 },
    { src: asset("photos/IMG_3751.jpg"), pos: "50% 22%", w: 1199, h: 1600 },
    { src: asset("photos/IMG_6270.jpg"), pos: "50% 78%", w: 1566, h: 1600 },
    { src: asset("photos/IMG_4399.jpg"), pos: "50% 40%", w: 900,  h: 1600 },
    { src: asset("photos/IMG_3610.jpg"), pos: "50% 42%", w: 900,  h: 1600 },
    { src: asset("photos/IMG_3725.jpg"), pos: "50% 18%", w: 1195, h: 1062 },
  ];

  /* ---------- Venues ---------- */
  const maps = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const VENUES = {
    home: {
      en: "Our Residence", pa: "ਸਾਡਾ ਗ੍ਰਹਿ",
      addr: "Himalayan Enclave, Backside Box Street, Badripur, Paonta Sahib – 173025",
      map: "https://maps.app.goo.gl/ZgV7u6YYVcXas2ZH8", // exact pin shared by the family (30.444273, 77.610044)
    },
    silverOak: {
      en: "Silver Oak", pa: "ਸਿਲਵਰ ਓਕ",
      addr: "Near Bus Stand, Paonta Sahib",
      map: maps("Silver Oak near Bus Stand Paonta Sahib"),
    },
    gurdwara: {
      en: "Sheesh Mahal, Gurdwara Shri Paonta Sahib", pa: "ਸ਼ੀਸ਼ ਮਹਿਲ, ਗੁਰਦੁਆਰਾ ਸ੍ਰੀ ਪਾਉਂਟਾ ਸਾਹਿਬ",
      addr: "Gurdwara Shri Paonta Sahib, Paonta Sahib, Himachal Pradesh",
      map: maps("Gurdwara Shri Paonta Sahib"),
    },
    resort: {
      en: "Dev Bhoomi Resort (AVNs Resort)", pa: "ਦੇਵ ਭੂਮੀ ਰਿਜ਼ੌਰਟ (AVNs ਰਿਜ਼ੌਰਟ)",
      addr: "Yamunanagar Road, Batamandi, Paonta Sahib, Himachal Pradesh – 173025",
      map: maps("Dev Bhoomi Resort AVNs Resort Batamandi Paonta Sahib"),
    },
  };

  /* ---------- Events (chronological) ----------
     group: "home" = family & religious rituals, "grand" = wedding-night celebration */
  const EVENTS = [
    { id: "path", group: "home", icon: "khanda", date: "2027-01-08", venue: "home",
      en: { title: "Sri Akhand Path Sahib", time: "Path Arambh – 12:00 PM", note: "" },
      pa: { title: "ਸ੍ਰੀ ਅਖੰਡ ਪਾਠ ਸਾਹਿਬ", time: "ਪਾਠ ਆਰੰਭ – ਦੁਪਹਿਰ 12:00 ਵਜੇ", note: "" } },
    { id: "bhog", group: "home", icon: "lamp", date: "2027-01-10", venue: "home",
      en: { title: "Path Da Bhog, Kirtan & Langar", time: "", note: "" },
      pa: { title: "ਪਾਠ ਦਾ ਭੋਗ, ਕੀਰਤਨ ਅਤੇ ਲੰਗਰ", time: "", note: "" } },
    { id: "haldi", group: "home", icon: "haldi", date: "2027-01-15", venue: "home",
      en: { title: "Haldi Ceremony", time: "4:00 PM onwards", note: "" },
      pa: { title: "ਹਲਦੀ ਦੀ ਰਸਮ", time: "ਸ਼ਾਮ 4:00 ਵਜੇ ਤੋਂ", note: "" } },
    { id: "sagai", group: "home", icon: "ring", date: "2027-01-17", venue: "silverOak",
      en: { title: "Sagai – The Engagement", time: "12:00 Noon", note: "" },
      pa: { title: "ਸਗਾਈ – ਮੰਗਣੀ", time: "ਦੁਪਹਿਰ 12:00 ਵਜੇ", note: "" } },
    { id: "jaggo", group: "home", icon: "jaggo", date: "2027-01-17", venue: "home",
      en: { title: "Jaggo Night", time: "6:00 PM – 7:00 PM", note: "" },
      pa: { title: "ਜਾਗੋ ਦੀ ਰਾਤ", time: "ਸ਼ਾਮ 6:00 – 7:00 ਵਜੇ", note: "" } },
    { id: "sangeet", group: "home", icon: "dholki", date: "2027-01-17", venue: "home",
      en: { title: "Ladies Sangeet", time: "7:00 PM onwards", note: "" },
      pa: { title: "ਲੇਡੀਜ਼ ਸੰਗੀਤ", time: "ਸ਼ਾਮ 7:00 ਵਜੇ ਤੋਂ", note: "" } },
    { id: "choora", group: "home", icon: "choora", date: "2027-01-18", venue: "home",
      en: { title: "Choora Ceremony", time: "7:00 AM – 8:00 AM", note: "" },
      pa: { title: "ਚੂੜੇ ਦੀ ਰਸਮ", time: "ਸਵੇਰੇ 7:00 – 8:00 ਵਜੇ", note: "" } },
    { id: "anand", group: "home", icon: "khanda", date: "2027-01-18", venue: "gurdwara", highlight: true,
      en: { title: "Anand Karaj", time: "12:00 Noon", note: "" },
      pa: { title: "ਅਨੰਦ ਕਾਰਜ", time: "ਦੁਪਹਿਰ 12:00 ਵਜੇ", note: "" } },
    { id: "baraat", group: "grand", icon: "horse", date: "2027-01-18", venue: "resort",
      en: { title: "Baraat Swagat", time: "5:00 PM onwards", note: "The groom and his baraat are on their way!" },
      pa: { title: "ਬਰਾਤ ਦਾ ਸਵਾਗਤ", time: "ਸ਼ਾਮ 5:00 ਵਜੇ ਤੋਂ", note: "ਲਾੜਾ ਆਪਣੀ ਬਰਾਤ ਸੰਗ ਆ ਰਿਹਾ ਹੈ!" } },
    { id: "jaimala", group: "grand", icon: "garland", date: "2027-01-18", venue: "resort",
      en: { title: "Jai Mala Ceremony", time: "7:00 PM – 8:00 PM", note: "" },
      pa: { title: "ਜੈ ਮਾਲਾ ਦੀ ਰਸਮ", time: "ਸ਼ਾਮ 7:00 – 8:00 ਵਜੇ", note: "" } },
    { id: "dinner", group: "grand", icon: "dinner", date: "2027-01-18", venue: "resort",
      en: { title: "Wedding Dinner", time: "Following the Jai Mala Ceremony", note: "" },
      pa: { title: "ਵਿਆਹ ਦਾ ਰਾਤਰੀ ਭੋਜ", time: "ਜੈ ਮਾਲਾ ਤੋਂ ਬਾਅਦ", note: "" } },
    { id: "phere", group: "grand", icon: "fire", date: "2027-01-18", venue: "resort", highlight: true,
      en: { title: "Shubh Phere", time: "11:00 PM", note: "" },
      pa: { title: "ਸ਼ੁਭ ਫੇਰੇ", time: "ਰਾਤ 11:00 ਵਜੇ", note: "" } },
    { id: "vidaai", group: "grand", icon: "doli", date: "2027-01-19", venue: "resort",
      en: { title: "Vidaai – A Bittersweet Farewell", time: "3:00 AM – 4:00 AM", note: "" },
      pa: { title: "ਵਿਦਾਈ – ਹੰਝੂਆਂ ਭਰੀ ਮਿੱਠੀ ਅਲਵਿਦਾ", time: "ਤੜਕੇ 3:00 – 4:00 ਵਜੇ", note: "" } },
  ];

  /* ---------- Date helpers (weekday computed from the date itself) ---------- */
  const MONTHS = { en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
                   pa: ["ਜਨਵਰੀ","ਫ਼ਰਵਰੀ","ਮਾਰਚ","ਅਪ੍ਰੈਲ","ਮਈ","ਜੂਨ","ਜੁਲਾਈ","ਅਗਸਤ","ਸਤੰਬਰ","ਅਕਤੂਬਰ","ਨਵੰਬਰ","ਦਸੰਬਰ"] };
  const DAYS = { en: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
                 pa: ["ਐਤਵਾਰ","ਸੋਮਵਾਰ","ਮੰਗਲਵਾਰ","ਬੁੱਧਵਾਰ","ਵੀਰਵਾਰ","ਸ਼ੁੱਕਰਵਾਰ","ਸ਼ਨਿੱਚਰਵਾਰ"] };
  const SHORT_DAYS = { en: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], pa: ["ਐਤ","ਸੋਮ","ਮੰਗਲ","ਬੁੱਧ","ਵੀਰ","ਸ਼ੁੱਕਰ","ਸ਼ਨਿੱਚਰ"] };
  function parts(iso) { const [y, m, d] = iso.split("-").map(Number); const dt = new Date(Date.UTC(y, m - 1, d)); return { y, m: m - 1, d, wd: dt.getUTCDay() }; }

  /* ---------- Static copy ---------- */
  const STR = {
    en: {
      "mool": "ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ ੴ",
      "mool.sub": "Ik Onkar · Satnam · Waheguru",
      "fateh": "ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ ॥ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਹਿ ॥",
      "fateh.sub": "Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh",
      "kicker": "With Love & Invitation",
      "hosts": "Narinder Kaur & Gurnoor Singh",
      "host1": "Narinder Kaur", "host2": "Gurnoor Singh",
      "invite.line": "Cordially invite you to join us in celebrating the wedding festivities of our beloved",
      "bride": "Harsimrat Kaur", "bride.first": "Harsimrat",
      "bride.parents": "Daughter of Sardarni Narinder Kaur & Late S. Harkamaljeet Singh",
      "with": "with",
      "groom": "Rahul Walia", "groom.first": "Rahul",
      "groom.parents": "Son of Smt. Kusum Walia & Sh. Rajeev Walia",
      "couple": "Harsimrat & Rahul",
      "save": "Save the Date",
      "dates.range": "8 – 19 January 2027",
      "place": "Paonta Sahib, Himachal Pradesh",
      "gurbani": "ਏਕ ਜੋਤਿ ਦੁਇ ਮੂਰਤੀ ਧਨ ਪਿਰੁ ਕਹੀਐ ਸੋਇ ॥",
      "gurbani.sub": "“They alone are called husband and wife, who have one light in two bodies.” — Sri Guru Granth Sahib Ji, Ang 788",
      "festivities": "Wedding Festivities",
      "festivities.sub": "Family rituals, blessings & celebrations",
      "grand": "The Grand Wedding Celebration",
      "grand.sub": "18 – 19 January 2027 · Dev Bhoomi Resort",
      "venue": "Venue", "directions": "Directions",
      "countdown": "Counting down to the Anand Karaj",
      "cd.days": "Days", "cd.hours": "Hours", "cd.mins": "Minutes", "cd.secs": "Seconds",
      "cd.done": "Today, two hearts become one",
      "venues.title": "Venues", "venues.sub": "Tap any venue for directions",
      "gratitude": "With Love & Gratitude",
      "gratitude.line": "Your presence, blessings and good wishes mean the world to us.",
      "withlove": "With love,",
      "family": "And the entire family",
      "together": "Together is a beautiful place to be.",
      "scroll": "Scroll",
      "grand.prev": "Previous event", "grand.next": "Next event",
      "music.play": "Play music", "music.pause": "Pause music",
      "lang.label": "Language",
      "couple.kicker": "The Couple",
      "moments": "Moments",
      "moments.sub": "Harsimrat & Rahul, together",
      "photo.alt": "Harsimrat and Rahul",
      "close": "Close",
      "wish.btn": "Say Congrats",
      "wish.title": "Wishes for the couple",
      "wish.form.show": "Write a wish", "wish.form.hide": "Hide the form",
      "wish.name": "Your name",
      "wish.msg": "Your message",
      "wish.default": "Heartiest congratulations, Harsimrat & Rahul! Wishing you a lifetime of love, laughter and togetherness. 💐",
      "wish.send": "Send", "wish.sending": "Sending…",
      "wish.empty": "Be the first to send your wishes 💐",
      "wish.thanks": "Thank you! Your wishes have been sent 💐",
      "wish.err.name": "Please add your name",
      "wish.err.msg": "Please write a message",
      "wish.err.rate": "You've sent a few already — please try again in a little while",
      "wish.err.net": "Couldn't send — please try again",
      "wish.err.load": "Couldn't load wishes right now",
    },
    pa: {
      "mool": "ੴ ਸਤਿਨਾਮੁ ਵਾਹਿਗੁਰੂ ੴ",
      "mool.sub": "ੴ · ਸਤਿਨਾਮੁ · ਵਾਹਿਗੁਰੂ",
      "fateh": "ਵਾਹਿਗੁਰੂ ਜੀ ਕਾ ਖਾਲਸਾ ॥ ਵਾਹਿਗੁਰੂ ਜੀ ਕੀ ਫਤਹਿ ॥",
      "fateh.sub": "ਗੁਰੂ ਫਤਹਿ",
      "kicker": "ਪਿਆਰ ਅਤੇ ਸਤਿਕਾਰ ਸਹਿਤ ਸੱਦਾ",
      "hosts": "ਨਰਿੰਦਰ ਕੌਰ ਅਤੇ ਗੁਰਨੂਰ ਸਿੰਘ",
      "host1": "ਨਰਿੰਦਰ ਕੌਰ", "host2": "ਗੁਰਨੂਰ ਸਿੰਘ",
      "invite.line": "ਆਪ ਜੀ ਨੂੰ ਸਾਡੀ ਲਾਡਲੀ ਦੇ ਵਿਆਹ ਦੀਆਂ ਖੁਸ਼ੀਆਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਣ ਲਈ ਨਿੱਘਾ ਸੱਦਾ ਦਿੰਦੇ ਹਨ",
      "bride": "ਹਰਸਿਮਰਤ ਕੌਰ", "bride.first": "ਹਰਸਿਮਰਤ",
      "bride.parents": "ਸਪੁੱਤਰੀ ਸਰਦਾਰਨੀ ਨਰਿੰਦਰ ਕੌਰ ਅਤੇ ਸਵਰਗੀ ਸ. ਹਰਕਮਲਜੀਤ ਸਿੰਘ",
      "with": "ਸੰਗ",
      "groom": "ਰਾਹੁਲ ਵਾਲੀਆ", "groom.first": "ਰਾਹੁਲ",
      "groom.parents": "ਸਪੁੱਤਰ ਸ਼੍ਰੀਮਤੀ ਕੁਸੁਮ ਵਾਲੀਆ ਅਤੇ ਸ਼੍ਰੀ ਰਾਜੀਵ ਵਾਲੀਆ",
      "couple": "ਹਰਸਿਮਰਤ ਅਤੇ ਰਾਹੁਲ",
      "save": "ਸ਼ੁਭ ਮਿਤੀ ਯਾਦ ਰੱਖਣਾ",
      "dates.range": "8 – 19 ਜਨਵਰੀ 2027",
      "place": "ਪਾਉਂਟਾ ਸਾਹਿਬ, ਹਿਮਾਚਲ ਪ੍ਰਦੇਸ਼",
      "gurbani": "ਏਕ ਜੋਤਿ ਦੁਇ ਮੂਰਤੀ ਧਨ ਪਿਰੁ ਕਹੀਐ ਸੋਇ ॥",
      "gurbani.sub": "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ, ਅੰਗ 788",
      "festivities": "ਵਿਆਹ ਦੇ ਸ਼ੁਭ ਸਮਾਗਮ",
      "festivities.sub": "ਪਰਿਵਾਰਕ ਰਸਮਾਂ, ਅਸੀਸਾਂ ਅਤੇ ਖੁਸ਼ੀਆਂ",
      "grand": "ਵਿਆਹ ਦਾ ਸ਼ਾਨਦਾਰ ਜਸ਼ਨ",
      "grand.sub": "18 – 19 ਜਨਵਰੀ 2027 · ਦੇਵ ਭੂਮੀ ਰਿਜ਼ੌਰਟ",
      "venue": "ਸਥਾਨ", "directions": "ਰਸਤਾ ਵੇਖੋ",
      "countdown": "ਅਨੰਦ ਕਾਰਜ ਵਿੱਚ ਬਾਕੀ ਸਮਾਂ",
      "cd.days": "ਦਿਨ", "cd.hours": "ਘੰਟੇ", "cd.mins": "ਮਿੰਟ", "cd.secs": "ਸਕਿੰਟ",
      "cd.done": "ਅੱਜ ਦੋ ਰੂਹਾਂ ਇੱਕ ਹੋ ਰਹੀਆਂ ਹਨ",
      "venues.title": "ਸਥਾਨ", "venues.sub": "ਰਸਤੇ ਲਈ ਕਿਸੇ ਵੀ ਸਥਾਨ ਨੂੰ ਛੂਹੋ",
      "gratitude": "ਪਿਆਰ ਅਤੇ ਧੰਨਵਾਦ ਸਹਿਤ",
      "gratitude.line": "ਆਪ ਜੀ ਦੀ ਹਾਜ਼ਰੀ, ਅਸੀਸਾਂ ਅਤੇ ਸ਼ੁਭ ਕਾਮਨਾਵਾਂ ਸਾਡੇ ਲਈ ਬਹੁਤ ਮਾਇਨੇ ਰੱਖਦੀਆਂ ਹਨ।",
      "withlove": "ਪਿਆਰ ਸਹਿਤ,",
      "family": "ਅਤੇ ਸਮੂਹ ਪਰਿਵਾਰ",
      "together": "ਸਾਥ ਹੀ ਸਭ ਤੋਂ ਸੋਹਣੀ ਮੰਜ਼ਿਲ ਹੈ।",
      "scroll": "ਹੇਠਾਂ ਵੇਖੋ",
      "grand.prev": "ਪਿਛਲਾ ਸਮਾਗਮ", "grand.next": "ਅਗਲਾ ਸਮਾਗਮ",
      "music.play": "ਸੰਗੀਤ ਚਲਾਓ", "music.pause": "ਸੰਗੀਤ ਰੋਕੋ",
      "lang.label": "ਭਾਸ਼ਾ",
      "couple.kicker": "ਸਾਡੀ ਜੋੜੀ",
      "moments": "ਖ਼ੂਬਸੂਰਤ ਪਲ",
      "moments.sub": "ਹਰਸਿਮਰਤ ਅਤੇ ਰਾਹੁਲ, ਇੱਕ ਸਾਥ",
      "photo.alt": "ਹਰਸਿਮਰਤ ਅਤੇ ਰਾਹੁਲ",
      "close": "ਬੰਦ ਕਰੋ",
      "wish.btn": "ਵਧਾਈ ਦਿਓ",
      "wish.title": "ਜੋੜੀ ਲਈ ਸ਼ੁਭ ਕਾਮਨਾਵਾਂ",
      "wish.form.show": "ਵਧਾਈ ਲਿਖੋ", "wish.form.hide": "ਫਾਰਮ ਲੁਕਾਓ",
      "wish.name": "ਤੁਹਾਡਾ ਨਾਮ",
      "wish.msg": "ਤੁਹਾਡਾ ਸੁਨੇਹਾ",
      "wish.default": "ਹਰਸਿਮਰਤ ਅਤੇ ਰਾਹੁਲ ਨੂੰ ਬਹੁਤ ਬਹੁਤ ਵਧਾਈਆਂ! ਵਾਹਿਗੁਰੂ ਤੁਹਾਡੀ ਜੋੜੀ ਨੂੰ ਸਦਾ ਖੁਸ਼ ਰੱਖੇ। 💐",
      "wish.send": "ਭੇਜੋ", "wish.sending": "ਭੇਜ ਰਹੇ ਹਾਂ…",
      "wish.empty": "ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਵਧਾਈ ਭੇਜੋ 💐",
      "wish.thanks": "ਧੰਨਵਾਦ! ਤੁਹਾਡੀਆਂ ਸ਼ੁਭ ਕਾਮਨਾਵਾਂ ਭੇਜ ਦਿੱਤੀਆਂ ਗਈਆਂ 💐",
      "wish.err.name": "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਲਿਖੋ",
      "wish.err.msg": "ਕਿਰਪਾ ਕਰਕੇ ਸੁਨੇਹਾ ਲਿਖੋ",
      "wish.err.rate": "ਤੁਸੀਂ ਕੁਝ ਸੁਨੇਹੇ ਭੇਜ ਚੁੱਕੇ ਹੋ — ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      "wish.err.net": "ਭੇਜਿਆ ਨਹੀਂ ਜਾ ਸਕਿਆ — ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      "wish.err.load": "ਇਸ ਵੇਲੇ ਸੁਨੇਹੇ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੇ",
    },
  };

  // Flatten event + venue + date strings into the dictionaries
  for (const lang of ["en", "pa"]) {
    for (const ev of EVENTS) {
      const p = parts(ev.date);
      STR[lang][`ev.${ev.id}.title`] = ev[lang].title;
      STR[lang][`ev.${ev.id}.time`] = ev[lang].time;
      STR[lang][`ev.${ev.id}.note`] = ev[lang].note;
      STR[lang][`ev.${ev.id}.date`] = `${p.d} ${MONTHS[lang][p.m]} ${p.y}`;
      STR[lang][`ev.${ev.id}.day`] = DAYS[lang][p.wd];
      STR[lang][`ev.${ev.id}.dayShort`] = SHORT_DAYS[lang][p.wd];
      STR[lang][`ev.${ev.id}.month`] = MONTHS[lang][p.m];
      STR[lang][`ev.${ev.id}.venue`] = VENUES[ev.venue][lang];
    }
    for (const [k, v] of Object.entries(VENUES)) STR[lang][`venue.${k}`] = v[lang];
  }

  /* ---------- Language ---------- */
  /* The guest's language choice is remembered (localStorage + a 1-year cookie,
     so it survives in-app browsers and private modes) and becomes the default
     on every later visit, on every version of the invite.
     Priority: ?lang=pa|en in the link  >  saved choice  >  phone language  >  English. */
  const LANG_KEY = "hk-wedding-lang";
  const valid = (v) => (v === "pa" || v === "en" ? v : null);
  function readSavedLang() {
    try { const v = valid(localStorage.getItem(LANG_KEY)); if (v) return v; } catch (e) {}
    const m = document.cookie.match(new RegExp("(?:^|; )" + LANG_KEY + "=(pa|en)"));
    return m ? m[1] : null;
  }
  function saveLang(v) {
    try { localStorage.setItem(LANG_KEY, v); } catch (e) {}
    document.cookie = `${LANG_KEY}=${v}; max-age=31536000; path=/; SameSite=Lax`;
  }
  function initialLang() {
    const fromUrl = valid(new URLSearchParams(location.search).get("lang"));
    if (fromUrl) { saveLang(fromUrl); return fromUrl; }
    const saved = readSavedLang();
    if (saved) return saved;
    const langs = navigator.languages || [navigator.language || ""];
    return langs.some((l) => /^pa\b/i.test(l)) ? "pa" : "en";
  }
  let lang = initialLang();
  const t = (key, l = lang) => (STR[l] && STR[l][key] != null ? STR[l][key] : key);

  // Warm up every Gurmukhi font the page declares, so the first switch
  // to ਪੰਜਾਬੀ never flashes a fallback font.
  function preloadGurmukhiFonts() {
    if (!document.fonts || !document.fonts.load) return;
    const fams = ["Noto Serif Gurmukhi", "Noto Sans Gurmukhi", "Mukta Mahee", "Baloo Paaji 2", "Tiro Gurmukhi"];
    for (const f of fams) for (const w of [400, 500, 600, 700]) document.fonts.load(`${w} 20px "${f}"`, "ਪੰਜਾਬੀ ੴ").catch(() => {});
  }

  // The element near the middle of the screen; used to keep the reader's
  // place when the text length changes between languages.
  function readingAnchor() {
    const ys = [0.45, 0.3, 0.6];
    for (const y of ys) {
      let el = document.elementFromPoint(innerWidth / 2, innerHeight * y);
      if (el && !el.closest(".invite-dock")) return el;
    }
    return null;
  }

  function writeStrings() {
    document.documentElement.lang = lang === "pa" ? "pa" : "en";
    document.documentElement.dataset.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (el.textContent !== v) el.textContent = v;
      el.hidden = v === "" && el.hasAttribute("data-i18n-optional");
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  }

  function applyLang(next, { animate = true } = {}) {
    const nextLang = next === "pa" ? "pa" : "en";
    if (animate && nextLang === lang) return;
    lang = nextLang;
    if (animate) saveLang(lang); // only an explicit switch is saved, not the initial render
    // the toggle thumb slides immediately, outside the page cross-fade
    document.querySelectorAll(".lang-toggle").forEach((b) => b.setAttribute("aria-checked", lang === "pa" ? "true" : "false"));

    const anchor = animate ? readingAnchor() : null;
    const top0 = anchor ? anchor.getBoundingClientRect().top : 0;
    const swap = () => {
      writeStrings();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      if (anchor && anchor.isConnected) {
        const d = anchor.getBoundingClientRect().top - top0;
        if (Math.abs(d) > 1) {
          if (lenis) lenis.scrollTo(lenis.scroll + d, { immediate: true, force: true });
          else window.scrollBy(0, d);
        }
      }
      document.dispatchEvent(new CustomEvent("invite:lang", { detail: { lang } }));
    };
    if (!animate || reduceMotion()) return swap();
    if (document.startViewTransition) { document.startViewTransition(swap); return; }
    // Fallback: quick dip-and-return of the text only
    const root = document.documentElement;
    root.classList.add("lang-dip");
    setTimeout(() => { swap(); requestAnimationFrame(() => root.classList.remove("lang-dip")); }, 160);
  }

  /* ---------- Music player ---------- */
  const music = (() => {
    let el = null, idx = 0, playing = false, fadeRaf = 0;
    const listeners = new Set();
    const emit = () => listeners.forEach((fn) => fn({ playing, track: TRACKS[idx] }));

    function ensure() {
      if (el) return el;
      el = new Audio();
      el.preload = "auto";
      el.volume = 0;
      el.loop = TRACKS.length === 1;
      el.src = TRACKS[0].src;
      el.addEventListener("ended", () => { idx = (idx + 1) % TRACKS.length; el.src = TRACKS[idx].src; el.play().catch(() => {}); emit(); });
      return el;
    }
    function fadeTo(target, ms, done) {
      cancelAnimationFrame(fadeRaf);
      const a = ensure(), from = a.volume, t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / ms);
        a.volume = Math.max(0, Math.min(1, from + (target - from) * k));
        if (k < 1) fadeRaf = requestAnimationFrame(step); else if (done) done();
      };
      fadeRaf = requestAnimationFrame(step);
    }
    function play() {
      const a = ensure();
      playing = true; emit();
      a.play().then(() => fadeTo(VOLUME, 1400)).catch(() => { playing = false; emit(); });
    }
    function pause() {
      playing = false; emit();
      fadeTo(0, 500, () => { if (!playing) el.pause(); });
    }
    // Start buffering early (no sound) so music begins the instant the invite opens.
    function warm() { ensure().load(); }
    return {
      play, pause, warm,
      toggle() { playing ? pause() : play(); },
      get playing() { return playing; },
      onChange(fn) { listeners.add(fn); fn({ playing, track: TRACKS[idx] }); },
    };
  })();

  /* ---------- Floating dock: language + music ---------- */
  function mountDock(opts = {}) {
    const dock = document.createElement("div");
    dock.className = "invite-dock " + (opts.className || "");
    dock.innerHTML = `
      <button class="dock-btn wish-btn" type="button" aria-haspopup="dialog" aria-expanded="false">
        <svg class="wish-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2 0 3.6 1.1 5.1 3 1.5-1.9 3.1-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8C19.5 15.9 12 20.5 12 20.5z" fill="currentColor"/></svg>
        <span data-i18n="wish.btn">${t("wish.btn")}</span>
        <span class="wish-count" hidden></span>
      </button>
      <div class="dock-right">
        <button class="dock-btn lang-toggle" type="button" role="switch" aria-checked="${lang === "pa"}" data-i18n-aria="lang.label" aria-label="${t("lang.label")}">
          <span class="lt-opt lt-en" aria-hidden="true">EN</span>
          <span class="lt-opt lt-pa" aria-hidden="true">ਪੰ</span>
          <span class="lt-thumb" aria-hidden="true"></span>
        </button>
        <button class="dock-btn music-toggle" type="button" data-i18n-aria="music.play">
          <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <svg class="mt-icon mt-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>
        </button>
      </div>`;
    document.body.appendChild(dock);
    wishes.attach(dock.querySelector(".wish-btn"), dock);
    dock.querySelector(".lang-toggle").addEventListener("click", () => applyLang(lang === "en" ? "pa" : "en"));
    const mb = dock.querySelector(".music-toggle");
    mb.addEventListener("click", () => music.toggle());
    music.onChange(({ playing }) => {
      mb.classList.toggle("is-playing", playing);
      mb.dataset.i18nAria = playing ? "music.pause" : "music.play";
      mb.setAttribute("aria-label", t(mb.dataset.i18nAria));
      mb.setAttribute("aria-pressed", playing ? "true" : "false");
    });
    return dock;
  }
  const DOCK_CSS = `
    /* full-width bar: Congrats on the left, language + music on the right; the bar itself never blocks taps */
    .invite-dock{position:fixed;left:max(14px,env(safe-area-inset-left));right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:90;display:flex;justify-content:space-between;align-items:center;gap:8px;opacity:0;transform:translateY(16px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1);pointer-events:none;view-transition-name:invite-dock}
    .invite-dock > *{pointer-events:none}
    .invite-dock.is-visible{opacity:1;transform:none}
    .invite-dock.is-visible > *{pointer-events:auto}
    .dock-right{display:flex;gap:8px;align-items:center}
    .wish-btn{gap:6px;padding:0 12px 0 11px;font:600 12.5px/1 system-ui,sans-serif;letter-spacing:.01em;position:relative;white-space:nowrap;flex:none}
    html[data-lang="pa"] .wish-btn{font-family:"Noto Sans Gurmukhi","Mukta Mahee",sans-serif;font-size:14px}
    .wish-btn .wish-ic{width:15px;height:15px;color:#e2405a;filter:drop-shadow(0 0 6px rgba(226,64,90,.5))}
    .wish-btn[aria-expanded="true"]{background:var(--dock-fg,#f3dca0);color:var(--dock-bg-solid,#3a060c)}
    .wish-count{min-width:17px;height:17px;padding:0 5px;border-radius:999px;background:#e2405a;color:#fff;font:700 10px/17px system-ui,sans-serif;text-align:center}
    .dock-btn{height:40px;border-radius:999px;border:1px solid var(--dock-line,rgba(214,175,92,.55));background:var(--dock-bg,rgba(58,6,12,.78));color:var(--dock-fg,#f3dca0);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 10px 30px -10px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,235,190,.06);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font:600 13px/1 system-ui,sans-serif;-webkit-tap-highlight-color:transparent;transition:transform .2s ease}
    .dock-btn:active{transform:scale(.94)}
    .dock-btn:focus-visible{outline:2px solid var(--dock-fg,#f3dca0);outline-offset:3px}
    .lang-toggle{position:relative;width:84px;padding:0;display:grid;grid-template-columns:1fr 1fr;flex:none}
    .lt-opt{position:relative;z-index:2;text-align:center;transition:color .35s ease;font-size:12px;letter-spacing:.06em}
    .lt-pa{font-family:"Noto Sans Gurmukhi","Mukta Mahee",sans-serif;font-size:14px;letter-spacing:0}
    .lt-thumb{position:absolute;z-index:1;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:999px;background:var(--dock-fg,#f3dca0);transition:transform .42s cubic-bezier(.5,0,.2,1.25)}
    .lang-toggle[aria-checked="false"] .lt-en,.lang-toggle[aria-checked="true"] .lt-pa{color:var(--dock-bg-solid,#3a060c)}
    .lang-toggle[aria-checked="true"] .lt-thumb{transform:translateX(100%)}
    .music-toggle{width:40px;position:relative;flex:none}
    .music-toggle .eq{display:none;gap:3px;align-items:flex-end;height:14px}
    .music-toggle .eq i{display:block;width:3px;border-radius:2px;background:currentColor;animation:eqb 1s ease-in-out infinite}
    .music-toggle .eq i:nth-child(2){animation-delay:-.4s}.music-toggle .eq i:nth-child(3){animation-delay:-.2s}.music-toggle .eq i:nth-child(4){animation-delay:-.7s}
    .music-toggle.is-playing .eq{display:flex}.music-toggle.is-playing .mt-play{display:none}
    .music-toggle .mt-icon{width:16px;height:16px}
    .music-toggle:not(.is-playing)::after{content:"";position:absolute;inset:-5px;border-radius:999px;border:1px solid var(--dock-line,rgba(214,175,92,.55));animation:ring 2.2s ease-out infinite}
    @keyframes eqb{0%,100%{height:4px}50%{height:14px}}
    @keyframes ring{0%{opacity:.9;transform:scale(.9)}100%{opacity:0;transform:scale(1.35)}}
    /* seamless language switch: a soft cross-fade of the page, the dock stays live */
    ::view-transition-old(root),::view-transition-new(root){animation-duration:.38s;animation-timing-function:cubic-bezier(.4,0,.2,1)}
    ::view-transition-group(invite-dock){animation:none}
    ::view-transition-old(invite-dock){display:none}
    ::view-transition-new(invite-dock){animation:none}
    html.lang-dip [data-i18n]{opacity:.15;transition:opacity .16s ease}
    @media (prefers-reduced-motion:reduce){.music-toggle .eq i,.music-toggle::after{animation:none!important}.music-toggle .eq i{height:10px}}
  `;

  /* ---------- Photo viewer ----------
     Any element with data-photo="<index into PHOTOS>" opens it full screen.
     Swipe / arrow keys move between photos; Esc, ✕ or tapping outside closes. */
  const viewer = (() => {
    let box, img, idx = 0, open = false, touchX = null;
    function build() {
      box = document.createElement("div");
      box.className = "pv";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `<img class="pv-img" alt="">
        <button class="pv-btn pv-close" type="button" data-i18n-aria="close" aria-label="${t("close")}">✕</button>
        <button class="pv-btn pv-prev" type="button" aria-label="Previous">‹</button>
        <button class="pv-btn pv-next" type="button" aria-label="Next">›</button>
        <div class="pv-count"></div>`;
      document.body.appendChild(box);
      img = box.querySelector(".pv-img");
      box.addEventListener("click", (e) => { if (e.target === box) close(); });
      box.querySelector(".pv-close").addEventListener("click", close);
      box.querySelector(".pv-prev").addEventListener("click", () => show(idx - 1));
      box.querySelector(".pv-next").addEventListener("click", () => show(idx + 1));
      box.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", (e) => {
        if (touchX == null) return;
        const dx = e.changedTouches[0].clientX - touchX; touchX = null;
        if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      });
      document.addEventListener("keydown", (e) => {
        if (!open) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowRight") show(idx + 1);
        if (e.key === "ArrowLeft") show(idx - 1);
      });
    }
    function show(i) {
      idx = (i + PHOTOS.length) % PHOTOS.length;
      img.classList.remove("in");
      img.src = PHOTOS[idx].src;
      img.alt = t("photo.alt");
      box.querySelector(".pv-count").textContent = `${idx + 1} / ${PHOTOS.length}`;
      const done = () => requestAnimationFrame(() => img.classList.add("in"));
      img.decode ? img.decode().then(done, done) : done();
    }
    function openAt(i) {
      if (!box) build();
      open = true; box.classList.add("on");
      if (lenis) lenis.stop();
      show(i);
      box.querySelector(".pv-close").focus({ preventScroll: true });
    }
    function close() {
      open = false; box.classList.remove("on");
      if (lenis && !document.documentElement.classList.contains("scroll-locked")) lenis.start();
    }
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-photo]");
      if (el) { e.preventDefault(); openAt(+el.dataset.photo); }
    });
    return { open: openAt, close };
  })();
  const VIEWER_CSS = `
    [data-photo]{cursor:zoom-in}
    .pv{position:fixed;inset:0;z-index:200;display:grid;place-items:center;background:rgba(10,1,3,.92);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;pointer-events:none;transition:opacity .35s ease}
    .pv.on{opacity:1;pointer-events:auto}
    .pv-img{max-width:92vw;max-height:84svh;border-radius:10px;box-shadow:0 30px 80px -20px #000;opacity:0;transform:scale(.94);transition:opacity .4s ease,transform .5s cubic-bezier(.2,.8,.2,1)}
    .pv-img.in{opacity:1;transform:none}
    .pv-btn{position:absolute;width:48px;height:48px;border-radius:50%;border:1px solid rgba(243,220,160,.4);background:rgba(0,0,0,.35);color:#f3dca0;font:400 26px/1 system-ui,sans-serif;cursor:pointer;display:grid;place-items:center}
    .pv-close{top:max(16px,env(safe-area-inset-top));right:16px;font-size:18px}
    .pv-prev{left:12px;top:50%;margin-top:-24px}.pv-next{right:12px;top:50%;margin-top:-24px}
    .pv-count{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));left:0;right:0;text-align:center;color:rgba(243,220,160,.75);font:500 13px/1 system-ui,sans-serif;letter-spacing:.2em}
    @media (hover:none){.pv-prev,.pv-next{display:none}}
  `;

  /* ---------- Wishes (congratulations wall) ----------
     A compact popover above the Congrats button: everyone's wishes (newest
     first), then name + message (pre-filled with a congratulations line) and
     Send. Stored via /api/wishes (Upstash Redis on Vercel). */
  const WISH_API = "/api/wishes";
  const NAME_KEY = "hk-wedding-name";
  const SENT_KEY = "hk-wedding-wish-sent";  // set on this device after a successful send
  const wishes = (() => {
    let pop, btn, listEl, nameEl, msgEl, sendEl, statusEl, countEl, tabEl, open = false, msgDirty = false, timer = 0, sending = false, formOpen = true;
    let items = [];

    const ago = (ts) => {
      const s = Math.round((ts - Date.now()) / 1000), a = Math.abs(s);
      const rtf = new Intl.RelativeTimeFormat(lang === "pa" ? "pa" : "en", { numeric: "auto" });
      if (a < 60) return rtf.format(s, "second");
      if (a < 3600) return rtf.format(Math.round(s / 60), "minute");
      if (a < 86400) return rtf.format(Math.round(s / 3600), "hour");
      return rtf.format(Math.round(s / 86400), "day");
    };

    function render() {
      listEl.textContent = "";
      if (!items.length) {
        const e = document.createElement("p"); e.className = "wp-empty"; e.textContent = t("wish.empty"); listEl.append(e); return;
      }
      for (const w of items) {
        const li = document.createElement("li"); li.className = "wp-item" + (w.pending ? " pending" : "");
        const head = document.createElement("div"); head.className = "wp-head";
        const nm = document.createElement("b"); nm.textContent = w.name;              // textContent: never HTML
        const tm = document.createElement("time"); tm.textContent = ago(w.t);
        head.append(nm, tm);
        const p = document.createElement("p"); p.textContent = w.msg;
        li.append(head, p); listEl.append(li);
      }
    }
    function setCount(n) {
      if (!countEl) return;
      countEl.hidden = !n; countEl.textContent = String(n);   // always the actual number
    }
    // remember which message is showing so it can be re-translated on a language switch
    let statusKey = "";
    function status(key, kind = "err") {
      statusKey = key || "";
      statusEl.textContent = key ? t(key) : "";
      statusEl.dataset.kind = kind;
    }

    async function load() {
      try {
        const r = await fetch(WISH_API, { headers: { accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        const data = await r.json();
        items = data.wishes || []; setCount(data.count || items.length);
        if (pop) { render(); if (statusEl.dataset.kind === "load") status(""); }
      } catch (e) {
        if (pop && open) { status("wish.err.load", "load"); if (!items.length) listEl.textContent = ""; }
      }
    }

    async function send(e) {
      e.preventDefault();
      if (sending) return;
      const name = nameEl.value.trim(), msg = msgEl.value.trim();
      if (!name) { status("wish.err.name"); nameEl.focus(); return; }
      if (!msg) { status("wish.err.msg"); msgEl.focus(); return; }
      sending = true; sendEl.disabled = true; sendEl.textContent = t("wish.sending"); status("");
      const temp = { id: "tmp" + Date.now(), name, msg, t: Date.now(), pending: true };
      items = [temp, ...items]; render(); listEl.scrollTop = 0;
      try {
        const r = await fetch(WISH_API, {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ name, msg, lang, website: pop.querySelector(".wp-hp").value }),
        });
        if (r.status === 429) throw Object.assign(new Error("rate"), { key: "wish.err.rate" });
        if (!r.ok) throw new Error(r.status);
        const data = await r.json();
        items = items.map((w) => (w === temp ? (data.wish || { ...temp, pending: false }) : w));
        setCount((parseInt(countEl.textContent, 10) || 0) + 1);
        render(); status("wish.thanks", "ok");
        // remember the name for next time, mark this device as "sent", clear and fold the form
        try { localStorage.setItem(NAME_KEY, name); localStorage.setItem(SENT_KEY, "1"); } catch (_) {}
        nameEl.value = ""; msgEl.value = ""; msgDirty = true;
        setForm(false);
      } catch (err) {
        items = items.filter((w) => w !== temp); render();
        status(err.key || "wish.err.net");
      } finally {
        sending = false; sendEl.disabled = false; sendEl.textContent = t("wish.send");
      }
    }

    function build() {
      pop = document.createElement("div");
      pop.className = "wish-pop";
      pop.setAttribute("role", "dialog");
      pop.setAttribute("aria-label", t("wish.title"));
      pop.innerHTML = `
        <div class="wp-top"><span class="wp-title" data-i18n="wish.title">${t("wish.title")}</span>
          <button class="wp-x" type="button" data-i18n-aria="close" aria-label="${t("close")}">✕</button></div>
        <ul class="wp-list" data-lenis-prevent></ul>
        <p class="wp-status" role="status" aria-live="polite"></p>
        <div class="wp-band">
          <button class="wp-tab" type="button" aria-controls="wpFormWrap" aria-expanded="true">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <div class="wp-form-wrap" id="wpFormWrap"><div class="wp-form-inner">
          <form class="wp-form" novalidate>
            <input class="wp-name" name="name" maxlength="40" autocomplete="name" enterkeyhint="next" data-i18n-ph="wish.name" placeholder="${t("wish.name")}">
            <textarea class="wp-msg" name="msg" rows="3" maxlength="400" data-i18n-ph="wish.msg" placeholder="${t("wish.msg")}"></textarea>
            <input class="wp-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="wp-row"><button class="wp-send" type="submit" data-i18n="wish.send">${t("wish.send")}</button></div>
          </form>
        </div></div>`;
      document.body.appendChild(pop);
      listEl = pop.querySelector(".wp-list"); nameEl = pop.querySelector(".wp-name"); msgEl = pop.querySelector(".wp-msg");
      sendEl = pop.querySelector(".wp-send"); statusEl = pop.querySelector(".wp-status");
      tabEl = pop.querySelector(".wp-tab");
      try { nameEl.value = localStorage.getItem(NAME_KEY) || ""; } catch (_) {}
      msgEl.value = t("wish.default");
      msgEl.addEventListener("input", () => { msgDirty = true; });
      pop.querySelector(".wp-x").addEventListener("click", () => toggle(false));
      pop.querySelector("form").addEventListener("submit", send);
      tabEl.addEventListener("click", () => setForm(!formOpen));
      // open by default — unless this phone has already sent a wish
      let sent = false;
      try { sent = localStorage.getItem(SENT_KEY) === "1"; } catch (_) {}
      setForm(!sent, { instant: true });
      render();
    }

    // fold the name/message form away (or bring it back) with the chevron tab
    function setForm(openIt, { instant = false } = {}) {
      formOpen = openIt;
      pop.classList.toggle("form-closed", !openIt);
      if (instant) { pop.classList.add("no-anim"); requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.remove("no-anim"))); }
      tabEl.setAttribute("aria-expanded", String(openIt));
      tabEl.setAttribute("aria-label", t(openIt ? "wish.form.hide" : "wish.form.show"));
      pop.querySelector(".wp-form-wrap").inert = !openIt;   // keep folded fields out of tab order
    }

    function toggle(force) {
      const next = typeof force === "boolean" ? force : !open;
      if (next === open) return;
      if (next && !pop) build();
      open = next;
      pop.classList.toggle("on", open);
      btn.setAttribute("aria-expanded", String(open));
      clearInterval(timer);
      if (open) { load(); timer = setInterval(load, 20000); }
    }

    // keep the default message in the guest's language until they edit it
    document.addEventListener("invite:lang", () => {
      if (!pop) return;
      pop.setAttribute("aria-label", t("wish.title"));
      if (!msgDirty) msgEl.value = t("wish.default");
      tabEl.setAttribute("aria-label", t(formOpen ? "wish.form.hide" : "wish.form.show"));
      if (statusKey) statusEl.textContent = t(statusKey);
      render();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) toggle(false); });
    document.addEventListener("pointerdown", (e) => {
      if (open && !pop.contains(e.target) && !btn.contains(e.target)) toggle(false);
    });

    return {
      attach(button, dock) {
        btn = button; countEl = button.querySelector(".wish-count");
        btn.addEventListener("click", () => toggle());
        load(); // fetch the count for the badge
      },
      toggle,
    };
  })();
  const WISH_CSS = `
    .wish-pop{position:fixed;z-index:95;left:max(12px,env(safe-area-inset-left));bottom:calc(max(14px,env(safe-area-inset-bottom)) + 50px);
      width:min(calc(100vw - 24px),360px);max-height:min(64svh,540px);display:flex;flex-direction:column;
      background:rgba(36,4,9,.97);border:1px solid rgba(214,175,92,.5);border-radius:18px;box-shadow:0 24px 60px -16px rgba(0,0,0,.85);
      color:#f8ecd4;font:15px/1.45 "EB Garamond","Mukta Mahee",Georgia,serif;
      opacity:0;transform:translateY(10px) scale(.96);transform-origin:12% 100%;pointer-events:none;transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1)}
    .wish-pop.on{opacity:1;transform:none;pointer-events:auto}
    html[data-lang="pa"] .wish-pop{font-family:"Mukta Mahee","Noto Sans Gurmukhi",sans-serif;font-size:14.5px}
    .wp-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 12px 9px 16px;border-bottom:1px solid rgba(214,175,92,.2)}
    .wp-title{font:500 16px/1.2 "Playfair Display","Noto Serif Gurmukhi",serif;font-style:italic;color:#f3dca0}
    html[data-lang="pa"] .wp-title{font-style:normal;font-weight:600}
    .wp-x{width:30px;height:30px;border-radius:50%;border:1px solid rgba(214,175,92,.35);background:transparent;color:#f3dca0;font:13px/1 system-ui,sans-serif;cursor:pointer;flex:none}
    .wp-list{list-style:none;margin:0;padding:4px 16px;overflow-y:auto;overscroll-behavior:contain;flex:1 1 auto;min-height:72px}
    .wp-item{padding:9px 0;border-bottom:1px dashed rgba(214,175,92,.18)}
    .wp-item:last-child{border-bottom:0}
    .wp-item.pending{opacity:.6}
    .wp-head{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
    .wp-head b{color:#f3dca0;font-weight:600;font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .wp-head time{flex:none;font:11.5px/1 system-ui,sans-serif;color:rgba(248,236,212,.5)}
    .wp-item p{margin:2px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;color:rgba(248,236,212,.9)}
    .wp-empty{margin:14px 0;text-align:center;color:rgba(248,236,212,.65);font-style:italic}
    /* chevron tab: a slim band with a small centred handle that folds the form */
    .wp-band{position:relative;height:0;border-top:1px solid rgba(214,175,92,.2);z-index:1}
    .wp-tab{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);width:46px;height:20px;padding:0;border-radius:999px;cursor:pointer;
      border:1px solid rgba(214,175,92,.55);background:#3a060c;color:#f3dca0;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.4)}
    .wp-tab svg{width:14px;height:14px;transition:transform .3s ease}
    .wish-pop.form-closed .wp-tab svg{transform:rotate(180deg)}
    .wp-tab:focus-visible{outline:2px solid #f3dca0;outline-offset:2px}
    /* fold: grid rows 1fr → 0fr animates the form's real height */
    .wp-form-wrap{display:grid;grid-template-rows:1fr;transition:grid-template-rows .32s cubic-bezier(.2,.8,.2,1)}
    .wish-pop.form-closed .wp-form-wrap{grid-template-rows:0fr}
    .wp-form-inner{overflow:hidden;min-height:0;background:rgba(0,0,0,.18);border-radius:0 0 18px 18px}
    .wish-pop.form-closed .wp-form-inner{min-height:12px}
    .wish-pop.no-anim .wp-form-wrap,.wish-pop.no-anim .wp-tab svg{transition:none}
    .wp-form{display:grid;gap:7px;padding:16px 12px 12px}
    .wp-form input,.wp-form textarea{width:100%;font-family:inherit;font-size:16px;line-height:1.35;color:#f8ecd4;background:rgba(0,0,0,.25);border:1px solid rgba(214,175,92,.35);border-radius:10px;padding:8px 10px;resize:none}
    .wp-form input:focus,.wp-form textarea:focus{outline:none;border-color:#f3dca0;box-shadow:0 0 0 2px rgba(243,220,160,.18)}
    .wp-form textarea{min-height:64px;max-height:120px}
    .wp-hp{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;opacity:0!important}
    .wp-row{display:flex;justify-content:flex-end}
    .wp-status{margin:0;padding:0 16px 10px;font:12.5px/1.35 system-ui,sans-serif;color:#ffb3c0}
    .wp-status:empty{display:none}
    .wp-status[data-kind="ok"]{color:#b8e6a8}
    @media (max-width:359px){.wish-btn{padding:0 9px;gap:5px;font-size:12px}.invite-dock,.dock-right{gap:6px}.lang-toggle{width:76px}}
    .wp-send{flex:none;border:0;border-radius:999px;padding:9px 20px;background:#d6af5c;color:#2a0408;font:700 14px/1 system-ui,sans-serif;letter-spacing:.03em;cursor:pointer}
    html[data-lang="pa"] .wp-send{font-family:"Noto Sans Gurmukhi",sans-serif}
    .wp-send:disabled{opacity:.6;cursor:default}
    @media (prefers-reduced-motion:reduce){.wish-pop{transition:none}}
  `;

  /* ---------- Countdown ---------- */
  const TARGET = new Date("2027-01-18T12:00:00+05:30"); // Anand Karaj
  function countdown(cb) {
    const tick = () => {
      let diff = Math.max(0, TARGET - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      cb({ d, h, m, s, done: TARGET - Date.now() <= 0 });
    };
    tick();
    return setInterval(tick, 1000);
  }

  /* ---------- Smooth scroll (Lenis + GSAP ScrollTrigger) ---------- */
  function reduceMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  let lenis = null;
  function smoothScroll() {
    if (reduceMotion() || !window.Lenis) return null;
    lenis = new window.Lenis({ lerp: 0.085, wheelMultiplier: 0.9, smoothWheel: true });
    if (window.gsap && window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    lenis.stop();
    return lenis;
  }
  function lockScroll(lock) {
    document.documentElement.classList.toggle("scroll-locked", lock);
    if (lenis) lock ? lenis.stop() : lenis.start();
  }

  // inject dock css, warm fonts and audio
  const style = document.createElement("style");
  style.textContent = DOCK_CSS + VIEWER_CSS + WISH_CSS + "html.scroll-locked,html.scroll-locked body{overflow:hidden;height:100%}";
  document.head.appendChild(style);
  preloadGurmukhiFonts();
  if (document.readyState === "complete") music.warm(); else addEventListener("load", () => music.warm(), { once: true });

  window.Invite = {
    EVENTS, VENUES, STR, TRACKS, PHOTOS, t, music, viewer, countdown, smoothScroll, lockScroll, reduceMotion, mountDock,
    get lang() { return lang; },
    setLang: applyLang,
    parts, MONTHS, DAYS,
    get lenis() { return lenis; },
  };
})();
