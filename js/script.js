"use strict";

// Edit wedding details, ceremony moments, photos, and music here.
const WEDDING = {
  brideName: "Maly",
  groomName: "Vannet",
  brideParents: "",
  groomParents: "",
  weddingDate: "2026-12-28T17:00:00+07:00",
  weddingTime: "5:00 PM",
  venue: "Bride’s family home",
  venueKm: "គេហដ្ឋានកូនក្រមុំ",
  address: "Please see the printed invitation’s location card for the route.",
  addressKm: "សូមមើលកាតទីតាំងក្នុងប័ណ្ណអញ្ជើញ ដើម្បីស្វែងរកផ្លូវ។",
  googleMapsUrl: "",
  mapCenter: { latitude: 11.5564, longitude: 104.9282 },
  mapZoom: 12,
  mapIsApproximate: true,
  backgroundMusic: "assets/music/wedding-music.mp3",
  schedule: [
    {
      day: "day1",
      time: "3:00 PM",
      timeKm: "០៣:០០ រសៀល",
      icon: "❧",
      title: "Buddhist blessing ceremony",
      titleKm: "ពិធីសែនក្រុងពាលី",
      khmer: "ពិធីសែនក្រុងពាលី",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day1",
      time: "4:30 PM",
      timeKm: "០៤:៣០ រសៀល",
      icon: "☼",
      title: "Monk blessing and Paritta chanting",
      titleKm: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត",
      khmer: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day1",
      time: "5:00 PM",
      timeKm: "០៥:០០ ល្ងាច",
      icon: "❀",
      title: "Offering of Khan Slak",
      titleKm: "ពិធីជាវខាន់ស្លា",
      khmer: "ពិធីជាវខាន់ស្លា",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day1",
      time: "6:00 PM",
      timeKm: "០៦:០០ ល្ងាច",
      icon: "♡",
      title: "Guest reception and evening dinner",
      titleKm: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច",
      khmer: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារពេលល្ងាច",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "6:30 AM",
      timeKm: "០៦:៣០ ព្រឹក",
      icon: "❦",
      title: "Guest gathering and procession preparation",
      titleKm: "ជួបជុំភ្ញៀវកិត្តិយស និងរៀបចំពិធីហែជំនូន",
      khmer: "ជួបជុំភ្ញៀវកិត្តិយស និងរៀបចំពិធីហែជំនូន",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "7:00 AM",
      timeKm: "០៧:០០ ព្រឹក",
      icon: "❧",
      title: "Dowry procession",
      titleKm: "ពិធីហែជំនូនចូលរោងជ័យ",
      khmer: "ពិធីហែជំនូនចូលរោងជ័យ",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "7:30 AM",
      timeKm: "០៧:៣០ ព្រឹក",
      icon: "☼",
      title: "Tea and betel ceremony",
      titleKm: "ពិធីចៅមហានិយាយជើងការ និងរាប់ផ្លែឈើ",
      khmer: "ពិធីចៅមហានិយាយជើងការ និងរាប់ផ្លែឈើ",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "9:00 AM",
      timeKm: "០៩:០០ ព្រឹក",
      icon: "✂",
      title: "Hair cutting ceremony",
      titleKm: "ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស និងកូនស្រី",
      khmer: "ពិធីកាត់សក់បង្កក់សិរី កូនប្រុស និងកូនស្រី",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "10:30 AM",
      timeKm: "១០:៣០ ព្រឹក",
      icon: "❀",
      title: "Blessing, spinning, and tying the wrists",
      titleKm: "ពិធីសំពះផ្ទឹម បង្វិលពពិល និងគួចចំណងដៃ",
      khmer: "ពិធីសំពះផ្ទឹម បង្វិលពពិល និងគួចចំណងដៃ",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "12:00 PM",
      timeKm: "១២:០០ ថ្ងៃត្រង់",
      icon: "❦",
      title: "Guest reception and lunch",
      titleKm: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់",
      khmer: "អញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់",
      description: "",
      descriptionKm: ""
    },
    {
      day: "day2",
      time: "5:00 PM",
      timeKm: "០៥:០០ ល្ងាច",
      icon: "♡",
      title: "Guest reception and evening dinner",
      titleKm: "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស និងអញ្ជើញពិសាអាហារពេលល្ងាច",
      khmer: "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស និងអញ្ជើញពិសាអាហារពេលល្ងាច",
      description: "",
      descriptionKm: ""
    }
  ],
  gallery: [
    { src: "assets/images/couple.jpg", orientation: "landscape", alt: "Vannet and Maly sharing a quiet moment", altKm: "រូបថតកូនកំលោះ និងកូនក្រមុំជាមួយគ្នា" },
    { src: "assets/images/portraits/bride.jpg", orientation: "portrait", alt: "Maly in her wedding dress", altKm: "កូនក្រមុំក្នុងសម្លៀកបំពាក់មង្គលការ" },
    { src: "assets/images/portraits/groom.jpg", orientation: "portrait", alt: "Vannet in his wedding suit", altKm: "កូនកំលោះក្នុងឈុតមង្គលការ" },
    { src: "assets/images/gallery/moment-1.jpg", orientation: "portrait", alt: "Vannet and Maly together among flowers", altKm: "គូស្វាមីភរិយាជាមួយផ្កា" },
    { src: "assets/images/gallery/moment-2.jpg", orientation: "portrait", alt: "A tender moment from the couple’s portrait session", altKm: "អនុស្សាវរីយ៍ដ៏ផ្អែមល្ហែមរបស់គូស្វាមីភរិយា" },
    { src: "assets/images/gallery/moment-3.jpg", orientation: "landscape", alt: "The couple celebrating their love", altKm: "រូបថតអបអរសាទររបស់គូស្វាមីភរិយា" }
  ]
};

