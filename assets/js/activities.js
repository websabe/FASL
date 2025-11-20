// ملف JavaScript خاص بالأنشطة التفاعلية
class ActivitiesManager {
    constructor() {
        this.currentActivity = null;
        this.userProgress = this.loadProgress();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeFeaturedActivity();
        this.updateAchievements();
    }

    setupEventListeners() {
        // أزرار بدء الأنشطة
        const startButtons = document.querySelectorAll('.start-activity-btn');
        startButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const activityCard = e.target.closest('.activity-card');
                const activityName = activityCard.querySelector('h3').textContent;
                this.startActivity(activityName);
            });
        });

        // أزرار التحديات
        const challengeButtons = document.querySelectorAll('.challenge-btn:not(.completed)');
        challengeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const challengeCard = e.target.closest('.challenge-card');
                const challengeName = challengeCard.querySelector('h3').textContent;
                this.startChallenge(challengeName);
            });
        });
    }

    initializeFeaturedActivity() {
        const choiceCards = document.querySelectorAll('.choice-card');
        const feedbackSection = document.getElementById('feedbackSection');

        choiceCards.forEach(card => {
            card.addEventListener('click', () => {
                this.handleChoice(card, feedbackSection);
            });
        });
    }

    handleChoice(selectedCard, feedbackSection) {
        const choice = selectedCard.dataset.choice;
        const isCorrect = selectedCard.dataset.correct === 'true';

        // إزالة التحديد من جميع الخيارات
        document.querySelectorAll('.choice-card').forEach(card => {
            card.classList.remove('selected', 'correct', 'incorrect', 'partial');
        });

        // تحديد الخيار المختار
        selectedCard.classList.add('selected');

        // إظهار النتيجة
        if (isCorrect) {
            selectedCard.classList.add('correct');
            this.showFeedback(feedbackSection, 'correct', 'إجابة ممتازة! 👏', 'غسل الجرح بالماء النظيف هو الخطوة الصحيحة الأولى. هذا يساعد على تنظيف الجرح ومنع العدوى.');
            this.updateProgress('featured-activity', true);
        } else if (choice === 'bandage') {
            selectedCard.classList.add('partial');
            this.showFeedback(feedbackSection, 'partial', 'إجابة جزئية! 🤔', 'وضع الضمادة فكرة جيدة، لكن يجب غسل الجرح أولاً. الترتيب الصحيح: غسل، ثم تجفيف، ثم التضميد.');
        } else {
            selectedCard.classList.add('incorrect');
            let message = '';
            if (choice === 'panic') {
                message = 'الصراخ لا يساعد! الهدوء مهم في المواقف الطارئة.';
            } else if (choice === 'ignore') {
                message = 'حتى الجروح البسيطة تحتاج للعناية لتجنب العدوى.';
            }
            this.showFeedback(feedbackSection, 'incorrect', 'حاول مرة أخرى! 💪', `الإجابة الصحيحة هي غسل الجرح. ${message}`);
        }
    }

    showFeedback(container, type, title, message) {
        const icons = {
            correct: 'fas fa-check-circle',
            incorrect: 'fas fa-times-circle',
            partial: 'fas fa-exclamation-circle'
        };

        const colors = {
            correct: '#22c55e',
            incorrect: '#ef4444',
            partial: '#f59e0b'
        };

        container.innerHTML = `
            <div class="feedback-content ${type}">
                <div class="feedback-icon">
                    <i class="${icons[type]}"></i>
                </div>
                <div class="feedback-text">
                    <h4 style="color: ${colors[type]}">${title}</h4>
                    <p>${message}</p>
                </div>
                <button class="feedback-next-btn" onclick="activitiesManager.nextScenario()">
                    التالي <i class="fas fa-arrow-left"></i>
                </button>
            </div>
        `;

        // إضافة الأنماط
        const style = document.createElement('style');
        style.textContent = `
            .feedback-content {
                background: white;
                padding: 2rem;
                border-radius: 12px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }
            
            .feedback-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
            }
            
            .feedback-content.correct .feedback-icon {
                color: #22c55e;
            }
            
            .feedback-content.incorrect .feedback-icon {
                color: #ef4444;
            }
            
            .feedback-content.partial .feedback-icon {
                color: #f59e0b;
            }
            
            .feedback-text h4 {
                margin: 0 0 1rem 0;
                font-size: 1.25rem;
            }
            
            .feedback-text p {
                color: var(--gray-600);
                line-height: 1.6;
                margin: 0;
            }
            
            .feedback-next-btn {
                background: var(--primary-color);
                color: white;
                border: none;
                padding: 0.75rem 1.5rem;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                margin-top: 1rem;
                transition: all 0.3s ease;
            }
            
            .feedback-next-btn:hover {
                background: var(--secondary-color);
                transform: translateY(-2px);
            }
        `;

        if (!document.querySelector('#feedback-styles')) {
            style.id = 'feedback-styles';
            document.head.appendChild(style);
        }
    }

    nextScenario() {
        Utils.showNotification('نشاط رائع! انتقل إلى النشاط التالي.', 'success');
        // هنا يمكن إضافة منطق الانتقال للسيناريو التالي
    }

    startActivity(activityName) {
        Utils.showNotification(`جاري تحميل نشاط: ${activityName}`, 'info');
        Utils.showLoader();
        
        // محاكاة تحميل النشاط
        setTimeout(() => {
            Utils.hideLoader();
            this.showActivityModal(activityName);
        }, 1500);
    }

    startChallenge(challengeName) {
        Utils.showNotification(`جاري تحميل تحدي: ${challengeName}`, 'info');
        Utils.showLoader();
        
        // محاكاة تحميل التحدي
        setTimeout(() => {
            Utils.hideLoader();
            this.showChallengeModal(challengeName);
        }, 1500);
    }

    showActivityModal(activityName) {
        const modal = document.createElement('div');
        modal.className = 'activity-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${activityName}</h3>
                    <button class="close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="activity-placeholder">
                        <i class="fas fa-gamepad"></i>
                        <h4>النشاط قيد التطوير</h4>
                        <p>سيتم إضافة هذا النشاط قريباً. شكراً لصبرك!</p>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary">حسناً</button>
                </div>
            </div>
        `;

        // إضافة الأنماط
        const style = document.createElement('style');
        style.textContent = `
            .activity-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
            }
            
            .modal-content {
                background: white;
                border-radius: 12px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
                z-index: 1;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid var(--gray-200);
            }
            
            .modal-header h3 {
                margin: 0;
                color: var(--dark-color);
            }
            
            .close-btn {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: var(--gray-500);
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .close-btn:hover {
                color: var(--danger-color);
            }
            
            .modal-body {
                padding: 2rem;
            }
            
            .activity-placeholder {
                text-align: center;
                padding: 2rem;
            }
            
            .activity-placeholder i {
                font-size: 4rem;
                color: var(--primary-color);
                margin-bottom: 1rem;
            }
            
            .activity-placeholder h4 {
                color: var(--dark-color);
                margin-bottom: 0.5rem;
            }
            
            .activity-placeholder p {
                color: var(--gray-600);
                margin: 0;
            }
            
            .modal-footer {
                padding: 1.5rem;
                border-top: 1px solid var(--gray-200);
                display: flex;
                justify-content: flex-end;
            }
        `;

        if (!document.querySelector('#modal-styles')) {
            style.id = 'modal-styles';
            document.head.appendChild(style);
        }

        document.body.appendChild(modal);

        // إضافة أحداث الإغلاق
        const closeBtn = modal.querySelector('.close-btn');
        const overlay = modal.querySelector('.modal-overlay');
        const okBtn = modal.querySelector('.btn');

        [closeBtn, overlay, okBtn].forEach(element => {
            element.addEventListener('click', () => {
                document.body.removeChild(modal);
            });
        });
    }

    showChallengeModal(challengeName) {
        // نفس منطق showActivityModal مع تعديلات بسيطة
        this.showActivityModal(challengeName);
    }

    updateProgress(activityId, completed) {
        if (!this.userProgress[activityId]) {
            this.userProgress[activityId] = {};
        }
        
        this.userProgress[activityId].completed = completed;
        this.userProgress[activityId].lastAttempt = new Date().toISOString();
        
        this.saveProgress();
    }

    updateAchievements() {
        // تحديث الإحصائيات بناءً على التقدم
        const completedActivities = Object.values(this.userProgress).filter(p => p.completed).length;
        const achievementNumber = document.querySelector('.achievement-card .achievement-number');
        
        if (achievementNumber && completedActivities > 0) {
            achievementNumber.textContent = completedActivities;
        }
    }

    loadProgress() {
        const saved = Utils.getFromStorage('userProgress', {});
        return saved;
    }

    saveProgress() {
        Utils.saveToStorage('userProgress', this.userProgress);
    }

    // نظام النقاط والمكافآت
    awardPoints(points, reason) {
        if (!this.userProgress.points) {
            this.userProgress.points = 0;
        }
        
        this.userProgress.points += points;
        this.saveProgress();
        
        Utils.showNotification(`+${points} نقطة! ${reason}`, 'success', 3000);
    }

    // نظام الشارات
    awardBadge(badgeName, description) {
        if (!this.userProgress.badges) {
            this.userProgress.badges = [];
        }
        
        const badge = {
            name: badgeName,
            description: description,
            earnedAt: new Date().toISOString()
        };
        
        this.userProgress.badges.push(badge);
        this.saveProgress();
        
        Utils.showNotification(`🎉 مبروك! لقد حصلت على شارة ${badgeName}`, 'success', 5000);
    }
}

// تهيئة مدير الأنشطة
document.addEventListener('DOMContentLoaded', () => {
    window.activitiesManager = new ActivitiesManager();
    
    // إضافة أنماط إضافية للصفحة
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        /* أنماط صفحة الأنشطة */
        .page-hero {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 8rem 0 4rem;
            color: white;
            text-align: center;
        }
        
        .page-title {
            font-size: 3rem;
            font-weight: 700;
            margin-bottom: 1rem;
        }
        
        .page-subtitle {
            font-size: 1.25rem;
            opacity: 0.9;
        }
        
        .featured-activity {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            margin-bottom: 3rem;
        }
        
        .activity-header {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 2rem;
            display: flex;
            align-items: center;
            gap: 2rem;
        }
        
        .activity-icon {
            width: 80px;
            height: 80px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            flex-shrink: 0;
        }
        
        .activity-info {
            flex: 1;
        }
        
        .activity-info h3 {
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
        }
        
        .activity-info p {
            opacity: 0.9;
            margin-bottom: 1rem;
        }
        
        .activity-meta {
            display: flex;
            gap: 1.5rem;
            font-size: 0.9rem;
        }
        
        .activity-meta span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .difficulty-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        
        .difficulty-badge.easy {
            background: #d1fae5;
            color: #065f46;
        }
        
        .difficulty-badge.medium {
            background: #fef3c7;
            color: #92400e;
        }
        
        .difficulty-badge.hard {
            background: #fee2e2;
            color: #991b1b;
        }
        
        .activity-content {
            padding: 2rem;
        }
        
        .scenario-card {
            background: var(--gray-50);
            border-radius: 12px;
            padding: 2rem;
            margin-bottom: 2rem;
            display: flex;
            align-items: center;
            gap: 2rem;
        }
        
        .scenario-image {
            width: 100px;
            height: 100px;
            background: var(--primary-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3rem;
            flex-shrink: 0;
        }
        
        .scenario-text {
            flex: 1;
        }
        
        .scenario-text h4 {
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .scenario-text p {
            color: var(--gray-700);
            line-height: 1.6;
            margin: 0;
        }
        
        .choices-section {
            margin-bottom: 2rem;
        }
        
        .choices-section h4 {
            color: var(--dark-color);
            margin-bottom: 1.5rem;
            text-align: center;
        }
        
        .choices-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }
        
        .choice-card {
            background: white;
            border: 2px solid var(--gray-200);
            border-radius: 12px;
            padding: 1.5rem;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
        }
        
        .choice-card:hover {
            border-color: var(--primary-color);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .choice-card.selected {
            border-color: var(--primary-color);
            background: var(--primary-color);
            color: white;
        }
        
        .choice-card.correct {
            border-color: var(--success-color);
            background: var(--success-color);
            color: white;
        }
        
        .choice-card.incorrect {
            border-color: var(--danger-color);
            background: var(--danger-color);
            color: white;
        }
        
        .choice-card.partial {
            border-color: var(--warning-color);
            background: var(--warning-color);
            color: white;
        }
        
        .choice-card i {
            font-size: 2rem;
            color: var(--primary-color);
        }
        
        .choice-card:hover i,
        .choice-card.selected i,
        .choice-card.correct i,
        .choice-card.incorrect i,
        .choice-card.partial i {
            color: white;
        }
        
        .choice-card span {
            font-weight: 500;
            line-height: 1.4;
        }
        
        .feedback-placeholder {
            text-align: center;
            padding: 3rem;
            color: var(--gray-500);
        }
        
        .feedback-placeholder i {
            font-size: 3rem;
            margin-bottom: 1rem;
        }
        
        .activities-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }
        
        .activity-card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            transition: transform 0.3s ease;
        }
        
        .activity-card:hover {
            transform: translateY(-5px);
        }
        
        .activity-header-card {
            padding: 2rem;
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        
        .activity-icon-card {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.5rem;
            flex-shrink: 0;
        }
        
        .activity-info-card {
            flex: 1;
        }
        
        .activity-info-card h3 {
            color: var(--dark-color);
            margin-bottom: 0.5rem;
        }
        
        .activity-info-card p {
            color: var(--gray-600);
            margin-bottom: 1rem;
            line-height: 1.5;
        }
        
        .activity-meta-card {
            display: flex;
            gap: 1rem;
            font-size: 0.9rem;
        }
        
        .activity-meta-card span {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            color: var(--gray-500);
        }
        
        .start-activity-btn {
            width: 100%;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 1rem;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .start-activity-btn:hover {
            background: var(--secondary-color);
        }
        
        .achievements-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .achievement-card {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            text-align: center;
            transition: transform 0.3s ease;
        }
        
        .achievement-card:hover {
            transform: translateY(-5px);
        }
        
        .achievement-icon {
            font-size: 3rem;
            color: var(--accent-color);
            margin-bottom: 1rem;
        }
        
        .achievement-number {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--dark-color);
            margin-bottom: 0.5rem;
        }
        
        .achievement-label {
            color: var(--gray-600);
            font-weight: 500;
        }
        
        .daily-challenges {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 2rem;
        }
        
        .challenge-card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            transition: transform 0.3s ease;
        }
        
        .challenge-card:hover {
            transform: translateY(-2px);
        }
        
        .challenge-card.completed {
            opacity: 0.7;
        }
        
        .challenge-header {
            padding: 1.5rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            border-bottom: 1px solid var(--gray-200);
        }
        
        .challenge-icon {
            width: 50px;
            height: 50px;
            background: var(--primary-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.2rem;
            flex-shrink: 0;
        }
        
        .challenge-card.completed .challenge-icon {
            background: var(--success-color);
        }
        
        .challenge-info {
            flex: 1;
        }
        
        .challenge-info h3 {
            margin: 0 0 0.25rem 0;
            color: var(--dark-color);
        }
        
        .challenge-date {
            color: var(--gray-500);
            font-size: 0.9rem;
        }
        
        .challenge-status {
            margin-left: auto;
        }
        
        .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        
        .status-badge.pending {
            background: #fef3c7;
            color: #92400e;
        }
        
        .status-badge.completed {
            background: #d1fae5;
            color: #065f46;
        }
        
        .challenge-content {
            padding: 1.5rem;
        }
        
        .challenge-content p {
            color: var(--gray-700);
            margin-bottom: 1rem;
            line-height: 1.6;
        }
        
        .challenge-stats {
            display: flex;
            gap: 1rem;
            color: var(--gray-500);
            font-size: 0.9rem;
        }
        
        .challenge-stats span {
            display: flex;
            align-items: center;
            gap: 0.25rem;
        }
        
        .challenge-btn {
            width: 100%;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 1rem;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .challenge-btn:hover {
            background: var(--secondary-color);
        }
        
        .challenge-btn.completed {
            background: var(--success-color);
            cursor: not-allowed;
        }
        
        .challenge-btn.completed:hover {
            background: var(--success-color);
        }
        
        @media (max-width: 768px) {
            .page-title {
                font-size: 2.5rem;
            }
            
            .activity-header {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            
            .scenario-card {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            
            .choices-grid {
                grid-template-columns: 1fr;
            }
            
            .activities-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .activity-header-card {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            
            .achievements-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 1rem;
            }
            
            .daily-challenges {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .challenge-header {
                flex-direction: column;
                text-align: center;
                gap: 1rem;
            }
            
            .challenge-status {
                margin-left: 0;
            }
        }
    `;
    
    if (!document.querySelector('#activities-styles')) {
        additionalStyles.id = 'activities-styles';
        document.head.appendChild(additionalStyles);
    }
});