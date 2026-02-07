// تفعيل الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // إضافة السنة الحالية في التذييل
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // تفعيل شريط التنقل
    initNavbar();
    
    // تفعيل زر العودة للأعلى
    initScrollToTop();
    
    // تفعيل تأثيرات التمرير
    initScrollAnimations();
    
    // تفعيل القائمة المتنقلة
    initMobileMenu();
});

// تهيئة شريط التنقل
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLogo = document.querySelector('.nav-logo');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    // إظهار/إخفاء الشريط عند التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // تحديث الرابط النشط بناءً على القسم الحالي
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // تأثير عند التمرير على الشعار
    window.addEventListener('scroll', function() {
        const scrollPercent = (window.scrollY / window.innerHeight) * 100;
        const scale = Math.max(0.7, 1 - (scrollPercent / 200));
        
        if (window.scrollY > 50) {
            navLogo.style.transform = `scale(${scale})`;
        } else {
            navLogo.style.transform = 'scale(1)';
        }
    });
}

// تفعيل القائمة المتنقلة
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // تفعيل زر القائمة المتنقلة
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
    
    // إغلاق القائمة عند النقر على رابط
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// تهيئة زر العودة للأعلى
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    
    // إظهار/إخفاء الزر حسب الموقع
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    // التمرير للأعلى عند النقر
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// تفعيل تأثيرات التمرير
function initScrollAnimations() {
    // تأثير على بطاقات السيارات
    const carCards = document.querySelectorAll('.car-card');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const infoCards = document.querySelectorAll('.info-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    // تفعيل على بطاقات السيارات
    carCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // تفعيل على معرض الصور
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        item.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(item);
    });
    
    // تفعيل على بطاقات المعلومات
    infoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });
    
    // تأثير على خريطة المصنع
    const mapImage = document.querySelector('.map-image');
    if (mapImage) {
        mapImage.style.opacity = '0';
        mapImage.style.transform = 'scale(0.9)';
        mapImage.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    mapImage.style.opacity = '1';
                    mapImage.style.transform = 'scale(1)';
                }
            });
        }, { threshold: 0.3 });
        
        mapObserver.observe(mapImage);
    }
}

// تفعيل التنقل السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});