/**
 * IMMERSIVE CAMPUS WALK LOGIC
 * Navigation Node System
 */

const campusNodes = {
    'gate': {
        name: 'Main Gate - KGiSL',
        description: 'You are at the majestic entrance of KGiSL Institute of Technology. The gateway to your engineering future.',
        image: 'images/entrance.jpg',
        pos: { x: 50, y: 85 },
        next: {
            forward: 'walkway'
        }
    },
    'walkway': {
        name: 'Institutional Walkway',
        description: 'Walking past the main entrance, you are surrounded by the vibrant energy of the campus. To your left is the library, and straight ahead is the Administrative block.',
        image: 'images/about.jpg',
        pos: { x: 50, y: 60 },
        next: {
            forward: 'admin',
            left: 'library',
            right: 'hostel',
            back: 'gate'
        }
    },
    'admin': {
        name: 'Administrative Block',
        description: 'The core of the institution. Here, academic planning and leadership come together to drive excellence.',
        image: 'images/hero.jpg',
        pos: { x: 50, y: 35 },
        next: {
            back: 'walkway',
            forward: 'students'
        }
    },
    'library': {
        name: 'Digital Library',
        description: 'A sanctuary for research and study, housing thousands of volumes and digital resources for student success.',
        image: 'images/library_image.png', // Using fallback or placeholder if missing
        pos: { x: 25, y: 60 },
        next: {
            right: 'walkway'
        }
    },
    'hostel': {
        name: 'Hostel Block',
        description: 'The modern residential facility at KGiSL, offering a clean and safe environment for outstation students.',
        image: 'images/hostel.jpg',
        pos: { x: 75, y: 60 },
        next: {
            left: 'walkway'
        }
    },
    'students': {
        name: 'Student Plaza',
        description: 'The heart of campus social life. Here, geniuses co-kreate through collaboration and collective growth.',
        image: 'images/students.png',
        pos: { x: 50, y: 15 },
        next: {
            back: 'admin'
        }
    }
};

let currentNodeKey = 'gate';
let activeLayer = 1;

// Elements
const layers = {
    1: document.getElementById('bg-layer-1'),
    2: document.getElementById('bg-layer-2')
};
const nameEl = document.getElementById('current-location-name');
const descEl = document.getElementById('location-description');
const mapIndicator = document.getElementById('map-indicator');
const navBtns = {
    forward: document.getElementById('nav-forward'),
    back: document.getElementById('nav-back'),
    left: document.getElementById('nav-left'),
    right: document.getElementById('nav-right')
};

// Initialize
function init() {
    setupEventListeners();
    updateUI(currentNodeKey, true);
}

function setupEventListeners() {
    // Start button
    document.getElementById('start-walk').addEventListener('click', () => {
        document.getElementById('intro-overlay').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('intro-overlay').style.display = 'none';
            document.getElementById('viewport').style.display = 'block';
            document.getElementById('ambience-audio').play().catch(e => console.log("Audio play blocked"));
        }, 1000);
    });

    // Navigation buttons
    Object.keys(navBtns).forEach(dir => {
        navBtns[dir].addEventListener('click', () => {
            const node = campusNodes[currentNodeKey];
            if (node.next && node.next[dir]) {
                navigateTo(node.next[dir]);
            }
        });
    });

    // Audio Toggle
    document.getElementById('audio-btn').addEventListener('click', function () {
        const audio = document.getElementById('ambience-audio');
        if (audio.paused) {
            audio.play();
            this.textContent = '🔊';
        } else {
            audio.pause();
            this.textContent = '🔇';
        }
    });

    // Fullscreen
    document.getElementById('fullscreen-btn').addEventListener('click', () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        const node = campusNodes[currentNodeKey];
        if (!node.next) return;

        if (e.key === 'ArrowUp' && node.next.forward) navigateTo(node.next.forward);
        if (e.key === 'ArrowDown' && node.next.back) navigateTo(node.next.back);
        if (e.key === 'ArrowLeft' && node.next.left) navigateTo(node.next.left);
        if (e.key === 'ArrowRight' && node.next.right) navigateTo(node.next.right);
    });
}

function navigateTo(key) {
    if (key === currentNodeKey) return;
    currentNodeKey = key;
    updateUI(key);
}

function updateUI(key, skipAnimation = false) {
    const node = campusNodes[key];

    // Switch layers for crossfade
    const nextLayer = activeLayer === 1 ? 2 : 1;
    layers[nextLayer].style.backgroundImage = `url('${node.image}')`;

    if (!skipAnimation) {
        layers[activeLayer].classList.remove('active');
        layers[nextLayer].classList.add('active');
    } else {
        layers[nextLayer].classList.add('active');
    }
    activeLayer = nextLayer;

    // Update Text
    nameEl.textContent = node.name;
    descEl.textContent = node.description;

    // Update Map
    mapIndicator.style.left = node.pos.x + '%';
    mapIndicator.style.top = node.pos.y + '%';

    // Update Nav Button States
    Object.keys(navBtns).forEach(dir => {
        if (node.next && node.next[dir]) {
            navBtns[dir].classList.remove('disabled');
        } else {
            navBtns[dir].classList.add('disabled');
        }
    });
}

// Start
window.addEventListener('load', init);
