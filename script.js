(function () {
  "use strict";

  var body = document.body;
  var menuToggle = document.querySelector(".menu-toggle");
  var sidebar = document.querySelector(".sidebar");
  var navLinks = document.querySelectorAll(".sidebar-nav a");
  var sections = document.querySelectorAll("section[id]");

  // 모바일: 메뉴 토글
  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      body.classList.toggle("sidebar-open");
      menuToggle.setAttribute(
        "aria-label",
        body.classList.contains("sidebar-open") ? "메뉴 닫기" : "메뉴 열기"
      );
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        body.classList.remove("sidebar-open");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") body.classList.remove("sidebar-open");
    });
  }

  // 스크롤 시 현재 섹션에 맞는 네비 강조
  function updateActiveLink() {
    var scrollY = window.scrollY || window.pageYOffset;

    sections.forEach(function (section) {
      var id = section.getAttribute("id");
      var top = section.offsetTop - 150;
      var height = section.offsetHeight;

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          var href = link.getAttribute("href");
          if (href === "#" + id) {
            link.style.color = "var(--green)";
          } else {
            link.style.color = "";
          }
        });
      }
    });
  }

  window.addEventListener("scroll", function () {
    requestAnimationFrame(updateActiveLink);
  });

  updateActiveLink();
})();
