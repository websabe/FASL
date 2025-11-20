// ملف JavaScript الرئيسي للموقع
class FirstAidApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initAnimations();
        this.initScrollEffects();
        this.initStatsCounter();
        this.initNavigation();
        this.initImageViewer();
        this.initNotifications();
        this.initMobileMenu();
        this.initContactPage();
        this.highlightActiveLink();
    }

    setupEventListeners() {
        // تحميل الصفحة
        window.addEventListener('load', () => {
            this.hideLoader();
            this.initPageAnimations();
        });

        // التمرير
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });

        // تغيير حجم النافذة
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // الروابط
        document.addEventListener('click', (e) => {
            this.handleLinkClick(e);
        });

        // النماذج
        document.addEventListener('submit', (e) => {
            this.handleFormSubmit(e);
        });
    }

    initAnimations() {
        // حركات الدخول للعناصر
        const animateElements = document.querySelectorAll('[class*="animate-"]');
        animateElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.animationFillMode = 'forwards';
        });
    }

    initPageAnimations() {
        // تفعيل حركات العناصر عند تحميل الصفحة
        const animateElements = document.querySelectorAll('[class*="animate-"]');
        animateElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
            }, index * 100);
        });
    }

    initScrollEffects() {
        // تأثيرات التمرير
        const scrollElements = document.querySelectorAll('.scroll-reveal');

        const revealOnScroll = () => {
            scrollElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;

                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('revealed');
                }
            });
        };

        window.addEventListener('scroll', revealOnScroll);
        revealOnScroll(); // التحقق الأولي
    }

    initStatsCounter() {
        // عداد الإحصائيات
        const statsNumbers = document.querySelectorAll('.stats-number');
        let counted = false;

        const countUp = () => {
            if (counted) return;

            statsNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-count'));
                const duration = 2000; // 2 ثانية
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target;
                    }
                };

                updateCounter();
            });

            counted = true;
        };

        // تفعيل العداد عند الوصول للقسم
        const statsSection = document.querySelector('.stats-card');
        if (statsSection) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        countUp();
                        observer.unobserve(entry.target);
                    }
                });
            });

            observer.observe(statsSection.parentElement);
        }
    }

    initNavigation() {
        // تغيير شكل الهيدر عند التمرير
        const header = document.getElementById('header');

        const handleHeaderScroll = () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', handleHeaderScroll);
        handleHeaderScroll(); // التحقق الأولي
    }

    initImageViewer() {
        // معاينة الصور
        const images = document.querySelectorAll('img[data-viewable]');

        images.forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', () => {
                Utils.viewImage(img.src, img.alt);
            });
        });
    }

    initNotifications() {
        // نظام الإشعارات
        this.notificationQueue = [];
        this.isShowingNotification = false;
    }

    initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        // Create overlay if it doesn't exist
        let overlay = document.querySelector('.nav-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'nav-overlay';
            document.body.appendChild(overlay);

            overlay.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Toggle menu
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');

            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    initContactPage() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        // FAQ Toggle
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (!question) return;

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all other items
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                });

                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });

        // Contact Form Handling
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;

            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.disabled = true;

            try {
                // Simulate form submission
                await new Promise(resolve => setTimeout(resolve, 2000));

                // Show success message
                this.showNotification('تم إرسال رسالتك بنجاح! سنرد عليك خلال 24 ساعة.', 'success');

                // Reset form
                contactForm.reset();

            } catch (error) {
                this.showNotification('حدث خطأ أثناء إرسال الرسالة. حاول مرة أخرى.', 'error');
            } finally {
                // Reset submit button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    highlightActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');

            // Handle root path and index.html
            if (currentPath.endsWith('/') && linkPath === 'index.html') {
                link.classList.add('active');
            } else if (currentPath.includes(linkPath) && linkPath !== 'index.html') {
                link.classList.add('active');
            } else if (currentPath.endsWith(linkPath)) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    showNotification(message, type = 'info', duration = 3000) {
        this.notificationQueue.push({ message, type, duration });

        if (!this.isShowingNotification) {
            this.processNotificationQueue();
        }
    }

    async processNotificationQueue() {
        if (this.notificationQueue.length === 0) {
            this.isShowingNotification = false;
            return;
        }

        this.isShowingNotification = true;
        const { message, type, duration } = this.notificationQueue.shift();

        const notification = Utils.showNotification(message, type, duration);

        await Utils.delay(duration + 300);

        this.processNotificationQueue();
    }

    handleScroll() {
        // معالجة التمرير
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // إظهار زر العودة للأعلى
        const backToTop = document.getElementById('back-to-top');
        if (backToTop) {
            if (scrollTop > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    }

    handleResize() {
        // معالجة تغيير حجم النافذة
        this.adjustLayout();
    }

    adjustLayout() {
        // تعديل التخطيط حسب حجم الشاشة
        const isMobile = window.innerWidth < 768;
        const body = document.body;

        if (isMobile) {
            body.classList.add('mobile');
            body.classList.remove('desktop');
        } else {
            body.classList.add('desktop');
            body.classList.remove('mobile');
        }
    }

    handleLinkClick(e) {
        // معالجة النقر على الروابط
        const link = e.target.closest('a');
        if (!link) return;

        // معاينة الصور
        if (link.hasAttribute('data-image')) {
            e.preventDefault();
            const src = link.getAttribute('data-image');
            const alt = link.getAttribute('data-alt') || '';
            Utils.viewImage(src, alt);
            return;
        }

        // الروابط الخارجية
        if (link.hostname !== window.location.hostname) {
            if (!link.hasAttribute('target')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
            return;
        }

        // تتبع الأحداث
        Utils.trackEvent('link_click', {
            href: link.href,
            text: link.textContent.trim()
        });
    }

    handleFormSubmit(e) {
        // معالجة إرسال النماذج
        const form = e.target;

        // التحقق من صحة النموذج
        if (!this.validateForm(form)) {
            e.preventDefault();
            return;
        }

        // عرض رسالة تحميل
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'جاري الإرسال...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 2000);
        }
    }

    validateForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                this.showFieldError(field, 'هذا الحقل مطلوب');
                isValid = false;
            } else if (field.type === 'email' && !Utils.isValidEmail(field.value)) {
                this.showFieldError(field, 'البريد الإلكتروني غير صالح');
                isValid = false;
            } else {
                this.clearFieldError(field);
            }
        });

        return isValid;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);

        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        `;

        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#ef4444';
    }

    clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    showLoader() {
        const loader = Utils.showLoader('جاري التحميل...');
        this.currentLoader = loader;
    }

    hideLoader() {
        if (this.currentLoader) {
            Utils.hideLoader();
            this.currentLoader = null;
        }
    }

    // أدوات إضافية
    smoothScrollTo(element, offset = 0) {
        const targetPosition = element.offsetTop - offset;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    // إنشاء زر العودة للأعلى
    createBackToTopButton() {
        const button = document.createElement('button');
        button.id = 'back-to-top';
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'back-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        `;

        button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        document.body.appendChild(button);

        // إضافة الأنماط للحالة المرئية
        const style = document.createElement('style');
        style.textContent = `
            .back-to-top.visible {
                opacity: 1;
                visibility: visible;
            }
            .back-to-top:hover {
                background: var(--secondary-color);
                transform: translateY(-2px);
            }
        `;
        document.head.appendChild(style);
    }
}

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    window.firstAidApp = new FirstAidApp();

    // إنشاء زر العودة للأعلى
    window.firstAidApp.createBackToTopButton();

    // إضافة أنماط إضافية
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        /* أنماط إضافية للصفحة الرئيسية */
        .gradient-text {
            background: linear-gradient(45deg, #fff, #e2e8f0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .stats-card {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }
        
        .stats-card:hover {
            transform: translateY(-5px);
        }
        
        .stats-icon {
            font-size: 3rem;
            color: var(--primary-color);
            margin-bottom: 1rem;
        }
        
        .stats-number {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--dark-color);
            margin-bottom: 0.5rem;
        }
        
        .stats-label {
            color: var(--gray-600);
            font-weight: 500;
        }
        
        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .testimonial-card {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-left: 4px solid var(--primary-color);
        }
        
        .testimonial-content {
            margin-bottom: 1.5rem;
            font-style: italic;
            color: var(--gray-700);
            line-height: 1.6;
        }
        
        .testimonial-author {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .author-avatar {
            width: 50px;
            height: 50px;
            background: var(--primary-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.2rem;
        }
        
        .author-info h4 {
            margin: 0;
            color: var(--dark-color);
            font-weight: 600;
        }
        
        .author-info span {
            color: var(--gray-600);
            font-size: 0.9rem;
        }
        
        .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .social-links a {
            width: 40px;
            height: 40px;
            background: var(--gray-700);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            transition: all 0.3s ease;
        }
        
        .social-links a:hover {
            background: var(--primary-color);
            transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
            .testimonials-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .stats-card {
                padding: 1.5rem;
            }
            
            .stats-number {
                font-size: 2rem;
            }
        }
    `;
    document.head.appendChild(additionalStyles);
});

// تصدير للاستخدام الخارجي
window.FirstAidApp = FirstAidApp;