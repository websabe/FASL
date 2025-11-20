// أدوات مساعدة عامة
class Utils {
    // تأخير التنفيذ
    static delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // إنشاء معرف فريد
    static generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
    
    // تنسيق التاريخ
    static formatDate(date) {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(date).toLocaleDateString('ar-SA', options);
    }
    
    // تحويل النص إلى عنوان URL صديق للبحث
    static slugify(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }
    
    // قص النص مع إضافة نقاط
    static truncate(text, length = 100) {
        if (text.length <= length) return text;
        return text.substr(0, length) + '...';
    }
    
    // تحويل الأرقام إلى كلمات عربية
    static numberToWords(num) {
        const ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
        const teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
        const tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
        
        if (num === 0) return 'صفر';
        if (num < 10) return ones[num];
        if (num < 20) return teens[num - 10];
        if (num < 100) {
            const ten = Math.floor(num / 10);
            const one = num % 10;
            return ones[one] + (one ? ' و' : '') + tens[ten];
        }
        return num.toString();
    }
    
    // التحقق من صحة البريد الإلكتروني
    static isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // التحقق من صحة رقم الهاتف
    static isValidPhone(phone) {
        const re = /^[\+]?[1-9][\d]{0,15}$/;
        return re.test(phone.replace(/\s/g, ''));
    }
    
    // حفظ البيانات في localStorage
    static saveToStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving to storage:', error);
            return false;
        }
    }
    
    // استرجاع البيانات من localStorage
    static getFromStorage(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (error) {
            console.error('Error getting from storage:', error);
            return defaultValue;
        }
    }
    
    // حذف البيانات من localStorage
    static removeFromStorage(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from storage:', error);
            return false;
        }
    }
    
    // إظهار إشعار
    static showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // إضافة الأنماط
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 1.5rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
        });
        
        // تحديد اللون حسب النوع
        const colors = {
            success: '#22c55e',
            error: '#ef4444',
            warning: '#eab308',
            info: '#3b82f6'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // إظهار الإشعار
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // إخفاء الإشعار بعد المدة المحددة
        const hideNotification = () => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        };
        
        const timeoutId = setTimeout(hideNotification, duration);
        
        // زر الإغلاق
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            margin-right: -0.5rem;
            marginLeft: 0.5rem;
            padding: 0;
            line-height: 1;
        `;
        
        closeBtn.addEventListener('click', () => {
            clearTimeout(timeoutId);
            hideNotification();
        });
        
        return notification;
    }
    
    // إنشاء نموذج معاينة الصورة
    static createImageViewer() {
        const viewer = document.createElement('div');
        viewer.className = 'image-viewer';
        viewer.innerHTML = `
            <div class="image-viewer-overlay"></div>
            <div class="image-viewer-content">
                <button class="image-viewer-close">&times;</button>
                <img class="image-viewer-image" src="" alt="">
            </div>
        `;
        
        // إضافة الأنماط
        const styles = `
            .image-viewer {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: none;
                align-items: center;
                justify-content: center;
            }
            .image-viewer.active {
                display: flex;
            }
            .image-viewer-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
            }
            .image-viewer-content {
                position: relative;
                z-index: 1;
                max-width: 90%;
                max-height: 90%;
            }
            .image-viewer-image {
                width: 100%;
                height: 100%;
                object-fit: contain;
                border-radius: 8px;
            }
            .image-viewer-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
                z-index: 2;
            }
        `;
        
        if (!document.querySelector('#image-viewer-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'image-viewer-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
        
        document.body.appendChild(viewer);
        
        // إضافة الأحداث
        const overlay = viewer.querySelector('.image-viewer-overlay');
        const closeBtn = viewer.querySelector('.image-viewer-close');
        
        [overlay, closeBtn].forEach(element => {
            element.addEventListener('click', () => {
                viewer.classList.remove('active');
            });
        });
        
        return viewer;
    }
    
    // عرض صورة في المعاينة
    static viewImage(src, alt = '') {
        let viewer = document.querySelector('.image-viewer');
        if (!viewer) {
            viewer = this.createImageViewer();
        }
        
        const image = viewer.querySelector('.image-viewer-image');
        image.src = src;
        image.alt = alt;
        
        viewer.classList.add('active');
    }
    
    // إنشاء عنصر تحميل
    static createLoader(text = 'جاري التحميل...') {
        const loader = document.createElement('div');
        loader.className = 'loader-overlay';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loading-spinner"></div>
                <p class="loader-text">${text}</p>
            </div>
        `;
        
        Object.assign(loader.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '9999'
        });
        
        return loader;
    }
    
    // إظهار وإخفاء التحميل
    static showLoader(text) {
        const existingLoader = document.querySelector('.loader-overlay');
        if (existingLoader) {
            existingLoader.remove();
        }
        
        const loader = this.createLoader(text);
        document.body.appendChild(loader);
        
        return loader;
    }
    
    static hideLoader() {
        const loader = document.querySelector('.loader-overlay');
        if (loader) {
            loader.remove();
        }
    }
    
    // تسجيل الأخطاء
    static logError(error, context = '') {
        console.error(`Error in ${context}:`, error);
        
        // في بيئة الإنتاج، يمكن إرسال الأخطاء إلى خدمة تتبع الأخطاء
        if (window.location.hostname !== 'localhost') {
            // هنا يمكن إرسال الخطأ إلى خدمة مثل Sentry
        }
    }
    
    // تعقب الأحداث
    static trackEvent(eventName, properties = {}) {
        // في بيئة الإنتاج، يمكن إرسال الأحداث إلى خدمة تحليلات
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, properties);
        }
        
        console.log('Event tracked:', eventName, properties);
    }
}

// تصدير للاستخدام في الملفات الأخرى
window.Utils = Utils;