// const cards = Array.from(document.querySelectorAll(".card"));
// const buttons = document.querySelectorAll(".filters button");
// const search = document.getElementById("search");

// const lightbox = document.getElementById("lightbox");
// const lightboxImg = document.getElementById("lightbox-img");
// const nextBtn = document.getElementById("next");
// const prevBtn = document.getElementById("prev");
// const closeBtn = document.getElementById("close");

// let currentIndex = 0;
// let images = [];
// let filteredCards = cards.slice(); // Cards after filter/search

// // Pagination setup
// const itemsPerPage = 6; // Number of images per page
// let currentPage = 1;
// const gallery = document.getElementById("gallery");

// function renderGallery() {
//   gallery.innerHTML = "";
//   const start = (currentPage - 1) * itemsPerPage;
//   const end = start + itemsPerPage;
//   const pageCards = filteredCards.slice(start, end);

//   pageCards.forEach((card, index) => {
//     gallery.appendChild(card);
//   });

//   renderPagination();
// }

// // Pagination buttons
// function renderPagination() {
//   const paginationContainer = document.getElementById("pagination") || document.createElement("div");
//   paginationContainer.id = "pagination";
//   paginationContainer.className = "pagination";

//   const totalPages = Math.ceil(filteredCards.length / itemsPerPage);
//   paginationContainer.innerHTML = "";

//   for (let i = 1; i <= totalPages; i++) {
//     const btn = document.createElement("button");
//     btn.textContent = i;
//     btn.className = i === currentPage ? "active" : "";
//     btn.addEventListener("click", () => {
//       currentPage = i;
//       renderGallery();
//     });
//     paginationContainer.appendChild(btn);
//   }

//   if (!document.getElementById("pagination")) {
//     gallery.parentElement.appendChild(paginationContainer);
//   }
// }

// // Setup images for lightbox
// cards.forEach((card, index) => {
//   const img = card.querySelector("img");
//   images.push(img.src);

//   card.addEventListener("click", () => {
//     currentIndex = images.indexOf(img.src);
//     lightbox.style.display = "flex";
//     lightboxImg.src = images[currentIndex];
//   });
// });

// // Lightbox navigation
// nextBtn.onclick = () => {
//   currentIndex = (currentIndex + 1) % images.length;
//   lightboxImg.src = images[currentIndex];
// };

// prevBtn.onclick = () => {
//   currentIndex = (currentIndex - 1 + images.length) % images.length;
//   lightboxImg.src = images[currentIndex];
// };

// closeBtn.onclick = () => {
//   lightbox.style.display = "none";
// };

// // Filter buttons
// buttons.forEach((button) => {
//   button.onclick = () => {
//     const filter = button.dataset.filter;
//     filteredCards = cards.filter((card) => {
//       return filter === "all" || card.classList.contains(filter.toLowerCase());
//     });
//     currentPage = 1;
//     renderGallery();
//   };
// });

// // Search functionality
// search.addEventListener("keyup", () => {
//   const value = search.value.toLowerCase();
//   filteredCards = cards.filter((card) => card.className.toLowerCase().includes(value));
//   currentPage = 1;
//   renderGallery();
// });

// // Initial render
// renderGallery();



