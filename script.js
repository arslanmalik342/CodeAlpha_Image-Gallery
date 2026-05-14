const images = [
  { id: 1, src: "https://picsum.photos/id/1015/800/600", category: "nature", title: "Mountain Lake" },
  { id: 2, src: "https://picsum.photos/id/201/800/600", category: "tech", title: "Modern Workspace" },
  { id: 3, src: "https://picsum.photos/id/1016/800/600", category: "nature", title: "Forest Path" },
  { id: 4, src: "https://picsum.photos/id/237/800/600", category: "food", title: "Delicious Food" },
  { id: 5, src: "https://picsum.photos/id/133/800/600", category: "travel", title: "City Lights" },
  { id: 6, src: "https://picsum.photos/id/180/800/600", category: "nature", title: "Ocean View" },
  { id: 7, src: "https://picsum.photos/id/367/800/600", category: "tech", title: "Tech Setup" },
  { id: 8, src: "https://picsum.photos/id/870/800/600", category: "travel", title: "Desert Adventure" },
  { id: 9, src: "https://picsum.photos/id/292/800/600", category: "food", title: "Street Food" },
  { id: 10, src: "https://picsum.photos/id/1018/800/600", category: "nature", title: "Snowy Peaks" }
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCategory = document.getElementById('lightbox-category');
let currentIndex = 0;

// Render Gallery
function renderGallery(filteredImages) {
  gallery.innerHTML = '';
  
  filteredImages.forEach((img, index) => {
    const card = document.createElement('div');
    card.className = 'image-card';
    card.innerHTML = `
      <img src="${img.src}" alt="${img.title}">
      <div class="image-overlay">
        <h3>${img.title}</h3>
        <p>${img.category}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(index));
    gallery.appendChild(card);
  });
}

// Open Lightbox
function openLightbox(index) {
  currentIndex = index;
  const img = images[currentIndex];
  lightbox.style.display = 'flex';
  lightboxImg.src = img.src;
  lightboxTitle.textContent = img.title;
  lightboxCategory.textContent = img.category.toUpperCase();
}

// Close Lightbox
document.getElementById('close').addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// Next & Previous
document.getElementById('next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % images.length;
  openLightbox(currentIndex);
});

document.getElementById('prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openLightbox(currentIndex);
});

// Filter & Search
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const filter = btn.getAttribute('data-filter');
    
    const filtered = filter === 'all' 
      ? images 
      : images.filter(img => img.category === filter);
    
    renderGallery(filtered);
  });
});

document.getElementById('search').addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = images.filter(img => 
    img.title.toLowerCase().includes(term)
  );
  renderGallery(filtered);
});

// Initial Render
renderGallery(images);

// Close lightbox when clicking outside image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.style.display = 'none';
});