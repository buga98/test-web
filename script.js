document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. INICIJALIZACIJA AOS (Animate On Scroll) ---
    // Provjerava da li je AOS dostupan, inače ga ne pokreće
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,       
            easing: 'ease-in-out', 
            once: true,          // Animacije se događaju samo jednom pri skrolanju
            offset: 150,         // Visina od dna ekrana kada se animacija pokreće
        });
    }


    // --- 2. FUNKCIONALNOST ZA HAMBURGER MENU ---
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');

    if (hamburger && navbar) {
        hamburger.addEventListener('click', () => {
            navbar.classList.toggle('show');
            hamburger.classList.toggle('active');
        });

        // Zatvori menu kad se klikne na link (za mobilni prikaz)
        document.querySelectorAll('.navbar a').forEach(link => {
            link.addEventListener('click', () => {
                if (navbar.classList.contains('show')) {
                    navbar.classList.remove('show');
                    hamburger.classList.remove('active');
                }
            });
        });
    }
    
    // --- 3. AKTIVNA KLASA U NAVIGACIJI ---
    const currentLocation = window.location.pathname.split("/").pop();
    document.querySelectorAll(".navbar a").forEach(item => {
        // Ukloni "active" klasu sa Početna linka ako nismo na index.html
        if (currentLocation !== "index.html" && item.getAttribute("href") === "index.html") {
            item.classList.remove("active");
        }
        // Dodaj "active" klasu trenutnoj stranici
        if (item.getAttribute("href") === currentLocation) {
            item.classList.add("active");
        }
        // Poseban slučaj za projekti.php, jer se URL-ovi mijenjaju
        if (currentLocation.includes("projekt.php")) {
             document.querySelector('a[href="projekti.php"]').classList.add("active");
        }
    });

    // --- 4. SLIDER FUNKCIONALNOST (Za index.html) ---
    const slidesWrapper = document.querySelector('.slider-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevButton = document.querySelector('.prev');
    const nextButton = document.querySelector('.next');
    
    if (slidesWrapper && slides.length > 0) {
        let currentIndex = 0;
        const slidesPerView = 2; // Koliko slika se vidi u viewportu
        const gap = 20; // 20px gap iz CSS-a

        function updateSlider() {
            if (slides.length === 0) return;
            // Dinamički izračunava širinu (Širina slajda + razmak)
            const slideWidth = slides[0].offsetWidth + gap; 
            slidesWrapper.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        }
        
        // Inicijalna postavka
        updateSlider();

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                if (currentIndex > 0) currentIndex--;
                updateSlider();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                if (currentIndex < slides.length - slidesPerView) currentIndex++;
                updateSlider();
            });
        }
        
        window.addEventListener('resize', updateSlider);

        // Auto-play
        setInterval(() => {
            if (currentIndex < slides.length - slidesPerView) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSlider();
        }, 5000);
    }
    
    
    // --- 5. LOGIKA ZA GALERIJU I LIGHTBOX (Za projekt.php i galerija.html) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryImgs = document.querySelectorAll('.gallery img');

    if (lightbox && lightboxImg && galleryImgs.length > 0) {
        galleryImgs.forEach(img => {
            img.addEventListener('click', () => {
                lightbox.classList.add('visible');
                lightboxImg.src = img.src;
            });
        });

        // Zatvaranje lightboxa klikom bilo gdje na njemu
        lightbox.addEventListener('click', () => {
            lightbox.classList.remove('visible');
        });
    }


    // --- 6. LOGIKA ZA GENERIRANJE GALERIJE (Za galerija.html) ---
    if (document.body.classList.contains('gallery-page')) {
        const urlParams = new URLSearchParams(window.location.search);
        const sekcija = urlParams.get("sekcija");

        const title = document.getElementById("gallery-title");
        const galleryContainer = document.getElementById("gallery-container");
        
        // Ova mapa mora odgovarati tvojim folderima slika i broju slika
        const galerije = {
            "dnevni-boravak": 5,
            "kupaonica": 4,
            "blagovaonica": 3,
            "spavaca-soba": 6,
            "kuhinja": 5,
            "radna-soba": 3,
            "hodnik": 2,
            "balkon": 3,
            "garaza": 2,
            "vrt": 4
        };

        if (sekcija && galerije[sekcija] && galleryContainer) {
            title.textContent = sekcija.replace("-", " ").toUpperCase();
            const brojSlika = galerije[sekcija];
            
            for (let i = 1; i <= brojSlika; i++) {
                const img = document.createElement("img");
                img.src = `img/${sekcija}/${i}.jpg`; 
                img.alt = `${sekcija} ${i}`;
                img.classList.add("gallery-item");
                // Dodavanje AOS animacije
                img.setAttribute('data-aos', 'zoom-in');
                img.setAttribute('data-aos-delay', i * 150);
                
                galleryContainer.appendChild(img);
            }
        }
    }


    // --- 7. GSAP/SCROLLTRIGGER ANIMACIJE (Za onama.html) ---
    // Provjerava da li su GSAP i ScrollTrigger dostupni
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        // Registracija plugina
        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll('.about-container').forEach(section => {
            const text = section.querySelector('.about-text');
            const image = section.querySelector('.about-image img');

            if (text) {
                // Animacija teksta: slajdanje s lijeve ili desne strane
                gsap.fromTo(text.children, 
                    { x: section.classList.contains('left-text') ? -50 : 50, opacity: 0 }, 
                    {
                        x: 0, 
                        opacity: 1, 
                        duration: 1.2, 
                        stagger: 0.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%", // Počinje kad je 85% sekcije na vrhu
                            end: "top 20%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }
            
            if (image) {
                // Animacija slike: lagani zoom i opacity fade
                gsap.fromTo(image, 
                    { scale: 0.9, opacity: 0.5 }, 
                    {
                        scale: 1, 
                        opacity: 1, 
                        duration: 1.5, 
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            end: "top 20%",
                            toggleActions: "play none none reverse",
                        }
                    }
                );
            }
        });
    }
});