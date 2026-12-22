const memories = [
  { src: "asdfgh.jpeg", alt: "A bouquet of cheerful yellow and white flowers", caption: "A little sunshine, delivered in petals" },
  { src: "f fv v.jpeg", alt: "Flowers, a cake, and a candle on a special evening", caption: "The sweetest kind of celebration" },
  { src: "fvd.jpeg", alt: "A concert crowd beneath a night sky", caption: "Singing along under the lights" },
  { src: "ghjbkjndslvnbnfmmkjn.jpeg", alt: "A proud personal milestone", caption: "A moment worth being proud of" },
  { src: "ljknlnjlkml.jpeg", alt: "A warm little toast with two glasses", caption: "A toast to the little things" },
  { src: "sdf.jpeg", alt: "A relaxed, candid moment at home", caption: "My favourite kind of ordinary" },
  { src: "sdfg.jpeg", alt: "A cozy evening with flowers and a thoughtful gift", caption: "A night wrapped up in love" },
  { src: "sun.jpeg", alt: "A dressed-up, joyful moment", caption: "You make every room brighter" },
  { src: "WhatsApp Image 2026-12-22 at 8.54.02 PM.jpeg", alt: "A concert-night selfie together", caption: "My favourite concert buddy" },
  { src: "WhatsApp Image 2026-12-22 at 8.56.10 PM.jpeg", alt: "A bright pink lily in bloom", caption: "A flower for my favourite flower" },
  { src: "WhatsApp Image 2026-12-22 at 8.59.18 PM.jpeg", alt: "A sunny outdoor portrait", caption: "A little sunshine, just being you" },
  { src: "WhatsApp Image 2026-12-22 at 9.01.48 PM.jpeg", alt: "A quiet, sunlit view beneath the trees", caption: "Slow moments, saved forever" },
];

const apologies = [
  "All my mistakes hurt you, and I'm sorry.",
  "Because my words made you sad, I'm sorry.",
  "Crying because of me—you never deserved that.",
  "Didn't understand your feelings in time, and I'm sorry.",
  "Every time I made you feel ignored, I'm sorry.",
  "For my rude behavior, I'm truly sorry.",
  "Getting angry over small things was wrong—I'm sorry.",
  "Hurting your heart was never my intention. I'm sorry.",
  "I'm sorry from the bottom of my heart.",
  "Just give me one chance to make things right.",
  "Keeping you waiting, confused, and hurt—I'm sorry.",
  "Lost my ability to think of anything apart from your good in L.",
  "Mistakes were mine; please forgive me.",
  "Never wanted to make you cry.",
  "Only you matter to me. I love you, and I'm sorry.",
  "Promise I'll work on my anger and not repeat this.",
  "Quietly, I know I was wrong. Still, I'm sorry.",
  "Really sorry for every tear you shed because of me.",
  "Sorry for everything—truly, deeply sorry.",
  "Trust me one last time. I can do better.",
  "Understanding you less was my fault, and I'm sorry.",
  "Very sorry for what I did before. I should have respected you more.",
  "Without you, everything feels incomplete.",
  "Excuse me—can I ask for one more chance?",
  "You're too precious to lose. I love you.",
  "Zero excuses. I was wrong, and I'm sorry.",
];

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const memoryGrid = document.querySelector("#memory-grid");
const alphabetGrid = document.querySelector("#alphabet-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxLoveNote = document.querySelector(".lightbox-love-note");
let activePhoto = 0;
let lastFocusedElement = null;
let lastPhotoTrigger = null;

memories.forEach((memory, index) => {
  const button = document.createElement("button");
  button.className = "memory-item";
  button.type = "button";
  button.setAttribute("aria-label", `View photo ${index + 1}: ${memory.caption}`);
  const image = document.createElement("img");
  image.src = memory.src;
  image.alt = memory.alt;
  image.loading = "lazy";
  image.decoding = "async";
  const caption = document.createElement("span");
  caption.className = "memory-caption";
  caption.textContent = memory.caption;
  button.append(image, caption);
  button.addEventListener("click", () => openPhoto(index));
  memoryGrid.append(button);
});

apologies.forEach((message, index) => {
  const card = document.createElement("article");
  card.className = "alphabet-card";
  const letter = document.createElement("span");
  letter.className = "alphabet-letter";
  letter.setAttribute("aria-hidden", "true");
  const glyph = document.createElement("span");
  glyph.className = "alphabet-glyph";
  glyph.textContent = alphabet[index];
  letter.append(glyph);
  const text = document.createElement("p");
  text.className = "alphabet-message";
  text.textContent = message;
  card.append(letter, text);
  alphabetGrid.append(card);
});

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const alphabetCards = [...alphabetGrid.querySelectorAll(".alphabet-card")];
  document.body.classList.add("alphabet-motion-ready");

  const revealCard = (card, index) => {
    card.style.setProperty("--reveal-delay", `${(index % 9) * 55}ms`);
    card.style.setProperty("--light-delay", `${index * 190}ms`);
    card.classList.add("is-visible", "is-entering");
    card.addEventListener("animationend", (event) => {
      if (event.target === card && event.animationName === "alphabet-card-arrive") {
        card.classList.remove("is-entering");
      }
    }, { once: true });
  };

  if ("IntersectionObserver" in window) {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealCard(entry.target, alphabetCards.indexOf(entry.target));
        cardObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    alphabetCards.forEach((card) => cardObserver.observe(card));
  } else {
    alphabetCards.forEach(revealCard);
  }
}

