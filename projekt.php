<?php
if(!isset($_GET['folder'])){
    header('Location: projekti.php');
    exit();
}

$folder = basename($_GET['folder']); // sigurnost
$path = "projekti/$folder";

if(!is_dir($path)){
    die("Projekt ne postoji");
}

$slike = glob("$path/*.{jpg,jpeg,png,gif}", GLOB_BRACE);
?>
<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= ucfirst($folder) ?> | 3D Design Studio</title>
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="project-page">
<header>
  <div class="logo-container">
    <a href="index.html" class="logo-link">
      <img src="img/3dstudiotransparent.png" alt="3D Studio Logo" class="logo">
      <span class="logo-text">Studio</span>
      <span class="logo-highlight">3D</span>
    </a>
    <div class="hamburger">
        <span></span>
        <span></span>
        <span></span>
    </div>
  </div>
  <nav class="navbar">
    <a href="index.html">Početna</a>
    <a href="projekti.php" class="active">Projekti</a>
    <a href="onama.html">O nama</a>
    <a href="usluge.html">Usluge</a>
    <a href="kontakt.html">Kontakt</a>
  </nav>
</header>

<main>
    <section class="hero1" style="background-image: url('img/hero.jpg');">
        <div class="hero1-overlay">
            <h1 data-aos="fade-up"><?= ucfirst(str_replace('-', ' ', $folder)) ?></h1>
            <p data-aos="fade-up" data-aos-delay="200">Detaljan pregled izvedenog projekta.</p>
        </div>
    </section>

    <section class="project-detail-section">
        <h2 class="section-title" data-aos="fade-up">Galerija</h2>
        
        <div class="gallery project-gallery container">
            <?php foreach($slike as $index => $slika): ?>
                <img src="<?= $slika ?>" alt="Galerija slika <?= $index+1 ?>" data-aos="zoom-in" data-aos-delay="<?= $index * 150 ?>">
            <?php endforeach; ?>
        </div>
    </section>
</main>

<div id="lightbox" class="lightbox">
  <img id="lightbox-img" src="" alt="">
</div>


<footer>
  <div class="footer-container">
    <div class="footer-section">
        <h3>Brze Poveznice</h3>
        <ul>
            <li><a href="index.html">Početna</a></li>
            <li><a href="projekti.php">Projekti</a></li>
            <li><a href="onama.html">O nama</a></li>
            <li><a href="usluge.html">Usluge</a></li>
            <li><a href="kontakt.html">Kontakt</a></li>
        </ul>
    </div>
    <div class="footer-section">
        <h3>Kontakt</h3>
        <p>Tel: 0911231234</p>
        <p>Email: lana@gmail.com</p>
    </div>
    <div class="footer-section">
        <h3>Posjetite nas!</h3>
        <div class="social-icons">
            <a href="#"><i class="fab fa-facebook-f"></i></a>
            <a href="#"><i class="fab fa-instagram"></i></a>
            <a href="#"><i class="fab fa-tiktok"></i></a>
        </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; Studio 3D | Dizajn nije samo ono što vidite, već ono što osjećate u prostoru.</p>
  </div>
</footer>

<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script src="script.js"></script>

<script>
// Lightbox funkcionalnost
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const galleryImgs = document.querySelectorAll('.project-gallery img');

galleryImgs.forEach(img => {
  img.addEventListener('click', () => {
    lightbox.classList.add('visible');
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener('click', () => {
  lightbox.classList.remove('visible');
});
</script>
</body>
</html>