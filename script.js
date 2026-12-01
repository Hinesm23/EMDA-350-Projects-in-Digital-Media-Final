// ================================================================
// IMAGE PLACEHOLDERS — EDIT HERE FIRST (Cmd+F / Ctrl+F)
// Put your images in the images folder. Change filenames below if needed.
// If a file is missing, the original artwork/placeholder stays visible.
// ================================================================
const imageSettings = {
  hero: 'hero.jpg',                  // Large opening photo
  map: 'community-map.jpg',          // Replacement map image
  galleryPeople: 'gallery-people.jpg',
  galleryBusiness: 'gallery-business.jpg',
  galleryNature: 'gallery-nature.jpg',
  galleryEveryday: 'gallery-everyday.jpg'
};

// MAP PIN POSITIONS — percentages from left (x) and top (y).
// Adjust these after adding your new map. 0 = left/top, 100 = right/bottom.
const pinPositions = [
  { x: 27, y: 32 }, // Stop 1: Places
  { x: 62, y: 27 }, // Stop 2: Businesses
  { x: 75, y: 62 }, // Stop 3: Nature
  { x: 42, y: 70 }, // Stop 4: Everyday life
  { x: 18, y: 75 }  // Stop 5: People
];

// IMAGE PLACEHOLDERS — INTERACTIVE STOP PHOTOS
// Add or remove photo entries here for each stop, in map order.
// Put your actual photos in the images folder, using these names or your own.
const photoSets = [
  ['places-1.jpg', 'places-2.jpg', 'places-3.jpg'],
  ['business-1.jpg', 'business-2.jpg', 'business-3.jpg'],
  ['nature-1.jpg', 'nature-2.jpg', 'nature-3.jpg'],
  ['everyday-1.jpg', 'everyday-2.jpg', 'everyday-3.jpg'],
  ['people-1.jpg', 'people-2.jpg', 'people-3.jpg']
];
// Optional: replace any filename with { file: 'places-1.jpg', alt: 'Description', caption: 'Your story here' }.

// STOP TITLES AND STORIES — edit these when ready.
// Edit these sample stops as you photograph real places in your community.


const stops = [
  {
    category: 'PLACES',
    title: 'A community built around the railroad',
    description: 'Dunsmuir has a rich railroad history that continues to shape its identity today. Incorporated in 1906, the town became an important stop for steam locomotives traveling through the mountains of Northern California. Its historic buildings, railroad tracks, and shared community spaces offer a glimpse into the past and the generations that helped build this town.',
    icon: '⌂',
    color: '#b3c5b8'
  },
  {
    category: 'BUSINESSES',
    title: 'Discovering local favorites',
    description: 'The small businesses of Dunsmuir and Castella are part of what makes this area so special. From local restaurants and unique shops to familiar gathering places, these businesses bring character and personality to the community. They offer visitors an opportunity to experience small-town life beyond the interstate.',
    icon: '▤',
    color: '#b4b8a3'
  },
  {
    category: 'NATURE',
    title: 'Surrounded by natural beauty',
    description: 'The Sacramento River, surrounding forests, waterfalls, and towering granite formations of Castle Crags create a remarkable natural landscape. Whether spending time fishing, hiking, camping, or simply enjoying the scenery, there are countless ways to connect with the outdoors and appreciate the beauty of Northern California.',
    icon: '☼',
    color: '#a8bda4'
  },
  {
    category: 'EVERYDAY LIFE',
    title: 'The beauty in everyday moments',
    description: 'Life in a small community offers a different pace. Familiar streets, passing trains, quiet mornings, and simple everyday routines all contribute to the character of Dunsmuir and Castella. Through photography, I wanted to highlight the details that are easy to overlook but meaningful to those who call this area home.',
    icon: '◌',
    color: '#b9b0a5'
  },
  {
    category: 'PEOPLE',
    title: 'The heart of the community',
    description: 'Beyond the history and beautiful landscapes, it is the people who give a community its identity. Local residents, business owners, families, and the connections they share help preserve the welcoming character of these small towns. This collection celebrates the human side of the community and the importance of belonging.',
    icon: '♡',
    color: '#c5ac9d'
  }
];