const allCards = [
  {src:"https://i.pinimg.com/736x/15/d8/7d/15d87d586658f3d7f0bf1518258837f5.jpg", price:"$16", author:"Alex Ivanov", category:"abstract"},
  {src:"https://i.pinimg.com/736x/a6/fd/0a/a6fd0af75bba8c8713667686699c70bb.jpg", price:"$49", author:"Alex Romanov", category:"painting"},
  {src:"https://i.pinimg.com/1200x/97/2e/53/972e530e72605c309de5a596685c1707.jpg", price:"$28", author:"Roselyn", category:"painting"},
  {src:"https://i.pinimg.com/736x/cc/7f/cf/cc7fcf75f4fddd91cb271438cb92d295.jpg", price:"$28", author:"Roselyn", category:"sculpture"},
  {src:"https://i.pinimg.com/736x/8d/5e/c8/8d5ec8fe96c84ebdb7775312550d9dfd.jpg", price:"$95", author:"John Carter", category:"abstract"},
  {src:"https://i.pinimg.com/1200x/42/af/77/42af77d06ea0f3eb256dc86244fac1a3.jpg", price:"$28", author:"Roselyn", category:"sculpture"},
  {src:"https://i.pinimg.com/736x/42/0c/39/420c3981183eaaa97e75a457f6d2b365.jpg", price:"$45", author:"Andrew", category:"digital"},
  {src:"https://i.pinimg.com/736x/8f/4b/ee/8f4beee47a8fabad71f5861fee7111d6.jpg", price:"$45", author:"Andrew", category:"painting"},
  {src:"https://i.pinimg.com/736x/3b/e9/c0/3be9c0207219b7846728cc7c72472c7d.jpg", price:"$45", author:"Andrew", category:"digital"},
  {src:"https://i.pinimg.com/736x/8f/4b/ee/8f4beee47a8fabad71f5861fee7111d6.jpg", price:"$45", author:"Andrew", category:"photography"},
  {src:"https://i.pinimg.com/1200x/8b/8d/68/8b8d68a2fbfd23930de9dbc9da6fb0c2.jpg", price:"$45", author:"Andrew", category:"photography"},
  {src:"https://i.pinimg.com/736x/cd/27/42/cd2742c642c0d8fcd2a8f84153d8d192.jpg", price:"$45", author:"Andrew", category:"digital"},
  {src:"https://i.pinimg.com/736x/e1/30/ac/e130ac93e37ec7e0f666ec4a8637f368.jpg", price:"$45", author:"Andrew", category:"digital"},
  {src:"https://i.pinimg.com/736x/80/e3/7b/80e37ba64838a223a6a85ce1fd2564e9.jpg", price:"$45", author:"Andrew", category:"photography"},
  {src:"https://i.pinimg.com/736x/45/00/3d/45003dfb0ab55cb315dc6aa71e94ebe0.jpg", price:"$32", author:"Dmitri", category:"painting"},
  {src:"https://i.pinimg.com/1200x/9d/ae/a4/9daea4b59a23502f0837aa52dacb8eac.jpg", price:"$45", author:"Andrew", category:"photography"},
  {src:"https://i.pinimg.com/736x/94/fc/79/94fc79766b8213fa61c7b3329abeab92.jpg", price:"$55", author:"Olivia", category:"digital"},
  {src:"https://i.pinimg.com/736x/2c/39/aa/2c39aa7f88d2e0b2ed5aa1a6db9d14fa.jpg", price:"$65", author:"Liam", category:"painting"},
  {src:"https://i.pinimg.com/736x/51/b1/11/51b1112e8c60f333a8fcd9aecef86ae4.jpg", price:"$75", author:"Emma", category:"sculpture"},
  {src:"https://i.pinimg.com/736x/be/70/5b/be705bc450a532c24bb946ad9f7bf2ac.jpg", price:"$85", author:"Noah", category:"sculpture"},
  {src:"https://i.pinimg.com/736x/5e/1d/11/5e1d11e3e2f8b0b9188b0b69d8a9b6e8.jpg", price:"$60", author:"Sophia", category:"painting"},
  {src:"https://i.pinimg.com/736x/48/1a/8f/481a8fe9e99e28b23b9a646dba7b690c.jpg", price:"$70", author:"James", category:"digital"},
  {src:"https://i.pinimg.com/1200x/39/a0/91/39a091fe2be294c0f223cce4d7061240.jpg", price:"$80", author:"Mia", category:"sculpture"},
  {src:"https://i.pinimg.com/1200x/e9/97/51/e997518c36681eacffd7bb3fe5894c61.jpg", price:"$90", author:"William", category:"abstract"},
  {src:"https://i.pinimg.com/736x/2a/f6/f6/2af6f6cebb90fd5fa9648d5a4e1e66c2.jpg", price:"$95", author:"Isabella", category:"sculpture"},
  {src:"https://i.pinimg.com/736x/b8/4a/b9/b84ab9b1f6117b4c6347d56f2b969381.jpg", price:"$50", author:"Lucas", category:"digital"}
];

const gallery = document.getElementById("gallery");
const paginationContainer = document.getElementById("pagination");
const buttons = document.querySelectorAll(".filters button");

let filteredCards = allCards.slice(); // default: all cards
let currentPage = 1;
const itemsPerPage = 6;

// --- Render gallery based on current page and filter ---
function renderGallery() {
  gallery.innerHTML = "";
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const pageCards = filteredCards.slice(start, end);

  pageCards.forEach((cardData, index) => {
   const card = document.createElement("div");
card.className = "card " + cardData.category;
card.innerHTML = `
  <img src="${cardData.src}" />
  <div class="info">
    <h3>${cardData.price}</h3>
    <p>${cardData.author}</p>
  </div>
`;
gallery.appendChild(card);

    // Lightbox click
    card.addEventListener("click", () => {
      currentIndex = allCards.indexOf(cardData);
      lightbox.style.display = "flex";
      lightboxImg.src = cardData.src;
    });
  });

  renderPagination();
}

// --- Render pagination buttons ---
function renderPagination() {
  paginationContainer.innerHTML = "";
  const totalPages = Math.ceil(filteredCards.length / itemsPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentPage = i;
      renderGallery();
    });
    paginationContainer.appendChild(btn);
  }
}

// --- Lightbox setup ---
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const closeBtn = document.getElementById("close");
let currentIndex = 0;

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % allCards.length;
  lightboxImg.src = allCards[currentIndex].src;
};
prevBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + allCards.length) % allCards.length;
  lightboxImg.src = allCards[currentIndex].src;
};
closeBtn.onclick = () => (lightbox.style.display = "none");

// --- Filter buttons ---
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter.toLowerCase();
    filteredCards =
      filter === "all"
        ? allCards.slice()
        : allCards.filter((c) => c.category === filter);
    currentPage = 1;
    renderGallery();
  });
});

// --- Initial render ---
renderGallery();