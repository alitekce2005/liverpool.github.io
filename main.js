// Scroll efekti için JavaScript kodu
        document.addEventListener('DOMContentLoaded', function() {
            // Smooth scroll için tüm nav linklerini seç
            const navLinks = document.querySelectorAll('nav a');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                });
            });
            
            // Scroll edildiğinde animasyon için
            const eras = document.querySelectorAll('.era');
            
            function checkScroll() {
                eras.forEach(era => {
                    const eraBounding = era.getBoundingClientRect();
                    
                    // Ekranda göründüğünde opacity ve transform değiştir
                    if (eraBounding.top < window.innerHeight * 0.85) {
                        era.style.opacity = '1';
                    } else {
                        era.style.opacity = '0.5';
                    }
                });
            }
            
            // İlk yüklemede kontrol et
            eras.forEach(era => {
                era.style.opacity = '0.5';
                era.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            // Scroll event listener
            window.addEventListener('scroll', checkScroll);
            
            // İlk yüklemede de çalıştır
            checkScroll();
            
            // Trophy sayaç animasyonu
            const trophyCounts = document.querySelectorAll('.trophy-count');
            
            function animateTrophyCounts() {
                trophyCounts.forEach(count => {
                    const target = parseInt(count.textContent);
                    const duration = 1500; // ms cinsinden süre
                    const frameDuration = 1000 / 60; // 60fps
                    const totalFrames = Math.round(duration / frameDuration);
                    let frame = 0;
                    
                    count.textContent = '0';
                    
                    const counter = setInterval(() => {
                        frame++;
                        const progress = frame / totalFrames;
                        const currentCount = Math.round(progress * target);
                        
                        if (currentCount <= target) {
                            count.textContent = currentCount;
                        }
                        
                        if (frame === totalFrames) {
                            clearInterval(counter);
                        }
                    }, frameDuration);
                });
            }
            
            // Achievements bölümü ekranda göründüğünde sayaç animasyonunu başlat
            const achievementsSection = document.querySelector('#achievements');
            let animated = false;
            
            function checkAchievementsVisibility() {
                const achievementsBounding = achievementsSection.getBoundingClientRect();
                
                if (achievementsBounding.top < window.innerHeight * 0.8 && !animated) {
                    animateTrophyCounts();
                    animated = true;
                }
            }
            
            window.addEventListener('scroll', checkAchievementsVisibility);
            checkAchievementsVisibility();
        });