function openPhoto(index) {
  lastPhotoTrigger = document.activeElement;
  activePhoto = index;
  const photo = memories[activePhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
  revealLoveNote();
  lightbox.hidden = false;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("photo-viewer-open");
  document.querySelector(".lightbox-close").focus();
}

function closePhotoViewer() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.hidden = true;
  document.body.classList.remove("photo-viewer-open");
  lastPhotoTrigger?.focus();
}

function revealLoveNote() {
  lightboxLoveNote.classList.remove("is-revealing");
  void lightboxLoveNote.offsetWidth;
  lightboxLoveNote.classList.add("is-revealing");
}

function movePhoto(direction) {
  activePhoto = (activePhoto + direction + memories.length) % memories.length;
  const photo = memories[activePhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
  revealLoveNote();
}

document.querySelector(".lightbox-close").addEventListener("click", closePhotoViewer);
document.querySelector(".lightbox-prev").addEventListener("click", () => movePhoto(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => movePhoto(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closePhotoViewer();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;
  if (event.key === "ArrowLeft") movePhoto(-1);
  if (event.key === "ArrowRight") movePhoto(1);
  if (event.key === "Escape") closePhotoViewer();
});

const surpriseDialog = document.querySelector("#surprise-dialog");
const confettiLayer = document.querySelector(".confetti");
const surpriseVideo = document.querySelector("#surprise-video");
const surpriseButton = document.querySelector("#surprise-button");
function closeSurpriseDialog() {
  surpriseDialog.classList.remove("is-open");
  surpriseDialog.setAttribute("aria-hidden", "true");
  surpriseDialog.hidden = true;
  document.body.classList.remove("modal-scroll-lock");
  surpriseVideo.src = "about:blank";
  lastFocusedElement?.focus();
}

surpriseButton.addEventListener("click", () => {
  lastFocusedElement = document.activeElement;
  surpriseVideo.src = surpriseVideo.dataset.src;
  surpriseDialog.hidden = false;
  surpriseDialog.classList.add("is-open");
  surpriseDialog.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-scroll-lock");
  document.querySelector(".dialog-close").focus();
  confettiLayer.replaceChildren();
  const confettiMarks = ["✿", "♡", "✧", "·"];
  for (let index = 0; index < 27; index += 1) {
    const piece = document.createElement("span");
    piece.textContent = confettiMarks[index % confettiMarks.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    piece.style.animationDelay = `${Math.random() * 1.4}s`;
    piece.style.fontSize = `${12 + Math.random() * 12}px`;
    confettiLayer.append(piece);
  }
});
document.querySelector(".dialog-close").addEventListener("click", closeSurpriseDialog);
document.querySelector(".dialog-done").addEventListener("click", closeSurpriseDialog);
document.addEventListener("click", (event) => {
  if (
    surpriseDialog.classList.contains("is-open") &&
    event.target !== surpriseButton &&
    !surpriseDialog.contains(event.target)
  ) {
    closeSurpriseDialog();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && surpriseDialog.classList.contains("is-open")) {
    closeSurpriseDialog();
  }
});