let selected = 0;
let photoIndex = 0;
let renderVersion = 0;
function photosForStop() {
  return (photoSets[selected] || []).map(item => typeof item === 'string' ? { file: item } : item);
}
function showPhoto(index) {
  const photos = photosForStop();
  photoIndex = photos.length ? (index + photos.length) % photos.length : 0;
  const item = photos[photoIndex];
  const version = ++renderVersion;
  const img = document.getElementById('stopPhoto');
  const icon = document.getElementById('stopIcon');
  const placeholder = document.getElementById('photoPlaceholder');
  img.hidden = true; icon.hidden = false; placeholder.hidden = false;
  img.removeAttribute('src');
  placeholder.textContent = item ? `YOUR PHOTO ${photoIndex + 1} HERE` : 'NO PHOTOS ADDED YET';
  document.getElementById('photoCounter').textContent = photos.length ? `Photo ${photoIndex + 1} / ${photos.length}` : 'No photos';
  document.getElementById('photoCaption').textContent = item?.caption || '';
  document.getElementById('prevPhoto').disabled = photos.length < 2;
  document.getElementById('nextPhoto').disabled = photos.length < 2;
  if (item) {
    const loader = new Image();
    loader.onload = () => {
      if (version !== renderVersion) return;
      img.alt = item.alt || `${stops[selected].title} — photo ${photoIndex + 1}`;
      img.src = loader.src; img.hidden = false; icon.hidden = true; placeholder.hidden = true;
    };
    loader.src = 'images/' + item.file;
  }
  const thumbs = document.getElementById('photoThumbs');
  thumbs.replaceChildren();
  photos.forEach((photo, i) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = String(i + 1);
    button.setAttribute('aria-label', `View photo ${i + 1}`);
    button.setAttribute('aria-pressed', String(i === photoIndex));
    const thumb = new Image(); thumb.alt = '';
    thumb.onload = () => button.appendChild(thumb);
    thumb.src = 'images/' + photo.file;
    button.addEventListener('click', () => { showPhoto(i); document.getElementById('photoThumbs').children[i].focus(); });
    thumbs.appendChild(button);
  });
}

const pins = [...document.querySelectorAll('.map-pin')];
function showStop(index) {
  selected = (index + stops.length) % stops.length;
  const stop = stops[selected];
  document.getElementById('stopNumber').textContent = `STOP ${String(selected + 1).padStart(2, '0')} / ${stop.category}`;
  document.getElementById('stopTitle').textContent = stop.title;
  document.getElementById('stopText').textContent = stop.description;
  document.getElementById('stopIcon').textContent = stop.icon;
  document.getElementById('stopImage').style.background = stop.color;
  document.getElementById('stopCounter').textContent = `${String(selected + 1).padStart(2, '0')} / ${String(stops.length).padStart(2, '0')}`;
  showPhoto(0);
  pins.forEach((pin, i) => { pin.classList.toggle('active', i === selected); pin.setAttribute('aria-pressed', String(i === selected)); });
}
pins.forEach(pin => pin.addEventListener('click', () => showStop(Number(pin.dataset.stop))));
document.getElementById('prevStop').addEventListener('click', () => showStop(selected - 1));
document.getElementById('nextStop').addEventListener('click', () => showStop(selected + 1));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('prevPhoto').addEventListener('click', () => showPhoto(photoIndex - 1));
document.getElementById('nextPhoto').addEventListener('click', () => showPhoto(photoIndex + 1));
showStop(0);

// Image loading and map layout — no editing required below.
function loadCover(selector, filename, alt, isMap = false) {
  const target = document.querySelector(selector);
  if (!target || !filename) return;
  const img = new Image();
  img.alt = alt;
  img.className = 'replacement-image';
  img.onload = () => {
    target.prepend(img);
    target.classList.add('has-replacement');
    if (target.id === 'heroArtwork' || isMap) target.setAttribute('aria-label', alt);
    if (isMap) {
      // Match the panel to the map's aspect ratio so pins stay aligned.
      target.style.aspectRatio = `${img.naturalWidth} / ${img.naturalHeight}`;
      target.querySelector('.map-footer').firstChild.textContent = 'COMMUNITY MAP ';
    }
  };
  img.src = 'images/' + filename;
}
loadCover('#heroArtwork', imageSettings.hero, 'Community photograph');
loadCover('#communityMap', imageSettings.map, 'Community photo walk map', true);
loadCover('.visual-people', imageSettings.galleryPeople, 'People in the community');
loadCover('.visual-business', imageSettings.galleryBusiness, 'Local businesses');
loadCover('.visual-nature', imageSettings.galleryNature, 'Local nature');
loadCover('.visual-everyday', imageSettings.galleryEveryday, 'Everyday life');
pins.forEach((pin, i) => {
  const position = pinPositions[i];
  if (position) {
    pin.style.setProperty('--x', `${position.x}%`);
    pin.style.setProperty('--y', `${position.y}%`);
  }
});
