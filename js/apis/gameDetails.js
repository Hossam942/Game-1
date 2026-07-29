// const API_KEY = "a8d08a07aemshfe9e2d00390337cp1cef13jsn5e4abe62a3d5";
// const API_HOST = "free-to-play-games-database.p.rapidapi.com";

// const gamesContainer = document.getElementById("games-container");
// const modal = document.getElementById("details-modal");
// const modalBody = document.getElementById("modal-body");
// const closeModalBtn = document.getElementById("close-modal-btn");

// function openModal() {
//     if (!modal) return;
//     modal.classList.remove("hidden");
//     document.body.style.overflow = "hidden";
// }

// function closeModal() {
//     if (!modal) return;
//     modal.classList.add("hidden");
//     document.body.style.overflow = "";
// }

// if (closeModalBtn) {
//     closeModalBtn.addEventListener("click", closeModal);
// }

// if (modal) {
//     modal.addEventListener("click", function (e) {
//         if (e.target === modal) {
//             closeModal();
//         }
//     });
// }

// async function getGameDetails(id) {
//     if (!modalBody) return;

//     modalBody.innerHTML = '<div class="loading"><h2>جاري التحميل...</h2></div>';
//     openModal();

//     const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
//     const options = {
//         method: "GET",
//         headers: {
//             "X-RapidAPI-Key": API_KEY,
//             "X-RapidAPI-Host": API_HOST
//         }
//     };

//     try {
//         const response = await fetch(url, options);
//         if (!response.ok) {
//             throw new Error("تعذر تحميل تفاصيل اللعبة.");
//         }

//         const game = await response.json();
//         renderGameModal(game);
//     } catch (error) {
//         console.error(error);
//         modalBody.innerHTML = '<div class="error-msg"><h2>تعذر تحميل التفاصيل.</h2></div>';
//     }
// }

// function renderGameModal(game) {
//     if (!modalBody) return;

//     const description = game.description || game.short_description || "لا يوجد وصف متاح لهذه اللعبة في الوقت الحالي.";

//     modalBody.innerHTML = `
//         <div class="details-wrapper">
//             <div class="details-img-wrap">
//                 <img src="${game.thumbnail}" alt="${game.title}" />
//             </div>
//             <div class="details-info">
//                 <h2>${game.title}</h2>
//                 <p class="badge-item">${game.genre || "N/A"}</p>
//                 <p class="badge-item">${game.platform || "N/A"}</p>
//                 <p class="details-desc">${description}</p>
//                 <ul>
//                     <li><strong>Developer:</strong> ${game.developer || "N/A"}</li>
//                     <li><strong>Release Date:</strong> ${game.release_date || "N/A"}</li>
//                 </ul>
//                 <a href="${game.game_url}" target="_blank" rel="noopener noreferrer" class="free-badge">Play Now</a>
//             </div>
//         </div>
//     `;
// }

// if (gamesContainer) {
//     gamesContainer.addEventListener("click", function (e) {
//         const card = e.target.closest(".game-card");
//         if (!card) return;

//         const id = card.getAttribute("data-id");
//         if (id) {
//             getGameDetails(id);
//         }
//     });
// }