const page = document.body;
page.classList.add("js-ready", "invitation-locked");

const cover = document.getElementById("opening-cover");
const coverFrame = document.getElementById("cover-frame");
const scrollProgress = document.getElementById("scroll-progress");
const openButton = document.getElementById("open-invitation");
const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const nav = document.getElementById("site-nav");
const menuButton = document.getElementById("menu-toggle");
const languageButton = document.getElementById("language-toggle");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCount = document.getElementById("lightbox-count");
let currentLanguage = "en";
let currentPhoto = 0;
let lastGalleryButton = null;
let musicAvailable = false;
let revealObserver = null;
let progressFrame = 0;

const KHMER_DIGITS = "០១២៣៤៥៦៧៨៩";
const KHMER_WEEKDAYS = ["អាទិត្យ", "ចន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"];
const KHMER_MONTHS = ["មករា", "កុម្ភៈ", "មីនា", "មេសា", "ឧសភា", "មិថុនា", "កក្កដា", "សីហា", "កញ្ញា", "តុលា", "វិច្ឆិកា", "ធ្នូ"];

function toKhmerDigits(value) {
  return String(value).replace(/\d/g, (digit) => KHMER_DIGITS[Number(digit)]);
}

function capitalizeInitial(name) {
  return name.replace(/^(\s*)(.)/u, (match, whitespace, initial) =>
    `${whitespace}${initial.toLocaleUpperCase()}`);
}

function formatLocalizedTime(time) {
  if (currentLanguage !== "km") return time;
  const match = /^(\d{1,2}:\d{2})\s*(AM|PM)$/i.exec(time);
  if (!match) return toKhmerDigits(time);
  const hour = Number(match[1].split(":")[0]);
  const period = match[2].toUpperCase();
  const label = period === "AM"
    ? hour === 12 ? "អធ្រាត្រ" : "ព្រឹក"
    : hour === 12 ? "ថ្ងៃត្រង់" : "ល្ងាច";
  return `${toKhmerDigits(match[1])} ${label}`;
}

function formatWeddingDate(options) {
  if (currentLanguage === "km") {
    const [year, month, day] = WEDDING.weddingDate.slice(0, 10).split("-").map(Number);
    const weekday = `ថ្ងៃ${KHMER_WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]}`;
    if (options.weekday && options.day) {
      return `${weekday} ទី${toKhmerDigits(day)} ខែ${KHMER_MONTHS[month - 1]} ឆ្នាំ${toKhmerDigits(year)}`;
    }
    return weekday;
  }

  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Phnom_Penh",
    ...options
  }).format(new Date(WEDDING.weddingDate));
}

