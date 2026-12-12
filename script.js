document.addEventListener("DOMContentLoaded", () => {
  const storePage = document.getElementById("storePage");
  const signupPage = document.getElementById("signupPage");
  const toast = document.getElementById("toast");
  let cartCount = 0;
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  // Sign up alohida sahifa ko‘rinishida ochiladi, lekin loyiha 3 ta fayldan iborat.
  function renderRoute() {
    const isSignup = window.location.hash.toLowerCase() === "#signup";
    storePage.hidden = isSignup;
    signupPage.hidden = !isSignup;
    window.scrollTo(0, 0);
    if (window.AOS) {
      AOS.refreshHard();
    }
  }
  window.addEventListener("hashchange", renderRoute);
  renderRoute();

  if (window.AOS) {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 65,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }

  document.querySelectorAll(".add").forEach(button => {
    button.addEventListener("click", () => {
      cartCount += 1;
      document.getElementById("cartCount").textContent = cartCount;
      showToast("Mahsulot savatga qo‘shildi!");
      button.textContent = "✓";
      setTimeout(() => button.textContent = "+", 800);
    });
  });

  document.querySelectorAll(".heart").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");
      button.textContent = button.classList.contains("active") ? "♥" : "♡";
      showToast(button.classList.contains("active") ? "Saralanganlarga qo‘shildi" : "Saralanganlardan olib tashlandi");
    });
  });

  document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();
    const query = document.getElementById("searchInput").value.trim().toLocaleLowerCase("uz");
    let matches = 0;
    document.querySelectorAll(".product").forEach(card => {
      const visible = !query || card.dataset.name.toLocaleLowerCase("uz").includes(query);
      card.hidden = !visible;
      if (visible) matches++;
    });
    showToast(matches ? `${matches} ta mahsulot topildi` : "Mahsulot topilmadi");
    document.querySelector(".product-section").scrollIntoView({behavior:"smooth"});
  });

  document.getElementById("catalogBtn").addEventListener("click", () => {
    document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
  });
  document.getElementById("mobileMenu").addEventListener("click", () => {
    document.querySelector(".category-nav").scrollIntoView({behavior:"smooth",block:"nearest"});
  });

  const backTop = document.getElementById("backTop");
  window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 400));
  backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));

  document.getElementById("signupForm").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("formMessage").textContent = "Tabriklaymiz! Forma muvaffaqiyatli to‘ldirildi (demo).";
    event.target.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});