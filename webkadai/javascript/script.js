const slides = [
    {
    text: "継続は力なり。",
    image: "keizoku.jpg"
    },
    {
    text: "夢は逃げない。逃げるのはいつも自分だ。",
    image: "yume.jpg"
    },
    {
    text: "努力は裏切らない。ただし時間はかかる。",
    image: "doryoku.jpg"
    },
    {
    text: "挑戦しない限り、何も始まらない。",
    image: "tyousenn.jpg"
    },
    {
    text: "失敗は成功のもと。",
    image: "sippai.jpg"
    }
    ];
    
    let currentIndex = 0;
    const imageEl = document.getElementById("slide-image");
    const textEl = document.getElementById("slide-text");
    
    function showSlide(index) {
    const slide = slides[index];
    imageEl.style.opacity = 0;
    setTimeout(() => {
      imageEl.src = slide.image + "?t=" + new Date().getTime();
    textEl.textContent = slide.text;
    imageEl.style.opacity = 1;
    }, 300);
    }
    
    function startSlideshow() {
    showSlide(currentIndex);
    setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
    }, 5000); // 5秒ごとに切り替え
    }
    
    window.onload = startSlideshow;