function formatTime(date) {
  return new Intl.DateTimeFormat(currentLanguage === "km" ? "km-KH" : "en-GB", {
    timeZone: "Asia/Phnom_Penh",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(date);
}

function renderWeddingDetails() {
  const dateLong = formatWeddingDate({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const dateDay = formatWeddingDate({ weekday: "long" });
  const displayedTime = formatLocalizedTime(WEDDING.weddingTime || formatTime(new Date(WEDDING.weddingDate)));
  const brideName = capitalizeInitial(WEDDING.brideName);
  const groomName = capitalizeInitial(WEDDING.groomName);

  document.querySelectorAll('[data-bind="brideName"]').forEach((element) => { element.textContent = brideName; });
  document.querySelectorAll('[data-bind="groomName"]').forEach((element) => { element.textContent = groomName; });
  document.querySelectorAll('[data-bind="brideParents"]').forEach((element) => {
    element.textContent = WEDDING.brideParents;
    element.hidden = !WEDDING.brideParents;
  });
  document.querySelectorAll('[data-bind="groomParents"]').forEach((element) => {
    element.textContent = WEDDING.groomParents;
    element.hidden = !WEDDING.groomParents;
  });
  document.querySelectorAll('[data-bind="dateLong"]').forEach((element) => { element.textContent = dateLong; });
  document.querySelectorAll('[data-bind="dateDay"]').forEach((element) => { element.textContent = dateDay; });
  document.querySelectorAll('[data-bind="time"]').forEach((element) => { element.textContent = displayedTime; });
  const venue = currentLanguage === "km" ? WEDDING.venueKm || WEDDING.venue : WEDDING.venue;
  const address = currentLanguage === "km" ? WEDDING.addressKm || WEDDING.address : WEDDING.address;
  document.querySelectorAll('[data-bind="venue"]').forEach((element) => { element.textContent = venue; });
  document.querySelectorAll('[data-bind="address"]').forEach((element) => { element.textContent = address; });
  document.querySelector(".location-hint").textContent = WEDDING.mapIsApproximate
    ? currentLanguage === "km"
      ? "នេះជាផែនទីទិដ្ឋភាពទូទៅនៃរាជធានីភ្នំពេញ។ ទីតាំងពិធីពិតប្រាកដមិនទាន់បានដាក់សញ្ញាសម្គាល់នៅឡើយទេ។"
      : "This is a Phnom Penh city overview. The family’s exact wedding location has not been pinned yet."
    : currentLanguage === "km"
      ? "សញ្ញាសម្គាល់លើផែនទីបង្ហាញពីទីតាំងពិធីមង្គលការ។"
      : "The map pin marks the wedding location.";
  document.title = `${brideName} & ${groomName} — Wedding Invitation`;
  document.querySelector('meta[name="description"]').content =
    `A Khmer wedding invitation for ${brideName} and ${groomName}, ${dateLong}.`;

  const directions = document.getElementById("directions-link");
  const mapLatitude = WEDDING.mapCenter.latitude;
  const mapLongitude = WEDDING.mapCenter.longitude;
  const mapSpan = 0.06 * Math.pow(2, 12 - WEDDING.mapZoom);
  const mapBounds = [
    mapLongitude - mapSpan,
    mapLatitude - mapSpan,
    mapLongitude + mapSpan,
    mapLatitude + mapSpan
  ].join(",");
  const marker = WEDDING.mapIsApproximate ? "" : `&marker=${mapLatitude},${mapLongitude}`;
  const mapFrame = document.getElementById("wedding-map");
  const mapSource = `https://www.openstreetmap.org/export/embed.html?bbox=${mapBounds}&layer=mapnik${marker}`;
  if (mapFrame.getAttribute("src") !== mapSource) mapFrame.src = mapSource;
  mapFrame.title = currentLanguage === "km"
    ? WEDDING.mapIsApproximate
      ? "ផែនទីទិដ្ឋភាពទូទៅនៃរាជធានីភ្នំពេញ"
      : `ផែនទីទីតាំង ${venue}, ${address}`
    : WEDDING.mapIsApproximate
      ? "Approximate city overview of Phnom Penh, Cambodia"
      : `Map of ${venue}, ${address}`;
  directions.href = WEDDING.googleMapsUrl ||
    `https://www.openstreetmap.org/?mlat=${mapLatitude}&mlon=${mapLongitude}#map=${WEDDING.mapZoom}/${mapLatitude}/${mapLongitude}`;
  directions.hidden = false;
  document.getElementById("directions-label").textContent = currentLanguage === "km"
    ? WEDDING.googleMapsUrl ? "មើលផ្លូវ" : "មើលផែនទី"
    : WEDDING.googleMapsUrl ? "Get directions" : "Explore map";
  directions.setAttribute("aria-label", currentLanguage === "km"
    ? WEDDING.googleMapsUrl ? "បើកផែនទីសម្រាប់មើលផ្លូវ" : "បើកផែនទីទិដ្ឋភាពទូទៅនៃរាជធានីភ្នំពេញ"
    : WEDDING.googleMapsUrl ? "Open directions to the wedding venue" : "Explore the Phnom Penh city map");
}

function renderSchedule() {
  const list = document.getElementById("schedule-list");
  const elements = [];
  let previousDay = "";
  let dayEventIndex = 0;

  WEDDING.schedule.forEach((event) => {
    if (event.day !== previousDay) {
      previousDay = event.day;
      dayEventIndex = 0;
      const dayHeader = document.createElement("li");
      dayHeader.className = "timeline-day reveal";
      const dayTitle = document.createElement("span");
      dayTitle.className = "timeline-day-title";
      dayTitle.textContent = currentLanguage === "km"
        ? event.day === "day1"
          ? "ថ្ងៃទី១ — ថ្ងៃអាទិត្យ ទី២៧ ខែធ្នូ ឆ្នាំ២០២៦"
          : "ថ្ងៃទី២ — ថ្ងៃចន្ទ ទី២៨ ខែធ្នូ ឆ្នាំ២០២៦"
        : event.day === "day1"
          ? "Day 1 – Sunday, 27 December 2026"
          : "Day 2 – Monday, 28 December 2026";
      dayHeader.append(dayTitle);
      elements.push(dayHeader);
    }

    const item = document.createElement("li");
    item.className = `timeline-item timeline-item--${dayEventIndex % 2 === 0 ? "left" : "right"} reveal`;
    dayEventIndex += 1;

    const icon = document.createElement("span");
    icon.className = "timeline-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = event.icon;

    const copy = document.createElement("div");
    copy.className = "timeline-copy";
    const time = document.createElement("span");
    time.className = "timeline-time";
    time.textContent = currentLanguage === "km" ? event.timeKm || formatLocalizedTime(event.time) : event.time;
    const title = document.createElement("h3");
    title.textContent = currentLanguage === "km" ? event.titleKm || event.khmer || event.title : event.title;
    const khmer = document.createElement("span");
    khmer.className = "timeline-khmer";
    khmer.lang = "km";
    khmer.textContent = event.khmer;
    copy.append(time, title);
    if (currentLanguage === "km" && event.khmer && event.khmer !== title.textContent) copy.append(khmer);
    const descriptionText = currentLanguage === "km" ? event.descriptionKm : event.description;
    if (descriptionText) {
      const description = document.createElement("p");
      description.textContent = descriptionText;
      copy.append(description);
    }
    item.append(icon, copy);
    elements.push(item);
  });

  list.replaceChildren(...elements);
  if (revealObserver) {
    list.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  }
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  grid.replaceChildren(...WEDDING.gallery.map((photo, index) => {
    const button = document.createElement("button");
    button.className = "gallery-item is-loading reveal";
    button.type = "button";
    button.dataset.orientation = photo.orientation;
    const alt = currentLanguage === "km" ? photo.altKm || photo.alt : photo.alt;
    button.setAttribute("aria-label", `Open photo ${index + 1}: ${alt}`);
    button.dataset.photoIndex = String(index);

    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = alt;
    image.loading = "lazy";
    image.decoding = "async";

    const markLoaded = () => {
      button.classList.remove("is-loading");
      button.classList.add("is-loaded");
    };
    const markError = () => {
      button.classList.remove("is-loading");
      button.classList.add("is-error");
    };
    image.addEventListener("load", markLoaded, { once: true });
    image.addEventListener("error", markError, { once: true });

    const caption = document.createElement("span");
    caption.className = "gallery-index";
    caption.setAttribute("aria-hidden", "true");
    caption.textContent = `${String(index + 1).padStart(2, "0")} / ${String(WEDDING.gallery.length).padStart(2, "0")}`;
    button.append(image, caption);

    if (image.complete) {
      if (image.naturalWidth > 0) markLoaded();
      else markError();
    }
    return button;
  }));
  if (revealObserver) {
    grid.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  }
}

function updateLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-km]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageButton.setAttribute("aria-label", language === "en" ? "Switch to Khmer" : "Switch to English");
  renderWeddingDetails();
  renderSchedule();
  renderGallery();
}

function updateCountdown() {
  const remaining = new Date(WEDDING.weddingDate).getTime() - Date.now();
  const units = {
    days: document.getElementById("count-days"),
    hours: document.getElementById("count-hours"),
    minutes: document.getElementById("count-minutes"),
    seconds: document.getElementById("count-seconds")
  };
  const message = document.getElementById("countdown-message");

  if (remaining <= 0) {
    Object.values(units).forEach((element) => {
      element.textContent = currentLanguage === "km" ? toKhmerDigits("00") : "00";
    });
    message.textContent = currentLanguage === "km" ? "ថ្ងៃដ៏រីករាយរបស់យើងបានមកដល់ហើយ!" : "The celebration is here!";
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  const countdownValue = (value, length) => {
    const padded = String(value).padStart(length, "0");
    return currentLanguage === "km" ? toKhmerDigits(padded) : padded;
  };
  units.days.textContent = countdownValue(Math.floor(seconds / 86400), 3);
  units.hours.textContent = countdownValue(Math.floor((seconds % 86400) / 3600), 2);
  units.minutes.textContent = countdownValue(Math.floor((seconds % 3600) / 60), 2);
  units.seconds.textContent = countdownValue(seconds % 60, 2);
  message.textContent = "";
}

function updateScrollProgress() {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    progressFrame = 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
  });
}

function revealElement(element) {
  const siblings = Array.from(element.parentElement.children)
    .filter((sibling) => sibling.classList.contains("reveal"));
  const index = Math.max(0, siblings.indexOf(element));
  element.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 85}ms`);
  element.classList.add("is-visible");
  const timeline = element.closest(".timeline");
  if (timeline) timeline.classList.add("is-visible");
}

function showPhoto(index) {
  currentPhoto = (index + WEDDING.gallery.length) % WEDDING.gallery.length;
  const photo = WEDDING.gallery[currentPhoto];
  lightboxImage.src = photo.src;
  const alt = currentLanguage === "km" ? photo.altKm || photo.alt : photo.alt;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = alt;
  lightboxCount.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(WEDDING.gallery.length).padStart(2, "0")}`;
}

