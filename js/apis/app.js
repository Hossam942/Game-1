// const API_KEY = "a8d08a07aemshfe9e2d00390337cp1cef13jsn5e4abe62a3d5";
// const API_HOST = "free-to-play-games-database.p.rapidapi.com";

// const gamesContainer = document.getElementById("games-container");
// const categoryButtons = document.querySelectorAll(".nav-btn");

// //======================== Fetch Games ========================//

// async function fetchGames(category = "") {
//     gamesContainer.innerHTML = `<div class="loading"><h2>Loading games...</h2></div>`;

   
//     let url = `https://free-to-play-games-database.p.rapidapi.com/api/games`;
//     if (category) {
//         url += `?category=${category}`;
//     }

//     try {
//         const response = await fetch(url, {
//             method: "GET",
//             headers: {
//                 "X-RapidAPI-Key": API_KEY,
//                 "X-RapidAPI-Host": API_HOST
//             }
//         });

//         if (!response.ok) {
//             throw new Error("عذراً، تعذر جلب البيانات من الخادم");
//         }

//         const games = await response.json();
//         displayGames(games);

//     } catch (error) {
//         console.error(error);
//         gamesContainer.innerHTML = `<div class="error-msg"><h2>${error.message}</h2></div>`;
//     }
// }



// function displayGames(games) {
//     if (!games || games.length === 0) {
//         gamesContainer.innerHTML = `<div class="error-msg"><h2>لا توجد ألعاب لعرضها</h2></div>`;
//         return;
//     }

//     let cartona = "";

  
//     const limitedGames = games.slice(0, 20);

//     for (let game of limitedGames) {
//         cartona += `
//         <div class="game-card" data-id="${game.id}">
//             <div class="card-img">
//                 <img src="${game.thumbnail}" alt="${game.title}">
//             </div>
//             <div class="card-body">
//                 <div class="card-title-wrap">
//                     <h3 class="card-title">${game.title}</h3>
//                     <span class="free-badge">Free</span>
//                 </div>
//                 <p class="card-desc">${game.short_description}</p>
//             </div>
//             <div class="card-footer">
//                 <span class="tag-badge">${game.genre}</span>
//                 <span class="platform-badge">${game.platform}</span>
//             </div>
//         </div>
//         `;
//     }

//     gamesContainer.innerHTML = cartona;
// }



// categoryButtons.forEach(btn => {
//     btn.addEventListener("click", function () {
//         categoryButtons.forEach(b => b.classList.remove("active"));
//         this.classList.add("active");
        
//         const category = this.dataset.category;
//         fetchGames(category);
//     });
// });

// fetchGames();