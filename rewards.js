// Rewards and Notifications Management

// Initialize notifications array
if (typeof rewardNotifications === 'undefined') {
    let rewardNotifications = [];
}

// Rewards section functions
function updateRewardsPointsDisplay() {
    document.getElementById('rewards-points-count').textContent = learningPoints;
    document.getElementById('rewards-budget-amount').textContent = budget;
    document.getElementById('total-converted-money').textContent = totalConvertedMoney;
}

function loadRewardNotifications() {
    const container = document.getElementById('notifications-container');
    
    if (!container) return;
    
    if (rewardNotifications.length === 0) {
        container.innerHTML = `
            <div class="empty-notifications">
                <i class="fas fa-bell-slash"></i>
                <h3>No notifications yet</h3>
                <p>Complete learning activities to see your achievements here!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = rewardNotifications.map(notification => `
        <div class="notification-card ${notification.seen ? 'seen' : 'new'}" 
             style="border-left: 4px solid ${notification.color}"
             onclick="markNotificationSeen(${notification.id})">
            <div class="notification-header">
                <div class="notification-icon" style="color: ${notification.color}">
                    <i class="${notification.icon}"></i>
                </div>
                <div class="notification-time">
                    ${formatTimeAgo(notification.timestamp)}
                </div>
            </div>
            <div class="notification-content">
                <h4>${notification.title}</h4>
                <p>${notification.description}</p>
            </div>
            ${!notification.seen ? '<div class="new-badge">NEW</div>' : ''}
        </div>
    `).join('');
    
    updateNotificationsBadge();
}

function markNotificationSeen(notificationId) {
    const notification = rewardNotifications.find(n => n.id === notificationId);
    if (notification && !notification.seen) {
        notification.seen = true;
        loadRewardNotifications();
    }
}

function markAllNotificationsSeen() {
    rewardNotifications.forEach(notification => {
        notification.seen = true;
    });
    loadRewardNotifications();
    showNotification('All notifications marked as read! 📖');
}

function clearAllNotifications() {
    rewardNotifications = [];
    loadRewardNotifications();
    showNotification('All notifications cleared! 🗑️');
}

function updateNotificationsBadge() {
    const unseenCount = rewardNotifications.filter(n => !n.seen).length;
    const badge = document.querySelector('.notifications-badge');
    
    if (badge) {
        if (unseenCount > 0) {
            badge.textContent = unseenCount;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return time.toLocaleDateString();
}

// Achievement system
function checkAndAwardAchievements() {
    const achievements = {
        'first_point': {
            title: 'First Steps! 👶',
            description: 'Earned your first learning point!',
            condition: () => learningPoints >= 1,
            icon: 'fas fa-baby',
            color: '#e74c3c'
        },
        'ten_points': {
            title: 'Learning Star! ⭐',
            description: 'Earned 10 learning points!',
            condition: () => learningPoints >= 10,
            icon: 'fas fa-star',
            color: '#f39c12'
        },
        'fifty_points': {
            title: 'Knowledge Master! 🎓',
            description: 'Earned 50 learning points!',
            condition: () => learningPoints >= 50,
            icon: 'fas fa-graduation-cap',
            color: '#9b59b6'
        },
        'first_conversion': {
            title: 'Money Maker! 💰',
            description: 'Converted your first learning points to money!',
            condition: () => totalConvertedMoney > 0,
            icon: 'fas fa-coins',
            color: '#f1c40f'
        },
        'big_spender': {
            title: 'Shopping Expert! 🛒',
            description: 'Added items worth ₹500+ to your cart!',
            condition: () => getCartTotal() >= 500,
            icon: 'fas fa-shopping-bag',
            color: '#27ae60'
        }
    };
    
    // Check which achievements are earned
    Object.keys(achievements).forEach(achievementId => {
        const achievement = achievements[achievementId];
        const alreadyAwarded = rewardNotifications.some(n => 
            n.type === 'achievement' && n.achievementId === achievementId
        );
        
        if (!alreadyAwarded && achievement.condition()) {
            // Award achievement
            const notification = {
                id: Date.now() + Math.random(),
                type: 'achievement',
                achievementId: achievementId,
                title: `🏆 Achievement Unlocked!`,
                description: `${achievement.title} - ${achievement.description}`,
                timestamp: new Date().toISOString(),
                seen: false,
                icon: achievement.icon,
                color: achievement.color
            };
            
            rewardNotifications.unshift(notification);
            showNotification(`🏆 Achievement: ${achievement.title}`, 'success');
        }
    });
}

// Learning streak system
let learningStreak = 0;
let lastLearningDate = null;

function updateLearningStreak() {
    const today = new Date().toDateString();
    
    if (lastLearningDate === today) {
        // Already learned today
        return;
    }
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (lastLearningDate === yesterday.toDateString()) {
        // Continuing streak
        learningStreak++;
    } else if (lastLearningDate === null || lastLearningDate !== today) {
        // Starting new streak
        learningStreak = 1;
    } else {
        // Streak broken
        learningStreak = 1;
    }
    
    lastLearningDate = today;
    
    // Award streak notifications
    if (learningStreak > 1) {
        const notification = {
            id: Date.now(),
            type: 'streak',
            title: `🔥 ${learningStreak} Day Streak!`,
            description: `Amazing! You've been learning for ${learningStreak} days in a row!`,
            timestamp: new Date().toISOString(),
            seen: false,
            icon: 'fas fa-fire',
            color: '#e67e22'
        };
        
        rewardNotifications.unshift(notification);
    }
    
    // Update display
    document.getElementById('learning-streak').textContent = learningStreak;
}