function openLightbox(index, trigger) {
  lastGalleryButton = trigger;
  showPhoto(index);
  lightbox.showModal();
  page.classList.add("is-lightbox-open");
  document.getElementById("lightbox-close").focus();
}

function closeLightbox() {
  if (lightbox.open) lightbox.close();
}

async function playWeddingMusic() {
  if (!musicAvailable) {
    musicLabel.textContent = currentLanguage === "km" ? "បន្ថែមឯកសារតន្ត្រី" : "Add a music file";
    return;
  }

  try {
    await music.play();
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pause wedding music");
    musicLabel.textContent = currentLanguage === "km" ? "ផ្អាកតន្ត្រី" : "Pause music";
  } catch (error) {
    musicButton.setAttribute("aria-pressed", "false");
    musicLabel.textContent = currentLanguage === "km" ? "ចាក់មិនបានទេ" : "Music unavailable";
    console.warn("Wedding music could not be played:", error);
  }
}

function pauseWeddingMusic() {
  music.pause();
  musicButton.setAttribute("aria-pressed", "false");
  musicButton.setAttribute("aria-label", "Play wedding music");
  musicLabel.textContent = currentLanguage === "km" ? "ចាក់តន្ត្រី" : "Play music";
}

renderWeddingDetails();
renderSchedule();
renderGallery();
showPhoto(0);
updateCountdown();
updateScrollProgress();
window.setInterval(updateCountdown, 1000);
window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);

