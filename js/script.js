document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    nav.insertBefore(hamburger, navMenu);
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });
    document.querySelectorAll('.nav-menu li a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    const revealElements = document.querySelectorAll('.feature-card, .menu-item, .quick-link-card, .section-title, .stat-card');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });
    revealElements.forEach(el => {
        el.classList.add('reveal-item'); 
        revealObserver.observe(el);
    });
    const statsSection = document.querySelector('.stats');
    let statsInterval;
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startStatsLoop();
            } else {
                stopStatsLoop();
            }
        });
        statsObserver.observe(statsSection);
    }
    function startStatsLoop() {
        if (statsInterval) return; // Already running

        runStatsCounter(); 
        statsInterval = setInterval(() => {
            runStatsCounter();
        }, 6000);
    }
    function stopStatsLoop() {
        if (statsInterval) {
            clearInterval(statsInterval);
            statsInterval = null;
        }
    }
    function runStatsCounter() {
        const stats = document.querySelectorAll('.stat-number, .r-stat-number');
        const animationDuration = 2000;
        const frameDuration = 1000 / 60;
        const totalFrames = Math.round(animationDuration / frameDuration);
        stats.forEach(stat => {
            const targetText = stat.getAttribute('data-target') || stat.innerText;
            if (!stat.getAttribute('data-target')) {
                stat.setAttribute('data-target', targetText);
            }
            const cleanText = targetText.replace(/[^\d.]/g, '');
            const isFloat = cleanText.includes('.');
            const target = parseFloat(cleanText);
            if (isNaN(target)) return;
            let frame = 0;
            const easeOutQuad = t => t * (2 - t);
            const updateCount = () => {
                frame++;
                const progress = easeOutQuad(frame / totalFrames);
                const current = target * progress;
                if (frame < totalFrames) {
                    let val = isFloat ? current.toFixed(1) : Math.round(current);
                    if (targetText.includes('%')) val = '%' + val;
                    else if (targetText.includes('+')) val = val + '+';
                    stat.innerText = val;
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = targetText;
                }
            };
            stat.innerText = isFloat ? "0.0" : (targetText.includes('%') ? '%0' : "0+");
            updateCount();
        });
    }
    const reviewStatsSection = document.querySelector('.review-stats');
    if (reviewStatsSection) {
        const reviewObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                runStatsCounter();
                reviewObserver.unobserve(reviewStatsSection); 
            }
        });
        reviewObserver.observe(reviewStatsSection);
    }
    const statusText = document.querySelector('.status-text');
    const statusDot = document.querySelector('.status-dot');
    if (statusText && statusDot) {
        const now = new Date();
        const hour = now.getHours();
        const day = now.getDay(); 
        let isOpen = false;
        if (day === 0 || day === 6) { 
            if (hour >= 9 && hour < 23) isOpen = true;
        } else { 
            if (hour >= 8 && hour < 22) isOpen = true;
        }
        if (isOpen) {
            statusText.innerText = "Şu an Açık";
            statusDot.classList.remove('closed');
        } else {
            statusText.innerText = "Şu an Kapalı";
            statusDot.classList.add('closed');
        }
    }
    const header = document.querySelector('header');
    const heroVideo = document.querySelector('.hero-video');
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Yukarı çık');
    backToTopBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="18 15 12 9 6 15"/>
        </svg>
    `;
    document.body.appendChild(backToTopBtn); 
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        if (scrollTop > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
        if (heroVideo && scrollTop < window.innerHeight) {
            const parallax = scrollTop * 0.5;
            heroVideo.style.transform = `translateY(${parallax}px) scale(1.1)`;
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    const modal = document.getElementById('productModal');
    if (modal) {
        const modalImg = document.getElementById('modalImage');
        const modalTitle = document.getElementById('modalTitle');
        const modalDesc = document.getElementById('modalDesc');
        const modalPrice = document.getElementById('modalPrice');
        const closeModal = document.querySelector('.close-modal');
        const menuItems = document.querySelectorAll('.menu-item');
        menuItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img').src;
                const title = item.querySelector('h3').innerText;
                const price = item.querySelector('.price').innerText;
                const desc = item.getAttribute('data-desc') || item.querySelector('p').innerText;
                modalImg.src = img;
                modalTitle.innerText = title;
                modalDesc.innerText = desc;
                modalPrice.innerText = price;
                modal.style.display = "block";
                setTimeout(() => {
                    modal.classList.add('show');
                }, 10);
                document.body.classList.add('no-scroll');
            });
        });
        closeModal.addEventListener('click', () => {
            closeProductModal();
        });
        window.addEventListener('click', (e) => {
            if (e.target == modal) {
                closeProductModal();
            }
        });
        function closeProductModal() {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = "none";
            }, 300);
            document.body.classList.remove('no-scroll');
        }
        const addToCartBtn = document.querySelector('.add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                updateCartCount(1);
                closeProductModal();
                showNotification("Ürün sepete eklendi! 🛒");
            });
        }
    }

    // 7. Cart Logic
    let cartItemCount = 0;
    const cartCountElements = document.querySelectorAll('.cart-count');
    const cartBtn = document.getElementById('cartBtn');

    function updateCartCount(amount) {
        cartItemCount += amount;
        cartCountElements.forEach(el => {
            el.innerText = cartItemCount;
            // Pop animation
            el.style.transform = "scale(1.5)";
            setTimeout(() => el.style.transform = "scale(1)", 200);
        });
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (cartItemCount > 0) {
                if (confirm(`Sepetinizde ${cartItemCount} ürün var. Ödeme adımına geçilsin mi? (Demo)`)) {
                    // Fake Checkout Process
                    alert("Siparişiniz alındı! Afiyet olsun. ☕\n(Bu bir demo simülasyonudur)");
                    cartItemCount = 0;
                    updateCartCount(0);
                }
            } else {
                alert("Sepetiniz boş. Lezzetli kahvelerimizden eklemeye ne dersiniz?");
            }
        });
    }

    function showNotification(message, type = 'success') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerText = message;
        document.body.appendChild(notification);

        // Determine color based on type
        let backgroundColor = '#28a745'; // success (green)
        if (type === 'info') backgroundColor = '#17a2b8'; // info (blue)
        if (type === 'warning') backgroundColor = '#ffc107'; // warning (yellow)
        if (type === 'error') backgroundColor = '#dc3545'; // error (red)

        // Style it dynamically
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: backgroundColor,
            color: 'white',
            padding: '15px 25px',
            borderRadius: '50px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
            zIndex: '3000',
            transform: 'translateX(400px)',
            opacity: '0',
            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            fontWeight: '600',
            fontSize: '14px',
            maxWidth: '350px',
            wordWrap: 'break-word',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
        });

        // Trigger animation
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 400);
        }, 3000);
    }

    // 11. Review Actions (Like, Comment, Share)
    // Handle main review action buttons
    const reviewActionButtons = document.querySelectorAll('.review-actions .action-btn');
    
    reviewActionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            // Get text content without SVG
            const buttonText = button.textContent.trim();
            
            if (buttonText.includes('Beğen')) {
                handleLike(button);
            } else if (buttonText.includes('Yorum Yap')) {
                handleComment();
            } else if (buttonText.includes('Paylaş')) {
                handleShare();
            }
        });
    });
    
    // Handle comment action buttons
    const commentActionButtons = document.querySelectorAll('.comment-action-btn');
    
    commentActionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const buttonText = button.textContent.trim();
            
            if (buttonText === 'Beğen') {
                handleLike(button);
            } else if (buttonText === 'Yorum Yap') {
                handleComment();
            } else if (buttonText === 'Paylaş') {
                handleShare();
            }
        });
    });
    
    function handleLike(button) {
        const buttonText = button.textContent.trim();
        const match = buttonText.match(/Beğen\s*\((\d+)\)/);
        
        // Toggle liked state
        const isLiked = button.classList.contains('liked');
        
        if (match) {
            let currentCount = parseInt(match[1]);
            
            if (!isLiked) {
                currentCount++;
                button.classList.add('liked');
                showNotification('Beğendiniz! 👍');
            } else {
                currentCount--;
                button.classList.remove('liked');
                showNotification('Beğeni kaldırıldı');
            }
            
            // Update button text - preserve SVG
            const svg = button.querySelector('svg');
            const svgHTML = svg ? svg.outerHTML : '';
            button.innerHTML = svgHTML + ' Beğen (' + currentCount + ')';
            
            // Add visual feedback
            button.style.transform = 'scale(1.1)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 200);
        } else {
            // For comment buttons without count
            if (!isLiked) {
                button.classList.add('liked');
                showNotification('Beğendiniz! 👍');
            } else {
                button.classList.remove('liked');
                showNotification('Beğeni kaldırıldı');
            }
            
            // Visual feedback
            button.style.transform = 'scale(1.1)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 200);
        }
    }
    
    function handleComment() {
        showNotification('Yorum özelliği yakında eklenecek! 💬', 'info');
    }
    
    function handleShare() {
        // Check if Web Share API is available
        if (navigator.share) {
            navigator.share({
                title: 'Kahve Dünyası - Müşteri Yorumları',
                text: 'Kahve Dünyası\'nın harika yorumlarını görün!',
                url: window.location.href
            }).then(() => {
                showNotification('Paylaşıldı! 🎉');
            }).catch(() => {
                showNotification('Paylaşım iptal edildi.', 'info');
            });
        } else {
            // Fallback: Copy to clipboard
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(window.location.href).then(() => {
                    showNotification('Link kopyalandı! 📋');
                }).catch(() => {
                    showNotification('Paylaşım özelliği bu cihazda desteklenmiyor.', 'warning');
                });
            } else {
                // Final fallback
                showNotification('Paylaşım özelliği bu cihazda desteklenmiyor.', 'warning');
            }
        }
    }
});

// 8. Blog Detail Logic
const blogPosts = [
    {
        id: 1,
        title: "Espresso: Kahvenin Kalbi",
        category: "Kahve Çeşitleri",
        date: "12 Kasım 2025",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Espresso, İtalyan kahve kültürünün vazgeçilmez bir parçasıdır ve modern kahveciliğin temel taşlarından biridir. "Hızlı" anlamına gelen adının aksine, hazırlanması büyük bir titizlik ve ustalık gerektirir.</p>
            
            <h3>Espresso Nedir?</h3>
            <p>Espresso, ince öğütülmüş kahve çekirdeklerinin üzerinden, yüksek basınçla (genellikle 9 bar) sıcak suyun geçirilmesiyle elde edilen yoğun, aromatik ve gövdeli bir kahve türüdür. Üzerinde oluşan "krema" katmanı, kaliteli bir espressonun en belirgin işaretidir.</p>

            <h3>Mükemmel Espresso Nasıl Hazırlanır?</h3>
            <p>İyi bir espresso için dört temel bileşen (4M kuralı) önemlidir:</p>
            <ul>
                <li><strong>Miscela (Karışım):</strong> Doğru kavrulmuş taze kahve çekirdekleri.</li>
                <li><strong>Macinazione (Öğütme):</strong> Kahvenin pişirme yöntemine uygun incelikte öğütülmesi.</li>
                <li><strong>Macchina (Makine):</strong> Suyun sıcaklığını ve basıncını sabit tutan profesyonel bir makine.</li>
                <li><strong>Mano (El Becerisi):</strong> Baristanın tecrübesi ve el ustalığı.</li>
            </ul>

            <p>Bir fincan espresso, sadece bir içecek değil, aynı zamanda bir deneyimdir. Kahve Dünyası olarak, en kaliteli çekirdekleri özenle seçiyor ve sizin için en iyi espressoyu hazırlıyoruz.</p>
        `
    },
    {
        id: 2,
        title: "Kahve Çekirdekleri Nasıl Seçilir?",
        category: "Kahve Bilgisi",
        date: "10 Kasım 2025",
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Mükemmel bir fincan kahve için doğru çekirdek seçimi çok önemlidir. Kahve dünyasında en çok bilinen iki ana çekirdek türü vardır: Arabica ve Robusta. Peki hangisini seçmelisiniz?</p>

            <h3>Arabica Çekirdekleri</h3>
            <p>Dünya kahve üretiminin yaklaşık %60-70'ini oluşturur. Daha yüksek rakımlarda yetişir ve bakımı zordur. Tat profili daha yumuşak, asiditesi yüksek, meyvemsi ve aromatik notalara sahiptir. Kafein oranı Robusta'ya göre daha düşüktür.</p>

            <h3>Robusta Çekirdekleri</h3>
            <p>Daha düşük rakımlarda yetişir ve hastalıklara karşı dirençlidir. Tadı daha sert, topraksı ve acımsıdır. Ancak kafein oranı Arabica'nın neredeyse iki katıdır ve espresso harmanlarında krema oluşumuna katkı sağlar.</p>

            <h3>Tazelik Önemlidir</h3>
            <p>Hangi çekirdeği seçerseniz seçin, en önemli faktör tazeliktir. Kavrulma tarihine dikkat edin ve mümkünse çekirdekleri demlemeden hemen önce öğütün. Bu sayede aromaların kaybolmasını önlemiş olursunuz.</p>
        `
    },
    {
        id: 3,
        title: "Latte Art Sanatı",
        category: "Barista Teknikleri",
        date: "8 Kasım 2025",
        image: "https://images.unsplash.com/photo-1542556398-95fb5b9f9b48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Latte art, baristaların sütün kıvamını ve döküş hızını kontrol ederek kahvenin üzerinde oluşturduğu estetik desenlerdir. Bu sanat, kahvenin lezzetini değiştirmese de sunumunu bir üst seviyeye taşır.</p>

            <h3>Temel Teknikler</h3>
            <p>Latte art yapabilmek için öncelikle sütün "mikro köpük" (microfoam) kıvamında olması gerekir. Süt pürüzsüz, parlak ve kadifemsi olmalıdır.</p>
            <ul>
                <li><strong>Kalp:</strong> En temel desendir. Sütü fincanın ortasına dökmeye başlayıp, fincan dolmaya yakın sürahiyi ileri doğru iterek yapılır.</li>
                <li><strong>Rosetta:</strong> Yaprak benzeri bir desendir. Bilek hareketleriyle sütün fincanda dalgalanması sağlanır.</li>
                <li><strong>Tulip (Lale):</strong> Birden fazla kalp deseninin iç içe geçirilmesiyle oluşturulur.</li>
            </ul>

            <p>Latte art, sabır ve çokça pratik gerektirir. Baristalarımız, her fincanda size küçük bir sanat eseri sunmak için çalışmaktadır.</p>
        `
    },
    {
        id: 4,
        title: "Dünya Kahve Kültürleri",
        category: "Kahve Kültürü",
        date: "5 Kasım 2025",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Kahve, dünyanın dört bir yanında farklı ritüellerle tüketilen evrensel bir dildir. Her ülkenin kendine has bir kahve kültürü vardır.</p>

            <h3>İtalya: Espresso</h3>
            <p>İtalya'da kahve demek espresso demektir. Genellikle ayakta ve hızlıca içilir. Cappuccino ise sadece sabah kahvaltısında tercih edilir.</p>

            <h3>Türkiye: Türk Kahvesi</h3>
            <p>Telvesiyle pişirilen tek kahve türüdür. "Bir fincan kahvenin kırk yıl hatırı vardır" sözüyle dostluğun ve misafirperverliğin simgesidir. Yanında mutlaka su ve lokum ikram edilir.</p>

            <h3>Fransa: Café au Lait</h3>
            <p>Geniş bir fincanda servis edilen, bol sütlü filtre kahvedir. Genellikle sabahları kruvasan batırılarak tüketilir.</p>

            <h3>Amerika: Filtre Kahve</h3>
            <p>Büyük bardaklarda, gün boyu tüketilen daha hafif içimli kahveler tercih edilir. "To-go" (al-götür) kültürü çok yaygındır.</p>
        `
    },
    {
        id: 5,
        title: "Kahvenin Sağlığa Faydaları",
        category: "Sağlık",
        date: "3 Kasım 2025",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Kahve, sadece uyanık kalmanızı sağlayan bir içecek değil, aynı zamanda sağlığınız için de pek çok fayda barındıran besleyici bir gıdadır.</p>
            
            <h3>Antioksidan Deposu</h3>
            <p>Kahve, batı diyetindeki en büyük antioksidan kaynaklarından biridir. Hücreleri serbest radikallere karşı korur.</p>

            <h3>Zihinsel Performans</h3>
            <p>İçeriğindeki kafein, nöronların ateşlenmesini hızlandırarak hafızayı, ruh halini ve bilişsel fonksiyonları iyileştirir.</p>

            <h3>Metabolizma Hızlandırıcı</h3>
            <p>Araştırmalar, kafeinin metabolizma hızını %3-11 oranında artırabildiğini göstermektedir. Bu da yağ yakımına yardımcı olabilir.</p>

            <p>Tabii ki her şeyde olduğu gibi kahvede de denge önemlidir. Günde 3-4 fincanı aşmamak ve vücudunuzu dinlemek en sağlıklısıdır.</p>
        `
    },
    {
        id: 6,
        title: "Mükemmel Kahve Dükkanı Nasıl Olur?",
        category: "Hikayeler",
        date: "1 Kasım 2025",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        content: `
            <p>Bir kahve dükkanı, sadece kahve satan bir yer değildir. Orası insanların buluştuğu, çalıştığı, dinlendiği ve sosyalleştiği bir yaşam alanıdır.</p>

            <h3>Atmosfer</h3>
            <p>Sıcak ışıklandırma, rahat koltuklar, hoş bir müzik ve taze kahve kokusu... Müşterinin kendini evinde hissetmesi en önemli detaydır.</p>

            <h3>Kalite ve Tutarlılık</h3>
            <p>En iyi ekipmanlara sahip olsanız bile, iyi bir baristanız yoksa sonuç hüsran olabilir. Her fincanda aynı lezzeti sunabilmek ustalık gerektirir.</p>

            <h3>Güler Yüz</h3>
            <p>Belki de en önemlisi budur. Kapıdan giren herkesi bir misafir gibi karşılamak, ismini hatırlamak ve samimi bir iletişim kurmak, bir kahve dükkanını "mükemmel" yapan asıl şeydir.</p>
        `
    }
];

function loadBlogDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const contentDiv = document.getElementById('blogDetailContent');

    if (!contentDiv) return; // Not on detail page

    if (!id) {
        contentDiv.innerHTML = '<p style="text-align: center;">Geçersiz içerik. <a href="blog.html">Blog sayfasına dön</a></p>';
        return;
    }

    const post = blogPosts.find(p => p.id === id);
    const sidebarDiv = document.getElementById('blogSidebarContent');

    if (post) {
        document.title = `${post.title} - Kahve Dünyası Blog`;
        contentDiv.innerHTML = `
            <div class="blog-detail-header">
                <span class="blog-detail-meta">${post.date} | ${post.category}</span>
                <h1 class="blog-detail-title">${post.title}</h1>
            </div>
            <img src="${post.image}" alt="${post.title}" class="blog-detail-image">
            <div class="blog-detail-content">
                ${post.content}
            </div>
        `;
    } else {
        contentDiv.innerHTML = '<p style="text-align: center;">İçerik bulunamadı. <a href="blog.html">Blog sayfasına dön</a></p>';
    }

    // Sidebar Logic: Show other posts randomly or just exclude current
    if (sidebarDiv) {
        // Filter out current post
        const otherPosts = blogPosts.filter(p => p.id !== id);

        // Let's pick random 3 or 4 posts to show (or all if few)
        const sidebarPosts = otherPosts.sort(() => 0.5 - Math.random()).slice(0, 4);

        if (sidebarPosts.length > 0) {
            sidebarDiv.innerHTML = sidebarPosts.map(p => `
                <a href="blog-detail.html?id=${p.id}" class="sidebar-item">
                    <img src="${p.image}" alt="${p.title}" loading="lazy">
                    <div class="sidebar-item-info">
                        <span class="sidebar-item-title">${p.title}</span>
                        <span class="sidebar-item-date">${p.date}</span>
                    </div>
                </a>
            `).join('');
        } else {
            sidebarDiv.innerHTML = '<p>Başka yazı bulunamadı.</p>';
        }
    }
}

