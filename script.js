// دالة التشغيل الرئيسية
function startCelebration() {
    const wrapper = document.getElementById('envelopeWrapper');
    const flap = document.querySelector('.flap');
    const celebrationArea = document.getElementById('celebrationArea');
    const sound = document.getElementById('hornSound');

    // 1. فتح الغطاء للأعلى
    flap.style.transform = 'rotateX(180deg)';

    // الانتظار نصف ثانية حتى يكتمل فتح الغطاء
    setTimeout(() => {
        // 2. تشغيل الصوت
        sound.play();
        
        // 3. إطلاق بارتكلز الاحتفال (Party Popper)
        firePartyPopper();
        
        // 4. إخفاء الظرف بإنزال لأسفل
        wrapper.classList.add('exit-animation');

        // الانتظار حتى يختفي الظرف ثم إظهار البطاقة والبلالين
        setTimeout(() => {
            wrapper.style.display = 'none'; // إخفاء نهائي للظرف
            celebrationArea.classList.remove('hidden'); // إظهار البطاقة
            createBalloons(); // إطلاق البلالين من الأسفل
        }, 500);

    }, 400); // سرعة استجابة الفتح
}

// دالة انفجار البارتكلز (Party Popper)
function firePartyPopper() {
    const colors = ['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6', '#e67e22'];
    const particlesCount = 60; // عدد القصائص
    
    for (let i = 0; i < particlesCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'popper-particle';
        
        // بدء الانفجار من منتصف الشاشة (مكان الظرف)
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(particle);

        // حساب زوايا ومسافات عشوائية للانتشار
        const angle = Math.random() * Math.PI * 2;
        const velocity = 100 + Math.random() * 250; // قوة الانفجار
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        // تطبيق الحركة بعد جزء من الثانية
        setTimeout(() => {
            particle.style.transform = `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg)`;
            particle.style.opacity = '0';
        }, 10);

        // تنظيف الكود ومسح البارتكلز بعد انتهاء الحركة
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// دالة إنشاء البلالين بشكل جمالي وبسيط
function createBalloons() {
    const colors = ['#e74c3c', '#3498db', '#f1c40f', '#2ecc71', '#9b59b6'];
    const balloonsCount = 15;
    
    for (let i = 0; i < balloonsCount; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        // توزيع عشوائي عرضي
        balloon.style.left = Math.random() * 90 + 5 + '%';
        balloon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // أحجام مختلفة للبلالين
        const size = 35 + Math.random() * 25;
        balloon.style.width = size + 'px';
        balloon.style.height = (size * 1.3) + 'px'; // جعلها بيضاوية قليلاً
        
        // سرعات وتأخير عشوائي للصعود
        balloon.style.animationDuration = (8 + Math.random() * 5) + 's';
        balloon.style.animationDelay = (Math.random() * 3) + 's';
        
        document.body.appendChild(balloon);
        
        // تنظيف البالونة بعد خروجها من الشاشة
        setTimeout(() => {
            balloon.remove();
        }, 15000);
    }
}