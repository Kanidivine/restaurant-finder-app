
const API_URL = "https://tripadvisor16.p.rapidapi.com/api/v1/restaurant/searchRestaurants";
const API_KEY = "c30805ff86mshd2bc3e0c8b87479p1b0651jsnf62488032a95"; 

const restaurantContainer = document.getElementById("restaurant-list");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchButton");

function renderMessage(message, type = "info") {
  restaurantContainer.innerHTML = `
    <div class="message ${type}">
      <p>${message}</p>
    </div>
  `;
}


function renderRestaurants(list) {
  restaurantContainer.innerHTML = "";

  if (!list || list.length === 0) {
    renderMessage("No restaurants found ", "empty");
    return;
  }

  list.forEach((rest) => {
    const card = document.createElement("div");
    card.className = "card";

    const image = rest.squareImgUrl || "https://via.placeholder.com/300x150";
    const rating = rest.averageRating || "N/A";
    const location = rest.locationString || "Unknown";
    const price = rest.priceTag || "N/A";

    card.innerHTML = `
      <img src="${image}" alt="${rest.name}" />
      <div class="card-content">
        <h3>${rest.name}</h3>
        <p><i class="fa-solid fa-star"></i> ${rating}</p>
        <p><i class="fa-solid fa-location-dot"></i> ${location}</p>
        <p><i class="fa-solid fa-dollar-sign"></i> ${price}</p>
        <a href="details.html?id=${rest.restaurantId}" class="view-btn">View Details</a>
      </div>
    `;

    restaurantContainer.appendChild(card);
  });
}

async function loadRestaurants(query = "") {
  try {
    renderMessage("Loading restaurants... ", "loading");

    const url = query
      ? `${API_URL}?keyword=${encodeURIComponent(query)}&locationId=189117&page=1`
      : `${API_URL}?locationId=189117&page=1`;

    const options = {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": API_KEY,
        "X-RapidAPI-Host": "tripadvisor16.p.rapidapi.com",
      },
    };

    const response = await fetch(url, options);
    if (!response.ok) throw new Error("API request failed");

    const data = await response.json();
    console.log("API Response:", data);
    let restaurants = data.data?.data || [];

    
    restaurants = restaurants.slice(0, 10);

    renderRestaurants(restaurants);
  } catch (error) {
    console.error(error);
    renderMessage("Failed to load restaurants", "error");
  }
}


searchBtn.addEventListener("click", () => {
  loadRestaurants(searchInput.value.trim());
});

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    loadRestaurants(searchInput.value.trim());
  }
});

loadRestaurants();