// Auto-run if on detail page
if (document.getElementById('blogDetailContent')) {
    loadBlogDetail();
}

// 9. Blog Card Click Handler (Make whole card clickable)
const blogCards = document.querySelectorAll('.blog-card');
blogCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Find the read-more link inside this card
        const link = card.querySelector('.blog-read-more');
        if (link && e.target !== link) { // Don't trigger if clicked directly on the link (avoids double event)
            link.click();
        }
    });
});
// 10. Gallery Lightbox Logic
const galleryImages = document.querySelectorAll('.gallery-grid img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');

let currentImageIndex = 0;

if (lightbox && galleryImages.length > 0) {
    // Open Lightbox
    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => {
            lightbox.style.display = "block";
            lightboxImg.src = img.src;
            currentImageIndex = index;
            document.body.classList.add('no-scroll'); // Prevent background scrolling
        });
    });

    // Close Lightbox
    closeLightbox.addEventListener('click', () => {
        closeGalleryModal();
    });

    // Close on click outside
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeGalleryModal();
        }
    });

    // Close function
    function closeGalleryModal() {
        lightbox.style.display = "none";
        document.body.classList.remove('no-scroll');
    }

    // Next/Prev Logic calls
    window.changeSlide = function (n) {
        showSlide(currentImageIndex += n);
    };

    function showSlide(n) {
        if (n >= galleryImages.length) { currentImageIndex = 0 }
        if (n < 0) { currentImageIndex = galleryImages.length - 1 }

        lightboxImg.src = galleryImages[currentImageIndex].src;
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === "block") {
            if (e.key === "ArrowLeft") changeSlide(-1);
            if (e.key === "ArrowRight") changeSlide(1);
            if (e.key === "Escape") closeGalleryModal();
        }
    });
}