// Weekly summary
function generateWeeklySummary() {
    const thisWeek = rewardNotifications.filter(n => {
        const notificationDate = new Date(n.timestamp);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return notificationDate > weekAgo;
    });
    
    const pointsEarned = thisWeek.filter(n => n.type === 'learning_point').length;
    const moneyConverted = thisWeek
        .filter(n => n.type === 'points_converted')
        .reduce((total, n) => {
            const match = n.description.match(/₹(\d+)/);
            return total + (match ? parseInt(match[1]) : 0);
        }, 0);
    
    const summary = {
        pointsEarned,
        moneyConverted,
        activitiesCompleted: thisWeek.filter(n => n.type === 'learning_point').length,
        achievements: thisWeek.filter(n => n.type === 'achievement').length
    };
    
    if (pointsEarned > 0) {
        const notification = {
            id: Date.now(),
            type: 'weekly_summary',
            title: '📊 Weekly Learning Summary',
            description: `This week: ${pointsEarned} points earned, ₹${moneyConverted} converted, ${summary.achievements} achievements unlocked!`,
            timestamp: new Date().toISOString(),
            seen: false,
            icon: 'fas fa-chart-bar',
            color: '#3498db'
        };
        
        rewardNotifications.unshift(notification);
        loadRewardNotifications();
    }
}

// Auto-check achievements when points or money changes
function checkRewardsSystem() {
    checkAndAwardAchievements();
    updateLearningStreak();
    updateNotificationsBadge();
}

// Initialize rewards system
function initializeRewardsSystem() {
    // Add sample notifications if none exist
    if (rewardNotifications.length === 0) {
        rewardNotifications = [
            {
                id: Date.now(),
                type: 'welcome',
                title: 'Welcome to Learn & Shop! 🎉',
                description: 'Start learning to earn points and unlock amazing rewards!',
                timestamp: new Date().toISOString(),
                seen: false,
                icon: 'fas fa-gift',
                color: '#e74c3c'
            }
        ];
    }
    
    updateRewardsPointsDisplay();
    loadRewardNotifications();
    checkRewardsSystem();
}

// Export functions for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadRewardNotifications,
        updateRewardsPointsDisplay,
        checkRewardsSystem,
        initializeRewardsSystem
    };
}
