// Add JS here// ========================================
// 🎨 CONFIGURATION
// ========================================
const CONFIG = {
    musicFile: "assets/romantic-music.mp3", // Pastikan file ada di folder assets
    heartsCount: 50,
  };
  
  // ========================================
  // START EXPERIENCE
  // ========================================
  function startExperience() {
    const intro = document.getElementById("introScreen");
    intro.classList.add("hidden");
  
    playMusic();
  
    setTimeout(() => {
      intro.style.display = "none";
      showSections();
      startFloatingHearts();
    }, 800);
  }
  
  // ========================================
  // SHOW SECTIONS ON SCROLL
  // ========================================
  function showSections() {
    const sections = document.querySelectorAll(".section");
  
    // Initial show for top sections
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.classList.add("visible");
      }, index * 300);
    });
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
  
    sections.forEach((section) => observer.observe(section));
  }
  
  // ========================================
  // FLOATING HEARTS (CANVAS)
  // ========================================
  function startFloatingHearts() {
    const canvas = document.getElementById("hearts-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  
    const hearts = [];
    const heartSymbols = ["❤️", "💕", "💖", "💗", "💓", "💝"];
  
    for (let i = 0; i < CONFIG.heartsCount; i++) {
      hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 15,
        speed: Math.random() * 1 + 0.5,
        symbol: heartSymbols[Math.floor(Math.random() * heartSymbols.length)],
        opacity: Math.random() * 0.5 + 0.3,
        sway: Math.random() * 2 - 1,
      });
    }
  
    function drawHearts() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hearts.forEach((heart) => {
        ctx.globalAlpha = heart.opacity;
        ctx.font = `${heart.size}px Arial`;
        ctx.fillText(heart.symbol, heart.x, heart.y);
  
        heart.y += heart.speed;
        heart.x += Math.sin(heart.y / 50) * heart.sway;
  
        if (heart.y > canvas.height + 50) {
          heart.y = -50;
          heart.x = Math.random() * canvas.width;
        }
      });
      requestAnimationFrame(drawHearts);
    }
    drawHearts();
  }
  
  // ========================================
  // INTERACTIVE HEART CLICK
  // ========================================
  function heartClicked(event) {
    const heart = document.getElementById("bigHeart");
    const text = document.getElementById("clickText");
  
    heart.style.animation = "explode 0.6s ease";
    text.classList.add("show");
  
    for (let i = 0; i < 12; i++) {
      createParticleHeart(event.clientX, event.clientY);
    }
  
    setTimeout(() => {
      heart.style.animation = "heartbeat 1.5s ease infinite";
    }, 600);
  }
  
  function createParticleHeart(x, y) {
    const el = document.createElement("div");
    el.textContent = "❤️";
    el.style.position = "fixed";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.pointerEvents = "none";
    el.style.zIndex = "1000";
    el.style.transition = "all 1s ease-out";
    
    document.body.appendChild(el);
  
    setTimeout(() => {
      const tx = (Math.random() - 0.5) * 200;
      const ty = (Math.random() - 0.5) * 200;
      el.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
      el.style.opacity = "0";
    }, 10);
  
    setTimeout(() => el.remove(), 1000);
  }
  
  // ========================================
  // MUSIC LOGIC
  // ========================================
  let isPlaying = false;
  const audio = document.getElementById("bgMusic");
  const icon = document.getElementById("musicIcon");
  
  function toggleMusic() {
    if (isPlaying) {
      audio.pause();
      icon.textContent = "🔇";
    } else {
      audio.play();
      icon.textContent = "🔊";
    }
    isPlaying = !isPlaying;
  }
  
  function playMusic() {
    audio.play().then(() => {
      isPlaying = true;
      icon.textContent = "🔊";
    }).catch(() => {
      console.log("Autoplay blocked");
    });
  }
  
  window.addEventListener("resize", () => {
    const canvas = document.getElementById("hearts-canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });