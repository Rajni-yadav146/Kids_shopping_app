// Learn & Shop Kids - Main Application JavaScript

// Global Variables
let selectedKidName = '';
let currentFilter = 'all';
let wishlistItems = [];
let cartItems = [];
let budget = 1000;
let learningPoints = 250; // Starting points
let totalConvertedMoney = 0;
let rewardNotifications = [];

// Sample products data
const products = [
    {
        id: 1,
        name: "Math Adventure Board Game",
        price: 1299,
        category: "games",
        description: "Learn math while having fun with friends and family!",
        tags: ["Math", "Strategy", "Ages 8+"],
        icon: "fas fa-calculator"
    },
    {
        id: 2,
        name: "Science Experiment Kit",
        price: 2499,
        category: "toys",
        description: "50+ safe and exciting science experiments to try at home!",
        tags: ["Science", "STEM", "Ages 10+"],
        icon: "fas fa-flask"
    },
    {
        id: 3,
        name: "Interactive World Atlas",
        price: 899,
        category: "books",
        description: "Explore the world with maps, facts, and amazing photos!",
        tags: ["Geography", "Educational", "Ages 6+"],
        icon: "fas fa-globe-americas"
    },
    {
        id: 4,
        name: "Robot Building Kit",
        price: 4599,
        category: "toys",
        description: "Build and program your own robot with this amazing kit!",
        tags: ["Robotics", "Programming", "Ages 12+"],
        icon: "fas fa-robot"
    },
    {
        id: 5,
        name: "Art Supplies Mega Set",
        price: 1799,
        category: "art",
        description: "Everything you need for creative art projects and crafts!",
        tags: ["Art", "Creativity", "Ages 5+"],
        icon: "fas fa-palette"
    },
    {
        id: 6,
        name: "Coding for Kids Book",
        price: 649,
        category: "books",
        description: "Learn to code with fun projects and colorful illustrations!",
        tags: ["Programming", "Logic", "Ages 8+"],
        icon: "fas fa-code"
    },
    {
        id: 7,
        name: "Musical Keyboard",
        price: 3299,
        category: "toys",
        description: "Learn to play music with this beginner-friendly keyboard!",
        tags: ["Music", "Creative", "Ages 6+"],
        icon: "fas fa-music"
    },
    {
        id: 8,
        name: "Puzzle Master Collection",
        price: 1099,
        category: "games",
        description: "Challenge your brain with these mind-bending puzzles!",
        tags: ["Logic", "Problem Solving", "Ages 7+"],
        icon: "fas fa-puzzle-piece"
    }
];

// Screen Management Functions
function showSplash() {
    hideAllScreens();
    document.getElementById('splash-screen').classList.add('active');
    console.log('Showing splash screen');
}

function showParentLogin() {
    hideAllScreens();
    document.getElementById('parent-login').classList.add('active');
    console.log('Showing parent login');
}

function showKidLogin() {
    hideAllScreens();
    document.getElementById('kid-login').classList.add('active');
    console.log('Showing kid login');
}

function showParentDashboard() {
    hideAllScreens();
    document.getElementById('parent-dashboard').classList.add('active');
    console.log('Showing parent dashboard');
}

function showKidsDashboard() {
    hideAllScreens();
    document.getElementById('kids-dashboard').classList.add('active');
    if (selectedKidName) {
        document.getElementById('kid-name').textContent = selectedKidName;
    }
    // Load products when dashboard is shown
    loadProducts();
    loadWishlist();
    loadCart();
    updateCartDisplay();
    updatePointsDisplay();
    console.log('Showing kids dashboard');
}

function hideAllScreens() {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    console.log('Hidden all screens');
}

// Kids section navigation
function showKidsSection(section) {
    // First show the kids dashboard
    hideAllScreens();
    document.getElementById('kids-dashboard').classList.add('active');
    
    // Hide all sections
    document.querySelectorAll('.kids-section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(`kids-${section}-section`).classList.add('active');
    
    // Update navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Find and activate the correct nav tab
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        const span = tab.querySelector('span');
        if (span && span.textContent.toLowerCase() === section.toLowerCase()) {
            tab.classList.add('active');
        }
    });
    
    // Load section-specific content
    if (section === 'shop') {
        loadProducts();
    } else if (section === 'cart') {
        updateCartDisplay();
    } else if (section === 'wishlist') {
        updateWishlistDisplay();
    } else if (section === 'rewards') {
        loadRewardsData();
    } else if (section === 'learning') {
        // Learning section is always loaded
    }
    
    console.log('Showing kids section:', section);
}

