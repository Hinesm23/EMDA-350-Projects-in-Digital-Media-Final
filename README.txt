MY COMMUNITY THROUGH A LENS — IMAGE EDITING GUIDE

1. Unzip this folder. Open index.html in your browser.
2. Put your photos and map in the images folder.
3. Open script.js in your code editor. Search IMAGE PLACEHOLDERS.
   All filenames are near the top. Keep the names below or change them in the code.
   Do not include images/ before filenames in script.js; the code adds it.

MAIN IMAGES
  hero.jpg              Opening photo
  community-map.jpg     Your replacement map (PNG also works; change filename)
  gallery-people.jpg    People gallery cover
  gallery-business.jpg Business gallery cover
  gallery-nature.jpg   Nature gallery cover
  gallery-everyday.jpg Everyday life gallery cover

INTERACTIVE MAP PHOTOS
  Stop 1: places-1.jpg, places-2.jpg, places-3.jpg
  Stop 2: business-1.jpg, business-2.jpg, business-3.jpg
  Stop 3: nature-1.jpg, nature-2.jpg, nature-3.jpg
  Stop 4: everyday-1.jpg, everyday-2.jpg, everyday-3.jpg
  Stop 5: people-1.jpg, people-2.jpg, people-3.jpg
  Add or remove filenames in photoSets as needed.
  Optional entry: { file: 'places-1.jpg', alt: 'Description', caption: 'Your story' }

MAP REPLACEMENT
  Save your map as community-map.jpg, or edit imageSettings.map.
  The original illustrated map will disappear when the new image loads.
  Five clickable pins remain. Edit pinPositions in script.js to move them.
  x is percent from left, y is percent from top. (50,50) is the center.
  The panel matches the map aspect ratio to avoid cropping the map.
  Use a static map image you have permission to use; preserve attribution.

Missing files keep the original placeholders visible. No photos are supplied.
Hero and gallery covers fill their frames and may crop at the edges.
Edit stop titles and descriptions in the stops array in script.js.
Edit remaining text in index.html; styles in styles.css.
Update the work-in-progress and conceptual map wording in index.html when ready.
Save changes and refresh the browser. Keep all files together when publishing.