if (WEDDING.backgroundMusic) {
  music.src = WEDDING.backgroundMusic;
  music.addEventListener("canplay", () => { musicAvailable = true; }, { once: true });
  music.addEventListener("error", () => {
    musicAvailable = false;
    musicLabel.textContent = currentLanguage === "km" ? "បន្ថែមឯកសារតន្ត្រី" : "Add a music file";
  }, { once: true });
}

// Subtle depth parallax on desktop pointer movement over the Khmer cover.
if (cover && window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
  cover.addEventListener("pointermove", (event) => {
    if (cover.hidden || cover.classList.contains("is-opening")) return;
    const x = (event.clientX / window.innerWidth - 0.5) * -14;
    const y = (event.clientY / window.innerHeight - 0.5) * -10;
    cover.style.setProperty("--parallax-x", `${x.toFixed(1)}px`);
    cover.style.setProperty("--parallax-y", `${y.toFixed(1)}px`);
  }, { passive: true });
}

openButton.addEventListener("click", () => {
  cover.classList.add("is-opening");
  playWeddingMusic();
  window.setTimeout(() => {
    cover.hidden = true;
    page.classList.remove("invitation-locked");
    page.classList.add("invitation-revealed");
    updateScrollProgress();
  }, 1120);
});

languageButton.addEventListener("click", () => {
  updateLanguage(currentLanguage === "en" ? "km" : "en");
});

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  nav.classList.toggle("is-open", !isExpanded);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

document.getElementById("gallery-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (button) openLightbox(Number(button.dataset.photoIndex), button);
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", () => { showPhoto(currentPhoto - 1); });
document.getElementById("lightbox-next").addEventListener("click", () => { showPhoto(currentPhoto + 1); });
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightbox.addEventListener("close", () => {
  page.classList.remove("is-lightbox-open");
  if (lastGalleryButton) lastGalleryButton.focus();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
});

musicButton.addEventListener("click", () => {
  if (music.paused) {
    playWeddingMusic();
  } else {
    pauseWeddingMusic();
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach(revealElement);
}
