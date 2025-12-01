document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. INICIJALIZACIJA AOS (Animate On Scroll) ---
    // Ovo pokreće moderne scroll-animacije
    AOS.init({
        duration: 800,       
        easing: 'ease-in-out', 
        once: true,          // Animacije se događaju samo jednom pri skrolanju
        offset: 150,         // Visina od dna ekrana kada se animacija pokreće
    });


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

    // --- 3. SLIDER FUNKCIONALNOST (Za Naslovnicu) ---
    // Ova je funkcionalnost premještena u slider.js, tako da ovdje može ostati prazno ili se može ukloniti ako je slider.js uključena.
    // Uklanjam duplikat koda za slider.

    // --- 4. LIGHTBOX ZA PROJEKT GALERIJU (projekt.php) ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    if (lightbox) {
        // Lightbox je u `projekt.php` implementiran unutar <script> taga, ali i ovdje ga možemo inicijalizirati za dinamičku galeriju na `galerija.html`
        lightbox.addEventListener('click', () => {
            lightbox.classList.remove('visible');
        });
    }


    // --- 5. GENERIRANJE GALERIJE (Za galerija.html) ---
    if (document.body.classList.contains('gallery-page')) {
        const urlParams = new URLSearchParams(window.location.search);
        const sekcija = urlParams.get("sekcija");

        const title = document.getElementById("gallery-title");
        const galleryContainer = document.getElementById("gallery-container");
        const fallbackMessage = document.getElementById('fallback-message');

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

        if (sekcija && galerije[sekcija]) {
            // Ažuriraj naslov
            title.textContent = sekcija.replace("-", " ").toUpperCase();
            
            // Ukloni poruku o grešci
            if (fallbackMessage) {
                fallbackMessage.style.display = 'none';
            }

            const brojSlika = galerije[sekcija];
            
            for (let i = 1; i <= brojSlika; i++) {
                const img = document.createElement("img");
                img.src = `img/${sekcija}/${i}.jpg`; // slike imenovane 1.jpg, 2.jpg ...
                img.alt = `${sekcija} ${i}`;
                img.setAttribute('data-aos', 'zoom-in');
                img.setAttribute('data-aos-delay', i * 100);

                // Dodaj lightbox listener
                img.addEventListener('click', () => {
                    if(lightbox && lightboxImg) {
                        lightbox.classList.add('visible');
                        lightboxImg.src = img.src;
                    }
                });

                galleryContainer.appendChild(img);
            }
            
            // Ponavljanje AOS inicijalizacije jer je DOM promijenjen
            AOS.refresh();

        } else if (fallbackMessage) {
            fallbackMessage.style.display = 'block';
            if (sekcija) {
                fallbackMessage.textContent = `Galerija za sekciju "${sekcija}" nije pronađena ili nije ispravno konfigurirana u script.js.`;
            }
        }
    }


    // --- 6. GSAP animacije za onama.html ---
    if (document.body.classList.contains('about-page-content')) {
        // Provjera da li su učitani GSAP biblioteke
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

        } else {
            console.warn("GSAP ili ScrollTrigger nisu učitani. Animacije na 'O nama' stranici neće raditi.");
        }
    }

});

// Pomoćna funkcija za inicijalizaciju navigacije na PHP i drugim stranicama (gdje nema ugrađenog koda na dnu HTML-a)
(function() {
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
})();