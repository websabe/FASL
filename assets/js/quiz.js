// ملف JavaScript خاص بالاختبار التفاعلي
class QuizManager {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.startTime = null;
        this.timer = null;
        this.quizzes = this.initializeQuizzes();
        this.userProgress = this.loadProgress();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeQuizSelection();
    }

    initializeQuizzes() {
        return {
            basic: {
                title: 'الاختبار الأساسي',
                description: 'اختبر معرفتك بالمفاهيم الأساسية',
                timeLimit: 300, // 5 دقائق
                questions: [
                    {
                        question: 'ما هي الخطوة الأولى التي يجب اتخاذها عند مواجهة حادث؟',
                        options: [
                            'الاقتراب فوراً من المصاب',
                            'تقييم الموقف والتأكد من السلامة',
                            'الصراخ والاستنجاد',
                            'الاتصال بالطوارئ فوراً'
                        ],
                        correct: 1,
                        explanation: 'الخطوة الأولى دائماً هي التأكد من سلامة المكان قبل تقديم المساعدة.'
                    },
                    {
                        question: 'ما هو الوقت المناسب لغسل الجرح البسيط؟',
                        options: [
                            'لا يحتاج لغسل',
                            '5-10 دقائق',
                            '2-3 دقائق',
                            'حتى يتوقف النزيف'
                        ],
                        correct: 2,
                        explanation: 'غسل الجرح لمدة 2-3 دقائق بالماء النظيف يكفي لتنظيفه.'
                    },
                    {
                        question: 'ما هو الرقم الصحيح للاتصال بالإسعاف في السعودية؟',
                        options: [
                            '911',
                            '999',
                            '112',
                            '101'
                        ],
                        correct: 1,
                        explanation: 'رقم الإسعاف في السعودية هو 999.'
                    },
                    {
                        question: 'عند نزيف الأنف، ما هو الوضع الصحيح للمصاب؟',
                        options: [
                            'الاستلقاء على الظهر',
                            'الانحناء للأمام قليلاً',
                            'الوقوف بشكل مستقيم',
                            'الاستلقاء على البطن'
                        ],
                        correct: 1,
                        explanation: 'يجب أن ينحني المصاب للأمام قليلاً لمنع ابتلاع الدم.'
                    },
                    {
                        question: 'ما هي درجة الحرارة المناسبة للماء عند تهدئة الحروق؟',
                        options: [
                            'الماء البارد جداً',
                            'الماء الفاتر (15-25 درجة)',
                            'الماء الساخن',
                            'الماء الجاري فقط'
                        ],
                        correct: 1,
                        explanation: 'الماء الفاتر هو الأفضل لتهدئة الحروق دون التسبب بضرر إضافي.'
                    },
                    {
                        question: 'كم من الوقت يجب تطبيق الضغط على الجرح لإيقاف النزيف؟',
                        options: [
                            '1-2 دقيقة',
                            '5-10 دقائق',
                            '15-20 دقيقة',
                            'حتى يصل المسعف'
                        ],
                        correct: 2,
                        explanation: 'تطبيق ضغط مستمر لمدة 15-20 دقيقة يساعد على إيقاف النزيف.'
                    },
                    {
                        question: 'ما هو أول شيء يجب فعله عند دخول شخص ما في غيبوبة؟',
                        options: [
                            'سكب الماء على الوجه',
                            'تحريكه بقوة',
                            'التحقق من التنفس وطلب المساعدة',
                            'إعطاءه مشروبات سكرية'
                        ],
                        correct: 2,
                        explanation: 'التحقق من التنفس وطلب المساعدة الفورية هو الأهم.'
                    },
                    {
                        question: 'ما هي المدة المناسبة لتطبيق كمادات باردة على الكدمات؟',
                        options: [
                            '5-10 دقائق',
                            '15-20 دقيقة',
                            '30-45 دقيقة',
                            'ساعة كاملة'
                        ],
                        correct: 1,
                        explanation: '15-20 دقيقة من الكمادات الباردة تكفي لتقليل التورم.'
                    },
                    {
                        question: 'ما الذي يجب فعله إذا ابتلع طفل شيئاً صغيراً؟',
                        options: [
                            'إعطاءه ماء كثيراً',
                            'الضغط على بطنه',
                            'طلب المساعدة الطبية فوراً',
                            'إعطاءه طعام لدفق الشيء'
                        ],
                        correct: 2,
                        explanation: 'طلب المساعدة الطبية الفورية دائماً هو الأفضل في حالات البلع.'
                    },
                    {
                        question: 'ما هو العنصر الأساسي الذي يجب أن يحتويه كل صندوق إسعافات أولية منزلي؟',
                        options: [
                            'الأدوية فقط',
                            'الضمادات والشاش الطبي فقط',
                            'مقص، شاش، ضمادات، مطهر',
                            'الأدوات الحادة فقط'
                        ],
                        correct: 2,
                        explanation: 'صندوق الإسعافات يجب أن يحتوي على مجموعة متنوعة من الضمادات والشاش والمطهرات.'
                    }
                ]
            },
            wounds: {
                title: 'اختبار الجروح',
                description: 'اختبر معرفتك بأنواع الجروح وكيفية التعامل معها',
                timeLimit: 420, // 7 دقائق
                questions: [
                    {
                        question: 'ما هو الفرق بين الجرح السطحي والعميق؟',
                        options: [
                            'لا يوجد فرق',
                            'السطحي يؤثر على الطبقات الخارجية فقط',
                            'العميق ينزف أكثر فقط',
                            'السطحي أكثر خطورة'
                        ],
                        correct: 1,
                        explanation: 'الجروح السطحية تؤثر على الطبقات الخارجية من الجلد فقط.'
                    },
                    {
                        question: 'ما نوع الضمادة المناسبة للجرح في اليد؟',
                        options: [
                            'ضمادة كبيرة جداً',
                            'ضمادة ملائمة لحجم الجرح',
                            'أي ضمادة متوفرة',
                            'لا تحتاج ضمادة'
                        ],
                        correct: 1,
                        explanation: 'اختيار ضمادة ملائمة لحجم الجرش يضمن التغطية الجيدة دون إهدار.'
                    }
                    // يمكن إضافة المزيد من الأسئلة
                ]
            },
            emergency: {
                title: 'اختبار الطوارئ',
                description: 'اختبر معرفتك بالمواقف الطارئة وكيفية الاتصال بالمساعدة',
                timeLimit: 600, // 10 دقائق
                questions: [
                    {
                        question: 'ما هي المعلومات الأساسية التي يجب تقديمها عند الاتصال بالطوارئ؟',
                        options: [
                            'الاسم فقط',
                            'الموقع ونوع الحادث والحالة العامة',
                            'الوقت فقط',
                            'عدد المصابين فقط'
                        ],
                        correct: 1,
                        explanation: 'يجب تقديم الموقع الدقيق، نوع الحادث، وحالة المصاب العامة.'
                    }
                    // يمكن إضافة المزيد من الأسئلة
                ]
            },
            comprehensive: {
                title: 'الاختبار الشامل',
                description: 'اختبار متقدم يغطي جميع جوانب الإسعافات الأولية',
                timeLimit: 900, // 15 دقيقة
                questions: [
                    {
                        question: 'في حالة التسمم، ما هو أول إجراء يجب اتخاذه؟',
                        options: [
                            'إعطاء الماء للشرب',
                            'محاولة إحداث القيء',
                            'الاتصال بالمركز الوطني للتسمم فوراً',
                            'انتظار ظهور الأعراض'
                        ],
                        correct: 2,
                        explanation: 'الاتصال الفوري بمركز التسمم هو الأهم لتلقي الإرشاد الصحيح.'
                    }
                    // يمكن إضافة المزيد من الأسئلة
                ]
            }
        };
    }

    setupEventListeners() {
        // أزرار بدء الاختبارات
        const startButtons = document.querySelectorAll('.start-quiz-btn');
        startButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const quizCard = e.target.closest('.quiz-card');
                const quizType = quizCard.dataset.quiz;
                this.startQuiz(quizType);
            });
        });

        // أزرار التحكم في الاختبار
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousQuestion());
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
    }

    initializeQuizSelection() {
        // يمكن إضافة منطق إضافي لتهيئة صفحة اختيار الاختبار
    }

    startQuiz(quizType) {
        this.currentQuiz = this.quizzes[quizType];
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.startTime = new Date();

        if (!this.currentQuiz) {
            Utils.showNotification('الاختبار غير متوفر حالياً', 'error');
            return;
        }

        // إظهار قسم الاختبار وإخفاء باقي الأقسام
        document.getElementById('quizSelection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('quizSection').style.display = 'block';

        // تحديث معلومات الاختبار
        document.getElementById('currentQuizTitle').textContent = this.currentQuiz.title;
        document.getElementById('currentQuizDescription').textContent = this.currentQuiz.description;
        document.getElementById('totalQuestions').textContent = this.currentQuiz.questions.length;

        // بدء المؤقت
        this.startTimer();

        // عرض أول سؤال
        this.displayQuestion();

        Utils.showNotification(`بدء اختبار: ${this.currentQuiz.title}`, 'info');
    }

    startTimer() {
        const timeLimit = this.currentQuiz.timeLimit;
        const timerDisplay = document.getElementById('timer');
        
        let timeLeft = timeLimit;
        
        this.timer = setInterval(() => {
            timeLeft--;
            
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (timeLeft <= 0) {
                this.finishQuiz();
            }
        }, 1000);
    }

    displayQuestion() {
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        const container = document.getElementById('questionContainer');
        
        // تحديث شريط التقدم
        const progress = ((this.currentQuestionIndex + 1) / this.currentQuiz.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;

        // عرض السؤال
        container.innerHTML = `
            <div class="question-card">
                <div class="question-header">
                    <span class="question-number">سؤال ${this.currentQuestionIndex + 1}</span>
                    <span class="question-type">اختر الإجابة الصحيحة</span>
                </div>
                
                <div class="question-content">
                    <h3>${question.question}</h3>
                </div>
                
                <div class="options-container">
                    ${question.options.map((option, index) => `
                        <div class="option-item" data-option="${index}">
                            <div class="option-radio">
                                <div class="radio-circle"></div>
                            </div>
                            <div class="option-text">${option}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // إضافة أحداث الخيارات
        const options = container.querySelectorAll('.option-item');
        options.forEach(option => {
            option.addEventListener('click', () => this.selectOption(option));
        });

        // تحديث أزرار التحكم
        this.updateControlButtons();

        // إذا كان هناك إجابة محفوظة، تحديدها
        if (this.userAnswers[this.currentQuestionIndex] !== undefined) {
            const savedAnswer = this.userAnswers[this.currentQuestionIndex];
            const selectedOption = container.querySelector(`[data-option="${savedAnswer}"]`);
            if (selectedOption) {
                this.selectOption(selectedOption);
            }
        }
    }

    selectOption(optionElement) {
        // إزالة التحديد من جميع الخيارات
        const allOptions = document.querySelectorAll('.option-item');
        allOptions.forEach(opt => opt.classList.remove('selected'));

        // تحديد الخيار المختار
        optionElement.classList.add('selected');

        // حفظ الإجابة
        const optionIndex = parseInt(optionElement.dataset.option);
        this.userAnswers[this.currentQuestionIndex] = optionIndex;

        // تحديث زر التالي
        document.getElementById('nextBtn').disabled = false;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.currentQuiz.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    updateControlButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        // زر السابق
        prevBtn.disabled = this.currentQuestionIndex === 0;

        // زر التالي
        const hasAnswer = this.userAnswers[this.currentQuestionIndex] !== undefined;
        nextBtn.disabled = !hasAnswer;
        
        if (this.currentQuestionIndex === this.currentQuiz.questions.length - 1) {
            nextBtn.innerHTML = `
                إنهاء الاختبار
                <i class="fas fa-check"></i>
            `;
        } else {
            nextBtn.innerHTML = `
                التالي
                <i class="fas fa-arrow-left"></i>
            `;
        }
    }

    finishQuiz() {
        // إيقاف المؤقت
        if (this.timer) {
            clearInterval(this.timer);
        }

        // حساب النتائج
        const results = this.calculateResults();
        
        // عرض النتائج
        this.displayResults(results);

        // تحديث التقدم
        this.updateUserProgress(results);

        // إظهار قسم النتائج
        document.getElementById('quizSection').style.display = 'none';
        document.getElementById('resultsSection').style.display = 'block';

        Utils.showNotification('تهانينا! لقد أكملت الاختبار', 'success');
    }

    calculateResults() {
        let correctAnswers = 0;
        const totalQuestions = this.currentQuiz.questions.length;

        this.currentQuiz.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            if (userAnswer === question.correct) {
                correctAnswers++;
            }
        });

        const score = Math.round((correctAnswers / totalQuestions) * 100);
        const endTime = new Date();
        const timeTaken = Math.floor((endTime - this.startTime) / 1000);

        return {
            score,
            correctAnswers,
            incorrectAnswers: totalQuestions - correctAnswers,
            totalQuestions,
            timeTaken,
            passed: score >= 60 // النجاح بنسبة 60% فأعلى
        };
    }

    displayResults(results) {
        // تحديث العلامة والرسالة
        document.getElementById('finalScore').textContent = results.score;
        
        let message = '';
        let iconClass = '';
        
        if (results.score >= 90) {
            message = 'ممتاز! أداء رائع جداً 👏';
            iconClass = 'fas fa-trophy';
        } else if (results.score >= 80) {
            message = 'أحسنت! أداء ممتاز 😊';
            iconClass = 'fas fa-star';
        } else if (results.score >= 70) {
            message = 'جيد جداً! أداء قوي 💪';
            iconClass = 'fas fa-thumbs-up';
        } else if (results.score >= 60) {
            message = 'جيد! استمر في التعلم 📚';
            iconClass = 'fas fa-smile';
        } else {
            message = 'حاول مرة أخرى! التدريب يجعلك أفضل 🎯';
            iconClass = 'fas fa-heart';
        }

        document.getElementById('scoreMessage').textContent = message;
        document.getElementById('resultIcon').innerHTML = `<i class="${iconClass}"></i>`;

        // تحديث الإحصائيات
        document.getElementById('correctAnswers').textContent = results.correctAnswers;
        document.getElementById('incorrectAnswers').textContent = results.incorrectAnswers;

        // تحويل الوقت إلى دقائق وثواني
        const minutes = Math.floor(results.timeTaken / 60);
        const seconds = results.timeTaken % 60;
        document.getElementById('timeTaken').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // إضافة أحداث الأزرار
        document.getElementById('reviewBtn').addEventListener('click', () => this.reviewAnswers());
        document.getElementById('retakeBtn').addEventListener('click', () => this.retakeQuiz());
        document.getElementById('shareBtn').addEventListener('click', () => this.shareResults(results));

        // إضافة الأنماط الديناميكية
        this.addResultsStyles();
    }

    addResultsStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .results-container {
                max-width: 800px;
                margin: 0 auto;
                background: white;
                border-radius: 12px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                overflow: hidden;
            }
            
            .results-header {
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                color: white;
                text-align: center;
                padding: 3rem 2rem;
            }
            
            .result-icon {
                font-size: 4rem;
                margin-bottom: 1rem;
            }
            
            .results-header h2 {
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }
            
            .results-header p {
                opacity: 0.9;
                font-size: 1.1rem;
            }
            
            .results-content {
                padding: 3rem 2rem;
            }
            
            .score-display {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 3rem;
                margin-bottom: 3rem;
                padding: 2rem;
                background: var(--gray-50);
                border-radius: 12px;
            }
            
            .score-circle {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--success-color), var(--primary-color));
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: white;
            }
            
            .score-number {
                font-size: 2.5rem;
                font-weight: 700;
                line-height: 1;
            }
            
            .score-label {
                font-size: 1.2rem;
                font-weight: 500;
            }
            
            .score-text h3 {
                color: var(--dark-color);
                margin-bottom: 0.5rem;
                font-size: 1.5rem;
            }
            
            .score-text p {
                color: var(--gray-600);
                font-size: 1.1rem;
                margin: 0;
            }
            
            .results-stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1.5rem;
                margin-bottom: 3rem;
            }
            
            .stat-card {
                background: var(--gray-50);
                padding: 1.5rem;
                border-radius: 12px;
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 1rem;
            }
            
            .stat-card i {
                font-size: 2rem;
            }
            
            .stat-card:nth-child(1) i {
                color: var(--success-color);
            }
            
            .stat-card:nth-child(2) i {
                color: var(--danger-color);
            }
            
            .stat-card:nth-child(3) i {
                color: var(--primary-color);
            }
            
            .stat-info {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
            }
            
            .stat-number {
                font-size: 1.5rem;
                font-weight: 700;
                color: var(--dark-color);
            }
            
            .stat-label {
                color: var(--gray-600);
                font-size: 0.9rem;
            }
            
            .performance-analysis {
                margin-bottom: 3rem;
            }
            
            .performance-analysis h3 {
                color: var(--dark-color);
                margin-bottom: 1.5rem;
                text-align: center;
            }
            
            .analysis-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 2rem;
            }
            
            .analysis-item {
                background: var(--gray-50);
                padding: 1.5rem;
                border-radius: 12px;
                display: flex;
                align-items: center;
                gap: 1rem;
            }
            
            .analysis-icon {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
                color: white;
                flex-shrink: 0;
            }
            
            .analysis-item:nth-child(1) .analysis-icon {
                background: var(--success-color);
            }
            
            .analysis-item:nth-child(2) .analysis-icon {
                background: var(--warning-color);
            }
            
            .analysis-content h4 {
                color: var(--dark-color);
                margin-bottom: 0.5rem;
            }
            
            .analysis-content p {
                color: var(--gray-600);
                margin: 0;
                font-size: 0.9rem;
            }
            
            .earned-badges {
                margin-bottom: 3rem;
            }
            
            .earned-badges h3 {
                color: var(--dark-color);
                margin-bottom: 1.5rem;
                text-align: center;
            }
            
            .badges-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 1.5rem;
            }
            
            .badge-item {
                background: linear-gradient(135deg, var(--accent-color), #f59e0b);
                color: white;
                padding: 1.5rem;
                border-radius: 12px;
                display: flex;
                align-items: center;
                gap: 1rem;
            }
            
            .badge-icon {
                width: 50px;
                height: 50px;
                background: rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.5rem;
            }
            
            .badge-info h4 {
                margin: 0 0 0.25rem 0;
                font-size: 1.1rem;
            }
            
            .badge-info p {
                margin: 0;
                opacity: 0.9;
                font-size: 0.9rem;
            }
            
            .results-actions {
                display: flex;
                gap: 1rem;
                justify-content: center;
                flex-wrap: wrap;
            }
            
            .action-btn {
                padding: 0.75rem 1.5rem;
                border: none;
                border-radius: 8px;
                font-weight: 600;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                transition: all 0.3s ease;
                text-decoration: none;
            }
            
            .action-btn.primary {
                background: var(--primary-color);
                color: white;
            }
            
            .action-btn.secondary {
                background: var(--gray-600);
                color: white;
            }
            
            .action-btn.share {
                background: var(--secondary-color);
                color: white;
            }
            
            .action-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            }
        `;

        if (!document.querySelector('#results-styles')) {
            style.id = 'results-styles';
            document.head.appendChild(style);
        }
    }

    updateUserProgress(results) {
        if (!this.userProgress.quizzes) {
            this.userProgress.quizzes = {};
        }

        const quizName = this.currentQuiz.title;
        
        if (!this.userProgress.quizzes[quizName]) {
            this.userProgress.quizzes[quizName] = {
                attempts: 0,
                bestScore: 0,
                totalScore: 0,
                badges: []
            };
        }

        const quizProgress = this.userProgress.quizzes[quizName];
        quizProgress.attempts++;
        quizProgress.totalScore += results.score;
        
        if (results.score > quizProgress.bestScore) {
            quizProgress.bestScore = results.score;
        }

        // منح الشارات
        this.awardBadges(results, quizProgress);

        // منح النقاط
        const points = Math.floor(results.score / 10) * 10; // 10 نقطة لكل 10% من النجاح
        this.awardPoints(points, `لإكمال اختبار ${quizName}`);

        this.saveProgress();
    }

    awardBadges(results, quizProgress) {
        const badges = [];

        // شارة المبتدئ الناجح
        if (quizProgress.attempts === 1 && results.passed) {
            badges.push('المبتدئ الناجح');
        }

        // شارة الدقة العالية
        if (results.score >= 80) {
            badges.push('الدقة العالية');
        }

        // شارة النجم المثالي
        if (results.score === 100) {
            badges.push('النجم المثالي');
        }

        // شارة السرعة الفائقة
        const timeLimit = this.currentQuiz.timeLimit;
        const timeUsed = results.timeTaken;
        if (timeUsed < timeLimit * 0.5) {
            badges.push('السرعة الفائقة');
        }

        // إضافة الشارات الجديدة
        badges.forEach(badge => {
            if (!quizProgress.badges.includes(badge)) {
                quizProgress.badges.push(badge);
                Utils.showNotification(`🎉 مبروك! لقد حصلت على شارة ${badge}`, 'success', 5000);
            }
        });
    }

    awardPoints(points, reason) {
        if (!this.userProgress.points) {
            this.userProgress.points = 0;
        }
        
        this.userProgress.points += points;
        Utils.showNotification(`+${points} نقطة! ${reason}`, 'success', 3000);
    }

    reviewAnswers() {
        Utils.showNotification('ميزة المراجعة قيد التطوير', 'info');
        // يمكن إضافة منطق مراجعة الإجابات لاحقاً
    }

    retakeQuiz() {
        // إعادة تعيين الاختبار
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.startTime = null;
        
        if (this.timer) {
            clearInterval(this.timer);
        }

        // العودة لصفحة اختيار الاختبار
        document.getElementById('resultsSection').style.display = 'none';
        document.getElementById('quizSelection').style.display = 'block';

        Utils.showNotification('يمكنك الآن إعادة الاختبار', 'info');
    }

    shareResults(results) {
        const shareText = `حصلت على ${results.score}% في اختبار "${this.currentQuiz.title}" من موقع "إسعافك ينقذ حياتي"! 🎉`;
        
        if (navigator.share) {
            navigator.share({
                title: 'نتيجة الاختبار',
                text: shareText,
                url: window.location.href
            });
        } else {
            // نسخ إلى الحافظة
            navigator.clipboard.writeText(shareText).then(() => {
                Utils.showNotification('تم نسخ النتيجة للمشاركة!', 'success');
            });
        }
    }

    loadProgress() {
        return Utils.getFromStorage('quizProgress', {
            points: 0,
            quizzes: {},
            badges: []
        });
    }

    saveProgress() {
        Utils.saveToStorage('quizProgress', this.userProgress);
    }
}

// تهيئة مدير الاختبار
document.addEventListener('DOMContentLoaded', () => {
    window.quizManager = new QuizManager();
    
    // إضافة أنماط إضافية للاختبار
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        /* أنماط صفحة الاختبار */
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
        
        .quiz-selection-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }
        
        .quiz-card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .quiz-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
        
        .quiz-icon {
            height: 120px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3rem;
        }
        
        .quiz-info {
            padding: 2rem;
        }
        
        .quiz-info h3 {
            color: var(--dark-color);
            margin-bottom: 0.5rem;
            font-size: 1.25rem;
        }
        
        .quiz-info p {
            color: var(--gray-600);
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        
        .quiz-meta {
            display: flex;
            gap: 1rem;
            margin-bottom: 1.5rem;
            flex-wrap: wrap;
        }
        
        .quiz-meta span {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--gray-500);
            font-size: 0.9rem;
        }
        
        .quiz-stats {
            background: var(--gray-50);
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
        }
        
        .stat-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 0.5rem;
        }
        
        .stat-item:last-child {
            margin-bottom: 0;
        }
        
        .stat-label {
            color: var(--gray-600);
            font-size: 0.9rem;
        }
        
        .stat-value {
            color: var(--primary-color);
            font-weight: 600;
        }
        
        .start-quiz-btn {
            width: 100%;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 1rem;
            border-radius: 0;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .start-quiz-btn:hover {
            background: var(--secondary-color);
        }
        
        .quiz-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        
        .quiz-header {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .quiz-title h2 {
            margin: 0 0 0.5rem 0;
            font-size: 1.5rem;
        }
        
        .quiz-title p {
            margin: 0;
            opacity: 0.9;
            font-size: 0.9rem;
        }
        
        .quiz-timer {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1.25rem;
            font-weight: 600;
        }
        
        .quiz-progress {
            padding: 1.5rem 2rem;
            background: var(--gray-50);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .progress-bar {
            flex: 1;
            height: 8px;
            background: var(--gray-200);
            border-radius: 4px;
            overflow: hidden;
            margin-left: 1rem;
        }
        
        .progress-fill {
            height: 100%;
            background: var(--primary-color);
            border-radius: 4px;
            transition: width 0.3s ease;
            width: 0%;
        }
        
        .progress-text {
            font-weight: 600;
            color: var(--gray-600);
        }
        
        .question-container {
            padding: 3rem 2rem;
        }
        
        .question-card {
            background: var(--gray-50);
            border-radius: 12px;
            padding: 2rem;
        }
        
        .question-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
        }
        
        .question-number {
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .question-type {
            color: var(--gray-600);
            font-size: 0.9rem;
        }
        
        .question-content h3 {
            color: var(--dark-color);
            line-height: 1.6;
            margin-bottom: 2rem;
            font-size: 1.1rem;
        }
        
        .options-container {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .option-item {
            background: white;
            border: 2px solid var(--gray-200);
            border-radius: 8px;
            padding: 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .option-item:hover {
            border-color: var(--primary-color);
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .option-item.selected {
            border-color: var(--primary-color);
            background: var(--primary-color);
            color: white;
        }
        
        .option-radio {
            width: 24px;
            height: 24px;
            border: 2px solid currentColor;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        
        .option-item.selected .radio-circle {
            width: 12px;
            height: 12px;
            background: white;
            border-radius: 50%;
        }
        
        .option-text {
            flex: 1;
            font-weight: 500;
        }
        
        .quiz-controls {
            padding: 2rem;
            background: var(--gray-50);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .control-btn {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.3s ease;
        }
        
        .control-btn.primary {
            background: var(--primary-color);
            color: white;
        }
        
        .control-btn.primary:hover:not(:disabled) {
            background: var(--secondary-color);
        }
        
        .control-btn.secondary {
            background: var(--gray-600);
            color: white;
        }
        
        .control-btn.secondary:hover:not(:disabled) {
            background: var(--gray-700);
        }
        
        .control-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        @media (max-width: 768px) {
            .page-title {
                font-size: 2.5rem;
            }
            
            .quiz-selection-grid {
                grid-template-columns: 1fr;
                gap: 1.5rem;
            }
            
            .quiz-header {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }
            
            .quiz-progress {
                flex-direction: column;
                gap: 1rem;
                text-align: center;
            }
            
            .progress-bar {
                margin-left: 0;
                width: 100%;
            }
            
            .question-container {
                padding: 2rem 1.5rem;
            }
            
            .question-card {
                padding: 1.5rem;
            }
            
            .quiz-controls {
                flex-direction: column;
                gap: 1rem;
            }
            
            .control-btn {
                width: 100%;
                justify-content: center;
            }
        }
    `;
    
    if (!document.querySelector('#quiz-styles')) {
        additionalStyles.id = 'quiz-styles';
        document.head.appendChild(additionalStyles);
    }
});