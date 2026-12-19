/* ===== THE TOURIST SPOTS =====
   "img" must match a file name inside your "images" folder.
   If your file names are different, change them here. */
var places = [
  {
    name: "Basco Lighthouse",
    town: "Basco, Batanes",
    img: "images/basco-lighthouse.jpg",
    desc: "Basco Lighthouse stands on the Naidi Hills, a short hike from the Port of Basco. From the top deck you can see much of Batan Island, including Mount Iraya. On a clear day you can even see Sabtang and Itbayat islands."
  },
  {
    name: "Vayang Rolling Hills",
    town: "Basco, Batanes",
    img: "images/vayang-rolling-hills.jpg",
    desc: "Vayang Rolling Hills, also called Vayang Ranch, is a wide green place that looks out over the deep blue sea. It is a calm spot to rest, watch the clouds, and enjoy the cool sea breeze while cows roam nearby."
  },
  {
    name: "Marlboro Country",
    town: "Mahatao, Batanes",
    img: "images/marlboro-country.jpg",
    desc: "Locally called Racuh a Payaman, this is a big pasture where cows and carabaos graze freely. Its green rolling hills look like the land in an old cigarette ad, which is how it got its name. From here you can see Mount Iraya and the Pacific Ocean."
  },
  {
    name: "House of Dakay",
    town: "Ivana, Batanes",
    img: "images/house-of-dakay.jpg",
    desc: "Built in 1887, the House of Dakay is one of the oldest stone houses in Batanes. Its thick stone walls and cogon grass roof show the Ivatan way of building, and it has stood through many storms and earthquakes. The Estrella family still owns it."
  },
  {
    name: "Honesty Coffee Shop",
    town: "Ivana, Batanes",
    img: "images/honesty-coffee-shop.jpg",
    desc: "This little shop near the port has no cashier. You take your coffee or snacks, write them in the logbook, and pay the total yourself. It runs on trust, and it is a favorite stop for people going to or coming from Sabtang Island."
  },
  {
    name: "Chavayan Village",
    town: "Sabtang, Batanes",
    img: "images/chavayan-village.jpg",
    desc: "Chavayan is a small village on Sabtang Island, the southernmost community in Batanes. It is known for its old stone houses with cogon grass roofs, some more than 100 years old. You can also see weavers make the vakul, a traditional head cover, and visit the small St. Rose of Lima chapel by the sea."
  }
];

/* ===== PAGE PARTS ===== */
var gallery   = document.getElementById("gallery");
var stories   = document.getElementById("stories");
var bigPhoto  = document.getElementById("bigPhoto");
var caption   = document.getElementById("photoCaption");
var info      = document.getElementById("info");
var placeName = document.getElementById("placeName");
var placeTown = document.getElementById("placeTown");
var placeDesc = document.getElementById("placeDesc");

var current = -1; // -1 means "showing all photos"

/* If a picture file is not found, show a sample picture instead */
function backupPicture(img, index) {
  img.addEventListener("error", function () {
    if (img.dataset.failed) return;
    img.dataset.failed = "yes";
    img.src = "https://picsum.photos/seed/spot" + (index + 1) + "/900/600";
  });
}

/* ===== BUILD THE POLAROIDS AND ROUND PICTURES ===== */
places.forEach(function (place, i) {
  // polaroid
  var polaroid = document.createElement("div");
  polaroid.className = "polaroid";
  polaroid.innerHTML =
    '<img src="' + place.img + '" alt="' + place.name + '">' +
    "<p>" + place.name + "</p>";
  polaroid.addEventListener("click", function () { showPlace(i); });
  backupPicture(polaroid.querySelector("img"), i);
  gallery.appendChild(polaroid);

  // round picture
  var story = document.createElement("div");
  story.className = "story";
  story.innerHTML =
    '<img src="' + place.img + '" alt="' + place.name + '">' +
    "<p>" + place.name + "</p>";
  story.addEventListener("click", function () { showPlace(i); });
  backupPicture(story.querySelector("img"), i);
  stories.appendChild(story);
});

/* backup picture for the big photo (uses the place that is open now) */
bigPhoto.addEventListener("error", function () {
  if (current === -1 || bigPhoto.dataset.failed === String(current)) return;
  bigPhoto.dataset.failed = String(current);
  bigPhoto.src = "https://picsum.photos/seed/spot" + (current + 1) + "/900/600";
});

/* ===== SHOW THE POSTCARD FADE AGAIN ===== */
function replayAnimation(element, className) {
  element.classList.remove(className);
  void element.offsetWidth; // makes the browser restart the animation
  element.classList.add(className);
}

/* ===== SHOW ONE PLACE ===== */
function showPlace(i) {
  current = i;
  var place = places[i];

  gallery.style.display = "none";

  bigPhoto.src = place.img;
  bigPhoto.alt = place.name;
  bigPhoto.style.display = "block";
  bigPhoto.style.animation = "none";
  void bigPhoto.offsetWidth;
  bigPhoto.style.animation = "";

  caption.textContent = place.name;

  placeName.textContent = place.name;
  placeTown.textContent = place.town;
  placeDesc.textContent = place.desc;
  replayAnimation(info, "fade");

  // mark the chosen round picture
  var all = document.querySelectorAll(".story");
  all.forEach(function (s, n) {
    s.classList.toggle("active", n === i);
  });
}

/* ===== GO BACK TO ALL PHOTOS ===== */
function showAll() {
  current = -1;

  bigPhoto.style.display = "none";
  gallery.style.display = "";
  caption.textContent = "Batanes, Philippines";

  placeName.textContent = "Welcome to Batanes!";
  placeTown.textContent = "Northernmost province of the Philippines";
  placeDesc.textContent = "Choose a tourist spot from the pictures above.";
  replayAnimation(info, "fade");

  document.querySelectorAll(".story").forEach(function (s) {
    s.classList.remove("active");
  });
}

/* ===== NEXT, PREVIOUS, RANDOM ===== */
function nextPlace() {
  showPlace((current + 1) % places.length);
}

function prevPlace() {
  if (current === -1) {
    showPlace(places.length - 1);
  } else {
    showPlace((current - 1 + places.length) % places.length);
  }
}

function randomPlace() {
  var i;
  do {
    i = Math.floor(Math.random() * places.length);
  } while (i === current && places.length > 1);
  showPlace(i);
}

/* ===== BUTTONS ===== */
document.getElementById("btnAll").addEventListener("click", showAll);
document.getElementById("btnBack").addEventListener("click", showAll);
document.getElementById("btnNext").addEventListener("click", nextPlace);
document.getElementById("btnPrev").addEventListener("click", prevPlace);
document.getElementById("btnRandom").addEventListener("click", randomPlace);
