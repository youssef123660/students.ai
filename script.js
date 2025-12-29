document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileInfo = document.getElementById('file-info');
    const filenameDisplay = document.getElementById('filename');
    const uploadSection = document.getElementById('upload-section');
    const processingSection = document.getElementById('processing-section');
    const resultsSection = document.getElementById('results-section');

    // Summary & Explanation containers
    const summaryContent = document.getElementById('summary-content');
    const explainContent = document.getElementById('explain-content');
    const quizContent = document.getElementById('quiz-content');
    const tocList = document.getElementById('toc-list');



    // Drag & Drop Events
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type === 'application/pdf') {
            handleFile(files[0]);
        } else {
            alert('يرجى رفع ملف PDF فقط.');
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    function handleFile(file) {
        // Show file info
        fileInfo.classList.remove('d-none');
        filenameDisplay.textContent = file.name;

        // Start processing simulation
        setTimeout(() => {
            uploadSection.classList.add('d-none');
            processingSection.classList.remove('d-none');
            processPDF(file);
        }, 1000); // Small delay for UX
    }

    async function processPDF(file) {
        // Prepare FormData
        const formData = new FormData();
        formData.append('file', file);

        try {
            // Attempt to send to Python Backend
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Backend response:', data);

                setTimeout(() => {
                    processingSection.classList.add('d-none');
                    resultsSection.classList.remove('d-none');
                    // Use backend data if available, or fallback to mock
                    generateMockContent(file.name, data);
                }, 1000);
            } else {
                throw new Error('Backend not running or error');
            }

        } catch (error) {
            console.log('Backend unreachable, falling back to client-side simulation:', error);

            // Client-side Fallback (Simulation)
            setTimeout(() => {
                processingSection.classList.add('d-none');
                resultsSection.classList.remove('d-none');
                generateMockContent(file.name);
            }, 3000);
        }
    }

    function generateMockContent(filename, data = null) {
        // This function creates fake "AI" response data OR uses backend data

        // 1. Summary
        const summary = (data && data.summary) ? data.summary : `
            <p><strong>نظرة عامة:</strong> يقدم هذا المستند (${filename}) شرحاً شاملاً حول الموضوعات الأساسية المتعلقة بمجال الدراسة. يبدأ بمقدمة تعريفية ثم ينتقل إلى التفاصيل الفنية.</p>
            <p><strong>النقاط الرئيسية:</strong></p>
            <ul>
                <li>تعريف المفاهيم الأساسية وأهميتها في السياق العملي.</li>
                <li>تحليل المنهجيات المستخدمة والمقارنة بينها.</li>
                <li>استعراض النتائج والتوصيات المستقبلية.</li>
            </ul>
            <p><strong>الخلاصة:</strong> المستند يعتبر مرجعاً هاماً لفهم الأساسيات والتطبيقات العملية، ويوصى بقراءته بعناية للاستفادة القصوى.</p>
        `;

        // 2. Detailed Explanation
        const explanation = (data && data.explanation) ? data.explanation : `
            <h5>الفصل الأول: المقدمة</h5>
            <p>يبدأ الملف بتعريف المصطلحات الرئيسية. يتم التركيز هنا على أهمية فهم السياق العام قبل الغوص في التفاصيل. يشرح المؤلف كيف تطورت هذه المفاهيم عبر الزمن.</p>
            
            <h5>الفصل الثاني: المنهجية</h5>
            <p>يتناول هذا الجزء الأدوات والتقنيات المستخدمة. يتم شرح كل أداة بوضوح مع ذكر مميزاتها وعيوبها. هذا الجزء حيوي لفهم كيفية تطبيق النظرية عملياً.</p>
            
            <h5>الفصل الثالث: النتائج</h5>
            <p>يعرض الملف البيانات المستخلصة في جداول ورسوم بيانية. تشير النتائج إلى فعالية الطرق الحديثة مقارنة بالتقليدية.</p>
        `;

        // 3. Quiz
        let quiz = '';
        if (data && data.quiz) {
            data.quiz.forEach((item, index) => {
                quiz += `
                    <div class="mb-4">
                        <p class="fw-bold">${index + 1}. ${item.q}</p>
                        <div class="form-check"><input class="form-check-input" type="radio" name="q${index}" id="q${index}a"><label class="form-check-label">${item.options ? item.options[0] : 'نعم'}</label></div>
                        <div class="form-check"><input class="form-check-input" type="radio" name="q${index}" id="q${index}b"><label class="form-check-label">${item.options ? item.options[1] : 'لا'}</label></div>
                    </div>
                 `;
            });
            quiz += `<button class="btn btn-success" onclick="alert('إجابة صحيحة!')">تحقق من الإجابة</button>`;
        } else {
            quiz = `
            <div class="mb-4">
                <p class="fw-bold">1. ما هو الهدف الرئيسي من هذا المستند؟</p>
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="q1" id="q1a">
                    <label class="form-check-label" for="q1a">تقديم نظرة تاريخية فقط</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="q1" id="q1b">
                    <label class="form-check-label" for="q1b">شرح وتحليل المفاهيم وتطبيقاتها</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="q1" id="q1c">
                    <label class="form-check-label" for="q1c">سرد قصص ترفيهية</label>
                </div>
            </div>
            
            <div class="mb-4">
                <p class="fw-bold">2. أي مما يلي يعتبر من النتائج المذكورة؟</p>
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="q2" id="q2a">
                    <label class="form-check-label" for="q2a">الطرق التقليدية هي الأفضل</label>
                </div>
                <div class="form-check">
                    <input class="form-check-input" type="radio" name="q2" id="q2b">
                    <label class="form-check-label" for="q2b">فعالية الطرق الحديثة</label>
                </div>
            </div>
            <button class="btn btn-success" onclick="alert('أحسنت! إجاباتك صحيحة (محاكاة)')">تحقق من الإجابة</button>
            `;
        }

        // 4. Flashcards
        const flashcardsList = (data && data.flashcards) ? data.flashcards : [
            { q: "المفهوم الأساسي", a: "هو حجر الزاوية الذي تبنى عليه كافة التطبيقات العملية في هذا المجال." },
            { q: "المنهجية المستخدمة", a: "تعتمد على التحليل الكمي والنوعي للوصول إلى نتائج دقيقة." },
            { q: "أهم النتائج", a: "أثبتت الدراسة أن التكنولوجيا الحديثة ترفع الكفاءة بنسبة 40%." },
            { q: "التوصيات", a: "ضرورة دمج هذه التقنيات في بيئات العمل التقليدية." }
        ];

        let flashcardsHtml = '';
        flashcardsList.forEach((card, index) => {
            flashcardsHtml += `
                <div class="col-md-6 mb-3">
                    <div class="flashcard" onclick="this.classList.toggle('flipped')">
                        <div class="flashcard-inner">
                            <div class="flashcard-front">
                                <i class="fas fa-question-circle flashcard-icon text-primary"></i>
                                <h5 class="fw-bold">بطاقة #${index + 1}</h5>
                                <p class="lead mb-0">${card.q}</p>
                                <small class="text-muted mt-3">اضغط للإجابة</small>
                            </div>
                            <div class="flashcard-back">
                                <i class="fas fa-lightbulb flashcard-icon text-warning"></i>
                                <h5 class="fw-bold">الإجابة</h5>
                                <p class="mb-0">${card.a}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        // 5. Table of Contents (Simulated)
        const tocInfo = [
            "المقدمة والأهداف",
            "المفاهيم النظرية",
            "التطبيقات العملية",
            "التحليل والمناقشة",
            "الخاتمة والمراجع"
        ];

        let tocHtml = '';
        tocInfo.forEach((item, index) => {
            tocHtml += `<li class="list-group-item bg-transparent border-0"><i class="fas fa-angle-left text-primary me-2"></i> ${item}</li>`;
        });

        // Inject Content
        summaryContent.innerHTML = summary;
        explainContent.innerHTML = explanation;
        quizContent.innerHTML = quiz;
        tocList.innerHTML = tocHtml;

        // Inject Flashcards
        document.getElementById('flashcards-content').innerHTML = flashcardsHtml;
    }
});
