let currentIdx = 0;

function moveSlide(step) {
    const track = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('#sliderTrack img');
    const totalSlides = slides.length;

    currentIdx = currentIdx + step;

    if (currentIdx >= totalSlides) {
        currentIdx = 0;
    }
    if (currentIdx < 0) {
        currentIdx = totalSlides - 1;
    }

    const movePercentage = 100 / totalSlides;
    track.style.transform = `translateX(-${currentIdx * movePercentage}%)`;
}

setInterval(() => {
    moveSlide(1);
}, 4000);


// Mobile reponsive JS Query 

const openBtn = document.getElementById('open-menu');
const closeBtn = document.getElementById('close-menu');
const mobileNav = document.getElementById('mobile-nav');
const overlay = document.getElementById('overlay');

openBtn.addEventListener('click', () => {

    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
});

const hideMenu = () => {
    mobileNav.classList.remove('active');
    overlay.classList.remove('active');
};

closeBtn.addEventListener('click', hideMenu);
overlay.addEventListener('click', hideMenu);

//Add to Cart Logic

// 1. Search Toggle Function
function toggleSearch() {
    let input = document.getElementById('searchInput');
    input.style.display = (input.style.display === 'none' || input.style.display === '') ? 'inline-block' : 'none';
}

// 2. Add to Cart Logic
let count = 0;
function addToCart() {
    count++;
    let cartDisplay = document.getElementById('cartCount');
    if (cartDisplay) {
        cartDisplay.innerText = count;
        alert("Item added to cart! Total: " + count);
    } else {
        console.error("CartCount element not found! ");
    }
}
// registration form and login form 

function switchTab(type) {
    // Elements ko select kar rahe hain
    const loginForm = document.getElementById('login-f');
    const regForm = document.getElementById('reg-f');
    const loginTab = document.getElementById('login-tab');
    const regTab = document.getElementById('reg-tab');

    if (type === 'login') {
        // Login show, Register hide
        loginForm.classList.remove('hidden');
        regForm.classList.add('hidden');

        // Tabs ki styling badlo
        loginTab.classList.add('active');
        regTab.classList.remove('active');
    } else {
        // Register dikhao, Login chhupao
        regForm.classList.remove('hidden');
        loginForm.classList.add('hidden');

        // Tabs ki styling badlo
        regTab.classList.add('active');
        loginTab.classList.remove('active');
    }
}

// Optional: Form submit hone par kya ho (Abhi sirf console check ke liye)
document.querySelectorAll('.gs-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        // e.preventDefault(); // Abhi ke liye stop kar rahe hain taaki page refresh na ho
        console.log("Form submit logic and php connecting work from here .");
    });
});