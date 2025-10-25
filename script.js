// ===== HIỆU ỨNG CHO NAVIGATION KHI SCROLL =====
window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.padding = "10px 0";
    nav.style.background = "rgba(26, 31, 46, 0.95)";
  } else {
    nav.style.padding = "20px 0";
    nav.style.background = "rgba(26, 31, 46, 0.9)";
  }
});

// ===== HIỆU ỨNG SCROLL MƯỢT CHO CÁC LIÊN KẾT NỘI BỘ =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===== HIỆU ỨNG TYPING TEXT =====
const typedTextSpan = document.getElementById("typed-text");
const textArray = [
  "Frontend Developer",
  "Creative Thinker",
  "Problem Solver",
  "Tech Enthusiast",
];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 1500;
let textArrayIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textArray[textArrayIndex].length) {
    typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    typedTextSpan.textContent = textArray[textArrayIndex].substring(
      0,
      charIndex - 1
    );
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    textArrayIndex++;
    if (textArrayIndex >= textArray.length) textArrayIndex = 0;
    setTimeout(type, typingDelay + 500);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(type, newTextDelay + 250);
});

// ===== HIỆU ỨNG HIỂN THỊ PHẦN TRĂM KỸ NĂNG KHI HOVER =====
document.querySelectorAll(".skill__box-list__item").forEach((item) => {
  const progress = item.querySelector(".skill-progress");
  const percent = item.getAttribute("data-skill");

  item.addEventListener("mouseenter", () => {
    progress.style.width = percent + "%";
  });

  item.addEventListener("mouseleave", () => {
    progress.style.width = "0";
  });

  // Hiển thị phần trăm khi click
  item.addEventListener("click", function () {
    alert(`Kỹ năng ${this.querySelector("span").textContent}: ${percent}%`);
  });
});

// ===== SLIDER CHỨNG CHỈ =====
document.addEventListener("DOMContentLoaded", () => {
  const certTrack = document.querySelector(".certificates-track");
  const certSlides = document.querySelectorAll(".certificate-slide");
  const certPrevBtn = document.querySelector(".cert-prev-btn");
  const certNextBtn = document.querySelector(".cert-next-btn");
  const dots = document.querySelectorAll(".dot");

  let certCurrentIndex = 0;

  // Hàm hiển thị slide chứng chỉ theo index
  function showCertSlide(index) {
    if (certSlides.length <= 1) return; // Không làm gì nếu chỉ có 1 slide

    if (index < 0) {
      certCurrentIndex = certSlides.length - 1;
    } else if (index >= certSlides.length) {
      certCurrentIndex = 0;
    } else {
      certCurrentIndex = index;
    }

    certTrack.style.transform = `translateX(-${certCurrentIndex * 100}%)`;

    // Cập nhật dots
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === certCurrentIndex);
    });
  }

  // Sự kiện cho nút previous
  certPrevBtn.addEventListener("click", () =>
    showCertSlide(certCurrentIndex - 1)
  );

  // Sự kiện cho nút next
  certNextBtn.addEventListener("click", () =>
    showCertSlide(certCurrentIndex + 1)
  );

  // sự kiện click cho dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showCertSlide(index);
    });
  });

  // Tự động chuyển slide sau 5 giây (chỉ khi có nhiều hơn 1 slide)
  if (certSlides.length > 1) {
    setInterval(() => showCertSlide(certCurrentIndex + 1), 5000);
  }
});
