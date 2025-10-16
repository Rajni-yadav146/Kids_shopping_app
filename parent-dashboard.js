// Data management and parent dashboard functionality

// Parent Dashboard Data
const parentData = {
    children: [
        {
            id: 1,
            name: "Alex",
            avatar: "👦",
            learningPoints: 245,
            budget: 1000,
            activitiesCompleted: 28,
            favoriteSubject: "Math",
            lastActive: "2024-01-15"
        },
        {
            id: 2,
            name: "Emma",
            avatar: "👧",
            learningPoints: 189,
            budget: 850,
            activitiesCompleted: 22,
            favoriteSubject: "Science",
            lastActive: "2024-01-14"
        },
        {
            id: 3,
            name: "Sam",
            avatar: "🧒",
            learningPoints: 301,
            budget: 1200,
            activitiesCompleted: 35,
            favoriteSubject: "Geography",
            lastActive: "2024-01-15"
        },
        {
            id: 4,
            name: "Zoe",
            avatar: "👶",
            learningPoints: 156,
            budget: 750,
            activitiesCompleted: 18,
            favoriteSubject: "English",
            lastActive: "2024-01-13"
        }
    ],
    recentPurchases: [
        {
            child: "Alex",
            item: "Math Adventure Board Game",
            amount: 1299,
            date: "2024-01-15",
            status: "approved"
        },
        {
            child: "Emma",
            item: "Science Experiment Kit",
            amount: 2499,
            date: "2024-01-14",
            status: "pending"
        },
        {
            child: "Sam",
            item: "Interactive World Atlas",
            amount: 899,
            date: "2024-01-14",
            status: "approved"
        }
    ],
    learningStats: {
        totalPointsEarned: 891,
        activitiesCompleted: 103,
        averageScore: 85,
        streakDays: 7
    }
};

// Parent Dashboard Functions
function loadParentDashboard() {
    loadChildrenOverview();
    loadLearningStats();
    loadRecentPurchases();
    loadWishlistRequests();
}

function loadChildrenOverview() {
    const container = document.getElementById('children-overview');
    if (!container) return;
    
    container.innerHTML = parentData.children.map(child => `
        <div class="child-card">
            <div class="child-avatar">${child.avatar}</div>
            <div class="child-info">
                <h3>${child.name}</h3>
                <div class="child-stats">
                    <div class="stat">
                        <i class="fas fa-star"></i>
                        <span>${child.learningPoints} Points</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-rupee-sign"></i>
                        <span>₹${child.budget}</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-trophy"></i>
                        <span>${child.activitiesCompleted} Activities</span>
                    </div>
                </div>
                <div class="child-details">
                    <p><strong>Favorite:</strong> ${child.favoriteSubject}</p>
                    <p><strong>Last Active:</strong> ${formatDate(child.lastActive)}</p>
                </div>
            </div>
            <div class="child-actions">
                <button onclick="adjustBudget('${child.name}')">Adjust Budget</button>
                <button onclick="viewProgress('${child.name}')">View Progress</button>
            </div>
        </div>
    `).join('');
}

function loadLearningStats() {
    const stats = parentData.learningStats;
    
    document.getElementById('total-points-earned').textContent = stats.totalPointsEarned;
    document.getElementById('activities-completed').textContent = stats.activitiesCompleted;
    document.getElementById('average-score').textContent = `${stats.averageScore}%`;
    document.getElementById('streak-days').textContent = `${stats.streakDays} days`;
}

function loadRecentPurchases() {
    const container = document.getElementById('recent-purchases');
    if (!container) return;
    
    container.innerHTML = parentData.recentPurchases.map(purchase => `
        <div class="purchase-item">
            <div class="purchase-info">
                <div class="purchase-child">${purchase.child}</div>
                <div class="purchase-item-name">${purchase.item}</div>
                <div class="purchase-amount">₹${purchase.amount.toLocaleString('en-IN')}</div>
                <div class="purchase-date">${formatDate(purchase.date)}</div>
            </div>
            <div class="purchase-status status-${purchase.status}">
                ${purchase.status.toUpperCase()}
            </div>
            ${purchase.status === 'pending' ? `
                <div class="purchase-actions">
                    <button onclick="approvePurchase('${purchase.child}', '${purchase.item}')" class="btn-approve">Approve</button>
                    <button onclick="denyPurchase('${purchase.child}', '${purchase.item}')" class="btn-deny">Deny</button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

function loadWishlistRequests() {
    const container = document.getElementById('wishlist-requests');
    if (!container) return;
    
    // Sample wishlist requests
    const wishlistRequests = [
        { child: "Emma", item: "Robot Building Kit", price: 4599, priority: "high" },
        { child: "Alex", item: "Musical Keyboard", price: 3299, priority: "medium" },
        { child: "Zoe", item: "Art Supplies Mega Set", price: 1799, priority: "low" }
    ];
    
    container.innerHTML = wishlistRequests.map(request => `
        <div class="wishlist-request">
            <div class="request-info">
                <div class="request-child">${request.child}</div>
                <div class="request-item">${request.item}</div>
                <div class="request-price">₹${request.price.toLocaleString('en-IN')}</div>
            </div>
            <div class="request-priority priority-${request.priority}">
                ${request.priority.toUpperCase()}
            </div>
            <div class="request-actions">
                <button onclick="approveWishlist('${request.child}', '${request.item}')" class="btn-approve">Approve</button>
                <button onclick="denyWishlist('${request.child}', '${request.item}')" class="btn-deny">Deny</button>
            </div>
        </div>
    `).join('');
}

// Parent action functions
function adjustBudget(childName) {
    const newBudget = prompt(`Enter new budget for ${childName}:`);
    if (newBudget && !isNaN(newBudget)) {
        showNotification(`Budget for ${childName} updated to ₹${parseInt(newBudget).toLocaleString('en-IN')}`);
        // Update in data
        const child = parentData.children.find(c => c.name === childName);
        if (child) {
            child.budget = parseInt(newBudget);
            loadChildrenOverview();
        }
    }
}

function viewProgress(childName) {
    showNotification(`Opening detailed progress report for ${childName}...`);
    // Implementation for detailed progress view
}

function approvePurchase(childName, itemName) {
    showNotification(`Purchase approved: ${itemName} for ${childName} ✅`);
    // Update purchase status
    const purchase = parentData.recentPurchases.find(p => p.child === childName && p.item === itemName);
    if (purchase) {
        purchase.status = 'approved';
        loadRecentPurchases();
    }
}

function denyPurchase(childName, itemName) {
    showNotification(`Purchase denied: ${itemName} for ${childName} ❌`);
    // Remove from pending purchases
    const index = parentData.recentPurchases.findIndex(p => p.child === childName && p.item === itemName);
    if (index > -1) {
        parentData.recentPurchases.splice(index, 1);
        loadRecentPurchases();
    }
}

function approveWishlist(childName, itemName) {
    showNotification(`Wishlist item approved: ${itemName} for ${childName} 💝`);
}

function denyWishlist(childName, itemName) {
    showNotification(`Wishlist item denied: ${itemName} for ${childName}`);
}

// Utility functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

function generateReport() {
    showNotification('Generating comprehensive learning report... 📊');
    // Implementation for report generation
}

function exportData() {
    showNotification('Exporting learning data... 💾');
    // Implementation for data export
}

function openSettings() {
    showNotification('Opening parental settings... ⚙️');
    // Implementation for settings modal
}

// Admin data management
const adminData = {
    totalUsers: 156,
    activeToday: 89,
    learningPointsEarned: 12450,
    averageEngagement: 87
};

// Initialize parent dashboard when loaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('parent-dashboard')) {
        loadParentDashboard();
    }
});

// Sample data generators for testing
function generateSampleLearningData() {
    return {
        weeklyProgress: [85, 90, 78, 92, 88, 95, 89],
        subjectScores: {
            math: 88,
            science: 92,
            english: 85,
            geography: 90,
            puzzles: 87,
            general: 89
        },
        recentActivities: [
            { date: '2024-01-15', activity: 'Math Challenge', score: 90, points: 5 },
            { date: '2024-01-14', activity: 'Science Explorer', score: 95, points: 5 },
            { date: '2024-01-14', activity: 'Word Wizard', score: 80, points: 4 },
            { date: '2024-01-13', activity: 'World Explorer', score: 92, points: 5 }
        ]
    };
}

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        parentData,
        adminData,
        loadParentDashboard,
        generateSampleLearningData
    };
}