// Show Kids Home Screen
function showKidsHome() {
    hideAllScreens();
    document.getElementById('kids-home').classList.add('active');
    
    // Update kid name in home screen
    if (selectedKidName) {
        document.getElementById('home-kid-name').textContent = selectedKidName;
    }
    
    // Update points display
    document.getElementById('home-points-count').textContent = learningPoints;
}

// Authentication Functions
function selectAvatar(element, name) {
    // Remove previous selection
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked avatar
    element.classList.add('selected');
    selectedKidName = name;
}

function loginParent(event) {
    event.preventDefault();
    
    const username = document.getElementById('parent-username').value;
    const password = document.getElementById('parent-password').value;
    
    console.log('Attempting parent login:', username);
    
    if (username === 'admin' && password === 'admin123') {
        console.log('Parent login successful');
        setTimeout(() => {
            showParentDashboard();
            showNotification('Welcome to the Admin Dashboard! 👋');
        }, 100);
    } else {
        console.log('Parent login failed');
        showNotification('Invalid credentials! Try: admin / admin123', 'error');
    }
    
    return false;
}

function loginKid(event) {
    event.preventDefault();
    
    const pin = document.getElementById('kid-pin').value;
    
    console.log('Attempting kid login with PIN:', pin);
    console.log('Selected kid name:', selectedKidName);
    
    if (!selectedKidName) {
        showNotification('Please select your avatar first! 😊', 'error');
        return false;
    }
    
    if (pin === '1234' || pin === '5678' || pin === '9999' || pin === '0000') {
        console.log('Kid login successful');
        setTimeout(() => {
            showKidsHome(); // Show home screen instead of dashboard
            showNotification(`Welcome to Kids Zone, ${selectedKidName}! 🌟🚀`);
        }, 100);
    } else {
        console.log('Kid login failed');
        showNotification('Wrong PIN! Try: 1234, 5678, 9999, or 0000', 'error');
    }
    
    return false;
}

