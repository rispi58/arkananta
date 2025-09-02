// 🔹 Load Data dari JSON
fetch("/ARKANANTA/aset/data.json")
  .then(res => res.json())
  .then(data => {
    renderPengurus(data.pengurus);
    renderAcara(data.acara);
    renderGaleri(data.galeri);
  });

// 🔹 Render Pengurus
function renderPengurus(pengurus) {
  const grid = document.getElementById("pengurusGrid");
  grid.innerHTML = pengurus.map(p =>
    `<div class="pengurus-card">
      <img src="${p.foto}" alt="${p.nama}" />
      <div class="blur-label">
        <h4>${p.nama}</h4>
        <p>${p.jabatan}</p>
      </div>
    </div>`
  ).join("");
}

// 🔹 Render Acara
function renderAcara(acara) {
  const list = document.getElementById("acaraList");

  list.innerHTML = acara.map(a => `
    <div class="acara-card" data-tanggal="${a.tanggal}" data-tagar="${a.tagar}">
      <img src="${a.poster}" alt="${a.judul}" class="acara-poster" />
      
      <div class="acara-content">
        <h3 class="acara-judul">${a.judul}</h3>
        <p class="acara-tanggal">
          📅 ${new Date(a.tanggal).toLocaleDateString("id-ID", { 
            day: "numeric", 
            month: "long", 
            year: "numeric" 
          })}
        </p>
        <p class="acara-deskripsi">${a.deskripsi || ""}</p>
        <p class="acara-tagar">🔖 ${Array.isArray(a.tagar) ? a.tagar.join(", ") : a.tagar}</p>
      </div>
    </div>
  `).join("");
}

// 🔹 Filter Acara
function filterAcara() {
  const tanggalInput = document.getElementById("filterTanggal").value;
  const keywordInput = document.getElementById("filterTagarAcara").value.toLowerCase();
  const list = document.getElementById("acaraList");

  let ditemukan = 0;

  document.querySelectorAll(".acara-card").forEach(card => {
    const tanggal = card.getAttribute("data-tanggal");
    const tagar = card.getAttribute("data-tagar").toLowerCase();
    const judul = card.querySelector("h3").textContent.toLowerCase();

    const tanggalFormat = new Date(tanggal).toISOString().split("T")[0];

    const cocokTanggal = !tanggalInput || tanggalFormat === tanggalInput;
    const cocokKeyword = !keywordInput || tagar.includes(keywordInput) || judul.includes(keywordInput);

    if (cocokTanggal && cocokKeyword) {
      card.style.display = "block";
      ditemukan++;
    } else {
      card.style.display = "none";
    }
  });
}


// 🔹 Render Galeri
function renderGaleri(galeri) {
  const grid = document.getElementById("galeriGrid");
  grid.innerHTML = galeri.map(g =>
    `<div class="galeri-item" data-tagar="${g.tagar}">
      <img src="${g.foto}" alt="Galeri ${g.tagar}" />
      <p>${g.tagar}</p>
    </div>`
  ).join("");

  // Event klik modal
  document.querySelectorAll(".galeri-item img").forEach(img => {
    img.addEventListener("click", () => {
      document.getElementById("modalImage").src = img.src;
      document.getElementById("modalPreview").style.display = "flex";
    });
  });
}

function filterAcara() {
  const tanggalInput = document.getElementById("filterTanggal").value;
  const keywordInput = document.getElementById("filterTagarAcara").value.toLowerCase();

  document.querySelectorAll(".acara-card").forEach(card => {
    const tanggal = card.getAttribute("data-tanggal");
    const tagar = card.getAttribute("data-tagar").toLowerCase();
    const judul = card.querySelector("h3").textContent.toLowerCase();

    const cocokTanggal = !tanggalInput || tanggal === tanggalInput;
    const cocokKeyword = !keywordInput || tagar.includes(keywordInput) || judul.includes(keywordInput);

    card.style.display = (cocokTanggal && cocokKeyword) ? "block" : "none";
  });
}

 let galeriData = [];

// Render galeri ke dalam grid
  function renderGaleri(data) {
    const grid = document.getElementById("galeriGrid");
    grid.innerHTML = "";

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("galeri-item");
      card.setAttribute("data-judul", item.judul.toLowerCase());
      card.setAttribute("data-tagar", item.tagar.toLowerCase());

      card.innerHTML = `
        <div class="card">
          <img src="${item.gambar}" alt="${item.judul}" onclick="openModal('${item.gambar}')"/>
          <h3>${item.judul}</h3>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  // 🔍 Fungsi filter (judul atau tagar)
  function filterGaleri() {
    const input = document.getElementById("filterTagarGaleri").value.toLowerCase();
    const items = document.querySelectorAll(".galeri-item");

    items.forEach(item => {
      const judul = item.getAttribute("data-judul");
      const tagar = item.getAttribute("data-tagar");
      item.style.display = (judul.includes(input) || tagar.includes(input)) ? "block" : "none";
    });
  }

  // Modal preview
  function openModal(src) {
    document.getElementById("modalPreview").style.display = "flex";
    document.getElementById("modalImage").src = src;
  }
  function closeModal() {
    document.getElementById("modalPreview").style.display = "none";
  }


// 🔹 Close Modal
function closeModal() {
  document.getElementById("modalPreview").style.display = "none";
}

// 🔹 Dark Mode
const darkToggle = document.getElementById("darkModeToggle");
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  darkToggle.checked = true;
}
darkToggle.addEventListener("change", function () {
  if (this.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("darkMode", "enabled");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("darkMode", "disabled");
  }
});


const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const carousel = document.querySelector(".carousel");

let currentIndex = 0;
let interval = setInterval(nextSlide, 5000); // auto-slide 5 detik

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.transform = `translateX(${100 * (i - index)}%)`;
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

nextBtn.addEventListener("click", () => {
  nextSlide();
  resetInterval();
});

prevBtn.addEventListener("click", () => {
  prevSlide();
  resetInterval();
});

// Pause saat hover
carousel.addEventListener("mouseenter", () => clearInterval(interval));
carousel.addEventListener("mouseleave", () => interval = setInterval(nextSlide, 5000));

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 5000);
}

// Inisialisasi posisi slide pertama
showSlide(currentIndex);
