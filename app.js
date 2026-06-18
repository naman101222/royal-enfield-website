// Configuration
const totalFrames = 220;
const frameFolderPath = 'frames';
const images = [];
let loadedCount = 0;

// Canvas Setup - Lock buffer size to the image's original dimensions
const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext('2d');
canvas.width = 1920;
canvas.height = 1080;

// Preloader Elements
const preloader = document.getElementById('preloader');
const progressCircle = document.getElementById('progress-circle');
const progressText = document.getElementById('progress-text');
const maxOffset = 326.7; // 2 * Math.PI * 52 (radius of the SVG circle)

// Scroll State
let targetFrame = 1;
let currentFrame = 1;
const lerpFactor = 0.1; // Smoothness factor (0.1 is responsive and silky smooth)

// Construct filename with leading zeros (e.g., ezgif-frame-001.webp)
function getFramePath(index) {
  const paddedIndex = String(index).padStart(3, '0');
  return `${frameFolderPath}/ezgif-frame-${paddedIndex}.webp`;
}

// Start loading all frames
function preloadImages() {
  for (let i = 1; i <= totalFrames; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    img.onload = () => {
      loadedCount++;
      
      // Update preloader UI progress
      const percent = Math.floor((loadedCount / totalFrames) * 100);
      progressText.textContent = `${percent}%`;
      
      const strokeOffset = maxOffset - (loadedCount / totalFrames) * maxOffset;
      progressCircle.style.strokeDashoffset = strokeOffset;

      if (loadedCount === totalFrames) {
        onAllImagesLoaded();
      }
    };
    img.onerror = () => {
      console.error(`Failed to load frame: ${getFramePath(i)}`);
      loadedCount++; // Avoid blocking if a frame is missing
      if (loadedCount === totalFrames) {
        onAllImagesLoaded();
      }
    };
    images[i] = img;
  }
}

// Triggered when preloading finishes
function onAllImagesLoaded() {
  setTimeout(() => {
    preloader.classList.add('fade-out');
    // Draw the first frame immediately
    if (images[1]) {
      ctx.drawImage(images[1], 0, 0, 1920, 1080);
    }
    // Start the render loop
    requestAnimationFrame(renderLoop);
  }, 500);
}

// Track Scroll Position and Calculate targetFrame relative to container bounds
const scrollContainer = document.getElementById('overview');

function updateTargetFrame() {
  const rect = scrollContainer.getBoundingClientRect();
  const startY = rect.top + window.scrollY; // Absolute top position of the container
  const containerHeight = rect.height;
  const viewportHeight = window.innerHeight;
  
  const scrollRange = containerHeight - viewportHeight;
  if (scrollRange <= 0) return;
  
  // Calculate scroll progress strictly within the container: 0.0 to 1.0
  const scrolledDistance = window.scrollY - startY;
  let progress = scrolledDistance / scrollRange;
  progress = Math.max(0, Math.min(1, progress));
  
  // Map progress to frames (1 to 220)
  targetFrame = Math.max(1, Math.min(totalFrames, Math.floor(progress * (totalFrames - 1)) + 1));
}

// Smoothing Animation Loop
function renderLoop() {
  // Smoothly interpolate currentFrame to targetFrame
  currentFrame += (targetFrame - currentFrame) * lerpFactor;
  
  // Clamp frame boundaries
  if (currentFrame < 1) currentFrame = 1;
  if (currentFrame > totalFrames) currentFrame = totalFrames;
  
  const frameToDraw = Math.round(currentFrame);
  
  if (images[frameToDraw] && images[frameToDraw].complete) {
    ctx.drawImage(images[frameToDraw], 0, 0, 1920, 1080);
  }
  
  requestAnimationFrame(renderLoop);
}

// Navbar scroll state and active links highlight handler
const customHeader = document.querySelector('.custom-nav-header');
const headerLinks = [
  { id: 'overview', link: document.querySelector('a[href="#overview"]') },
  { id: 'specs', link: document.querySelector('a[href="#specs"]') },
  { id: 'gallery', link: document.querySelector('a[href="#gallery"]') }
];

function handleNavbarScroll() {
  // Toggle translucent blur state
  if (window.scrollY > 50) {
    customHeader.classList.add('scrolled');
  } else {
    customHeader.classList.remove('scrolled');
  }

  // Highlight active link
  let activeSectionId = 'overview';
  
  headerLinks.forEach((sectionObj) => {
    const el = document.getElementById(sectionObj.id);
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45) {
        activeSectionId = sectionObj.id;
      }
    }
  });

  headerLinks.forEach((sectionObj) => {
    if (sectionObj.link) {
      if (sectionObj.id === activeSectionId) {
        sectionObj.link.classList.add('active');
      } else {
        sectionObj.link.classList.remove('active');
      }
    }
  });
}

// Event Listeners
window.addEventListener('scroll', () => {
  updateTargetFrame();
  handleNavbarScroll();
});

// Mobile menu toggle logic
const menuToggle = document.querySelector('.mobile-menu-toggle');
const toggleIcon = menuToggle.querySelector('.material-symbols-outlined');

menuToggle.addEventListener('click', () => {
  customHeader.classList.toggle('open');
  if (customHeader.classList.contains('open')) {
    toggleIcon.textContent = 'close';
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  } else {
    toggleIcon.textContent = 'menu';
    document.body.style.overflow = '';
  }
});

// Close mobile menu when clicking any link
const navLinks = document.querySelectorAll('.nav-links-container .nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    customHeader.classList.remove('open');
    toggleIcon.textContent = 'menu';
    document.body.style.overflow = '';
  });
});

// Initialize Preloading & State
preloadImages();
handleNavbarScroll();