// Shopping functionality
function loadProducts() {
    const grid = document.getElementById('products-grid');
    const filteredProducts = currentFilter === 'all' ? products : products.filter(p => p.category === currentFilter);
    
    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <i class="${product.icon}"></i>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">₹${product.price.toLocaleString('en-IN')}</div>
                <div class="product-tags">
                    ${product.tags.map(tag => `<span class="product-tag">${tag}</span>`).join('')}
                </div>
                <div class="product-actions">
                    <button class="btn-cart ${!canAfford(product.price) ? 'disabled' : ''}" 
                            onclick="addToCart(${product.id})"
                            ${!canAfford(product.price) ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i>
                        ${isInCart(product.id) ? 'In Cart' : 'Add to Cart'}
                    </button>
                    <button class="btn-wishlist ${isInWishlist(product.id) ? 'added' : ''}" 
                            onclick="toggleWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                        ${isInWishlist(product.id) ? 'Added' : 'Wishlist'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function filterProducts(category) {
    currentFilter = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Reload products
    loadProducts();
}

function isInWishlist(productId) {
    return wishlistItems.some(item => item.productId === productId);
}

function isInCart(productId) {
    return cartItems.some(item => item.productId === productId);
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const existingIndex = wishlistItems.findIndex(item => item.productId === productId);
    
    if (existingIndex > -1) {
        // Remove from wishlist
        wishlistItems.splice(existingIndex, 1);
        showNotification(`Removed ${product.name} from wishlist`, 'info');
    } else {
        // Add to wishlist
        wishlistItems.push({
            id: Date.now(),
            productId: productId,
            childName: selectedKidName,
            dateAdded: new Date().toLocaleDateString(),
            status: 'pending'
        });
        showNotification(`Added ${product.name} to wishlist! 💝`);
    }
    
    // Reload products and wishlist
    loadProducts();
    loadWishlist();
}

function loadWishlist() {
    const grid = document.getElementById('wishlist-grid');
    
    if (wishlistItems.length === 0) {
        grid.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #6c757d; grid-column: 1 / -1;">
                <i class="fas fa-heart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>Your wishlist is empty</h3>
                <p>Add some items from the shop to see them here!</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = wishlistItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return '';
        
        return `
            <div class="item-card">
                <div class="wishlist-status status-${item.status}">
                    ${item.status.toUpperCase()}
                </div>
                <div class="item-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="item-info">
                    <h3 class="item-title">${product.name}</h3>
                    <p class="item-description">${product.description}</p>
                    <div class="item-price">₹${product.price.toLocaleString('en-IN')}</div>
                    <p style="font-size: 0.8rem; color: #6c757d; margin-top: 0.5rem;">
                        Added on ${item.dateAdded}
                    </p>
                </div>
                <div class="item-actions">
                    <button class="btn-danger" onclick="removeFromWishlist(${item.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function removeFromWishlist(itemId) {
    const index = wishlistItems.findIndex(item => item.id === itemId);
    if (index > -1) {
        wishlistItems.splice(index, 1);
        loadWishlist();
        loadProducts(); // Update heart icons
        showNotification('Item removed from wishlist');
    }
}

// Shopping Cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Check budget
    if (!canAfford(product.price)) {
        showNotification('Not enough budget for this item!', 'error');
        return;
    }

    // Check if already in cart
    const existingItem = cartItems.find(item => item.productId === productId);
    if (existingItem) {
        // Check if adding one more would exceed budget
        if (getCartTotal() + product.price > budget) {
            showNotification('Adding this would exceed your budget!', 'error');
            return;
        }
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            productId: productId,
            quantity: 1,
            dateAdded: new Date().toLocaleDateString()
        });
    }

    updateCartDisplay();
    loadProducts(); // Update cart button states
    loadCart();
    showNotification(`${product.name} added to cart! 🛒`);
}

function removeFromCart(productId) {
    const index = cartItems.findIndex(item => item.productId === productId);
    if (index > -1) {
        cartItems.splice(index, 1);
        updateCartDisplay();
        loadProducts(); // Update cart button states
        loadCart();
        showNotification('Item removed from cart');
    }
}

function updateCartQuantity(productId, change) {
    const item = cartItems.find(item => item.productId === productId);
    if (!item) return;

    const product = products.find(p => p.id === productId);
    const newQuantity = item.quantity + change;

    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    // Check budget for increase
    if (change > 0) {
        if (getCartTotal() + product.price > budget) {
            showNotification('Adding more would exceed your budget!', 'error');
            return;
        }
    }

    item.quantity = newQuantity;
    updateCartDisplay();
    loadProducts(); // Update cart button states
    loadCart();
}

function getCartTotal() {
    return cartItems.reduce((total, item) => {
        const product = products.find(p => p.id === item.productId);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function getCartItemCount() {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
}

function canAfford(price) {
    return getCartTotal() + price <= budget;
}

function updateCartDisplay() {
    const cartInfo = document.querySelector('.cart-info');
    if (cartInfo) {
        const total = getCartTotal();
        const count = getCartItemCount();
        cartInfo.innerHTML = `
            <i class="fas fa-shopping-cart"></i>
            Cart: ₹${total.toLocaleString('en-IN')} (${count} items)
        `;
    }

    // Update shop page cart info
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    if (cartTotal) cartTotal.textContent = getCartTotal().toLocaleString('en-IN');
    if (cartCount) cartCount.textContent = getCartItemCount();

    // Update cart page displays
    const cartTotalDisplay = document.getElementById('cart-total-display');
    const budgetRemaining = document.getElementById('budget-remaining');
    if (cartTotalDisplay) {
        cartTotalDisplay.textContent = `₹${getCartTotal().toLocaleString('en-IN')}`;
    }
    if (budgetRemaining) {
        const remaining = budget - getCartTotal();
        budgetRemaining.textContent = `₹${remaining.toLocaleString('en-IN')}`;
        budgetRemaining.style.color = remaining < 100 ? '#e74c3c' : '#f39c12';
    }
}

function loadCart() {
    const grid = document.getElementById('cart-grid');
    
    if (cartItems.length === 0) {
        grid.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #6c757d; grid-column: 1 / -1;">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>Your cart is empty</h3>
                <p>Add some awesome learning items from the shop!</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = cartItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return '';
        
        return `
            <div class="item-card">
                <div class="item-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="item-info">
                    <h3 class="item-title">${product.name}</h3>
                    <p class="item-description">${product.description}</p>
                    <div class="item-price">₹${product.price.toLocaleString('en-IN')} x ${item.quantity}</div>
                    <div class="quantity-controls">
                        <button class="btn-secondary quantity-btn" onclick="updateCartQuantity(${product.id}, -1)">-</button>
                        <span class="quantity-display">Qty: ${item.quantity}</span>
                        <button class="btn-secondary quantity-btn" onclick="updateCartQuantity(${product.id}, 1)">+</button>
                    </div>
                </div>
                <div class="item-actions">
                    <button class="btn-danger" onclick="removeFromCart(${product.id})">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Learning Points System Functions
function updatePointsDisplay() {
    document.getElementById('points-count').textContent = learningPoints;
    document.getElementById('available-points').textContent = learningPoints;
    document.getElementById('points-to-convert').max = learningPoints;
}

function earnLearningPoint(activity = 'Learning Activity') {
    learningPoints += 1;
    updatePointsDisplay();
    updateRewardsPointsDisplay();
    showPointsEarned();
    addLearningNotification(activity);
}

function showPointsEarned() {
    const pointsPopup = document.createElement('div');
    pointsPopup.className = 'points-earned';
    pointsPopup.innerHTML = '<i class="fas fa-star"></i> +1 Learning Point Earned!';
    document.body.appendChild(pointsPopup);
    
    setTimeout(() => {
        document.body.removeChild(pointsPopup);
    }, 2000);
}

function showPointsConverter() {
    document.getElementById('points-modal').classList.add('active');
    updateConversionPreview();
}

function closePointsModal() {
    document.getElementById('points-modal').classList.remove('active');
}

function updateConversionPreview() {
    const pointsToConvert = parseInt(document.getElementById('points-to-convert').value) || 0;
    const moneyToAdd = Math.floor(pointsToConvert / 2);
    document.getElementById('conversion-preview').textContent = `Will add ₹${moneyToAdd} to your budget`;
}

function convertPoints() {
    const pointsToConvert = parseInt(document.getElementById('points-to-convert').value) || 0;
    
    if (pointsToConvert < 2) {
        showNotification('You need at least 2 points to convert! 🎯');
        return;
    }
    
    if (pointsToConvert > learningPoints) {
        showNotification('You don\'t have enough points! 😅');
        return;
    }
    
    if (pointsToConvert % 2 !== 0) {
        showNotification('You can only convert even numbers of points! 🔢');
        return;
    }
    
    const moneyToAdd = Math.floor(pointsToConvert / 2);
    learningPoints -= pointsToConvert;
    budget += moneyToAdd;
    totalConvertedMoney += moneyToAdd;
    
    updatePointsDisplay();
    updateBudgetDisplay();
    updateRewardsPointsDisplay();
    closePointsModal();
    
    showNotification(`Successfully converted ${pointsToConvert} points to ₹${moneyToAdd}! 💰`);
    
    // Add conversion notification
    const notification = {
        id: Date.now(),
        type: 'points_converted',
        title: 'Points Converted to Money!',
        description: `${pointsToConvert} points → ₹${moneyToAdd} shopping budget`,
        timestamp: new Date().toISOString(),
        seen: false,
        icon: 'fas fa-exchange-alt',
        color: '#3498db'
    };
    
    rewardNotifications.unshift(notification);
    loadRewardNotifications();
}

function updateBudgetDisplay() {
    document.getElementById('budget-amount').textContent = budget;
    document.getElementById('budget-remaining').textContent = `₹${budget}`;
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.style.display = 'block';
    
    // Set color based on type
    switch(type) {
        case 'error':
            notification.style.background = '#dc3545';
            break;
        case 'info':
            notification.style.background = '#17a2b8';
            break;
        default:
            notification.style.background = '#28a745';
    }
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Check answer for learning questions
function checkAnswer(button, isCorrect) {
    const options = button.parentNode;
    const allButtons = options.querySelectorAll('.option-btn');
    
    // Disable all buttons
    allButtons.forEach(btn => {
        btn.classList.add('disabled');
        if (btn === button) {
            if (isCorrect) {
                btn.classList.add('correct');
                showNotification('Correct! Great job! 🎉', 'success');
                // Add learning points
                learningPoints++;
                updatePointsDisplay();
                showPointsAnimation();
            } else {
                btn.classList.add('incorrect');
                showNotification('Oops! Try again next time! 🤔', 'error');
            }
        } else if (isCorrect === false) {
            // Show the correct answer
            const correctBtn = Array.from(allButtons).find(btn => 
                btn.onclick.toString().includes('true')
            );
            if (correctBtn) {
                setTimeout(() => {
                    correctBtn.classList.add('correct');
                }, 500);
            }
        }
    });
    
    // Reset after 3 seconds
    setTimeout(() => {
        allButtons.forEach(btn => {
            btn.classList.remove('correct', 'incorrect', 'disabled');
        });
        // Load a new question for this category
        loadNewQuestion(button.closest('.learning-card'));
    }, 3000);
}

// Load new questions for categories
function loadNewQuestion(card) {
    const questions = {
        math: [
            { q: "What is 25 + 17?", options: ["40", "42", "45", "38"], correct: 1 },
            { q: "What is 8 × 7?", options: ["54", "56", "58", "52"], correct: 1 },
            { q: "What is 100 - 35?", options: ["65", "75", "55", "85"], correct: 0 },
            { q: "What is 12 ÷ 3?", options: ["3", "4", "5", "6"], correct: 1 }
        ],
        science: [
            { q: "What gas do plants absorb from air?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"], correct: 1 },
            { q: "How many bones are in an adult human body?", options: ["206", "208", "204", "210"], correct: 0 },
            { q: "What is the largest mammal?", options: ["Elephant", "Blue Whale", "Giraffe", "Hippo"], correct: 1 },
            { q: "What is H2O commonly known as?", options: ["Air", "Water", "Salt", "Sugar"], correct: 1 }
        ],
        english: [
            { q: "What is the opposite of 'happy'?", options: ["Joyful", "Sad", "Excited", "Cheerful"], correct: 1 },
            { q: "Which is a noun?", options: ["Run", "Beautiful", "Dog", "Quickly"], correct: 2 },
            { q: "What does 'gigantic' mean?", options: ["Very small", "Very large", "Medium", "Normal"], correct: 1 },
            { q: "Complete: 'The cat ___ on the mat'", options: ["sit", "sits", "sitting", "sat"], correct: 1 }
        ],
        geography: [
            { q: "Which is the largest continent?", options: ["Africa", "Asia", "Europe", "America"], correct: 1 },
            { q: "What is the capital of Japan?", options: ["Beijing", "Tokyo", "Seoul", "Bangkok"], correct: 1 },
            { q: "Which ocean is the largest?", options: ["Atlantic", "Pacific", "Indian", "Arctic"], correct: 1 },
            { q: "Mount Everest is in which mountain range?", options: ["Alps", "Himalayas", "Rockies", "Andes"], correct: 1 }
        ],
        logic: [
            { q: "What comes next: 2, 4, 6, 8, ?", options: ["9", "10", "11", "12"], correct: 1 },
            { q: "If all cats are animals, and Fluffy is a cat, then Fluffy is...", options: ["A dog", "An animal", "A bird", "A fish"], correct: 1 },
            { q: "What has 4 legs but cannot walk?", options: ["Dog", "Cat", "Table", "Bird"], correct: 2 },
            { q: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correct: 1 }
        ],
        general: [
            { q: "How many days are in a week?", options: ["6", "7", "8", "5"], correct: 1 },
            { q: "What do bees make?", options: ["Milk", "Honey", "Cheese", "Butter"], correct: 1 },
            { q: "Which season comes after winter?", options: ["Summer", "Spring", "Fall", "Autumn"], correct: 1 },
            { q: "How many minutes are in an hour?", options: ["50", "60", "70", "80"], correct: 1 }
        ]
    };
    
    // Determine category based on card content
    let category = 'general';
    if (card.textContent.includes('Math')) category = 'math';
    else if (card.textContent.includes('Science')) category = 'science';
    else if (card.textContent.includes('Word')) category = 'english';
    else if (card.textContent.includes('World')) category = 'geography';
    else if (card.textContent.includes('Logic')) category = 'logic';
    
    const categoryQuestions = questions[category];
    const randomQuestion = categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
    
    const questionElement = card.querySelector('.question');
    const optionButtons = card.querySelectorAll('.option-btn');
    
    questionElement.textContent = randomQuestion.q;
    
    optionButtons.forEach((btn, index) => {
        btn.textContent = randomQuestion.options[index];
        btn.onclick = () => checkAnswer(btn, index === randomQuestion.correct);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing application...');
    
    // Ensure all screens are hidden first
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show splash screen
    showSplash();
    console.log('Application initialized successfully');
});

// Debug function to test kids home directly
function testKidsHome() {
    selectedKidName = 'Test Kid';
    learningPoints = 100;
    showKidsHome();
    showNotification('Debug mode: Directly showing Kids Zone! 🚀', 'success');
    console.log('Debug: Showing kids home directly');
}
