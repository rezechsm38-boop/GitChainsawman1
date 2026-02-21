const openSearchBnt = document.getElementById("openSearchBnt");
const searchModal = document.getElementById("searchModal");
const closeSearchModal = document.getElementById("closeSearchModal");

const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("usernameInput");

const foundModal = document.getElementById("foundModal");
const closeFoundModal = document.getElementById("closeFoundModal");
const profileContent = document.getElementById("profileContent");

const notFoundModal = document.getElementById("notFoundModal");
const closeNotFoundModal = document.getElementById("closeNotFoundModal");


// Open btn
openSearchBnt.addEventListener("click", () => {
  searchModal.classList.remove("hidden");
  searchModal.classList.add("flex");
});

// Closer
closeSearchModal.addEventListener("click", () => {
  searchModal.classList.add("hidden");
  searchModal.classList.remove("flex");
});

// Close Found Modal
closeFoundModal.addEventListener("click", () => {
  foundModal.classList.add("hidden");
  foundModal.classList.remove("flex");
});

// Close Not Found Modal
closeNotFoundModal.addEventListener("click", () => {
  notFoundModal.classList.add("hidden");
  notFoundModal.classList.remove("flex");
});


// Search Function
searchBtn.addEventListener("click", searchUser);
usernameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchUser();
});

async function searchUser() {
  const username = usernameInput.value.trim();
  if (!username) return;

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (!response.ok) {
      throw new Error("User not found");
    }

    const user = await response.json();
    displayUser(user);

    searchModal.classList.add("hidden");
    searchModal.classList.remove("flex");

    foundModal.classList.remove("hidden");
    foundModal.classList.add("flex");

  } catch (error) {
    searchModal.classList.add("hidden");
    searchModal.classList.remove("flex");

    notFoundModal.classList.remove("hidden");
    notFoundModal.classList.add("flex");
  }
}

function displayUser(user) {
  profileContent.innerHTML = `
    <div class="flex flex-col items-center text-center">
      <img src="${user.avatar_url}" 
        class="w-28 h-28 rounded-full border-4 border-green-500 shadow-lg">
      <h2 class="text-2xl font-bold mt-4">${user.name || user.login}</h2>
      <p class="text-[#737373]">@${user.login}</p>
      <p class="mt-2 text-sm">${user.bio || "No bio available."}</p>

      <div class="flex gap-6 mt-4">
        <div>
          <p class="font-bold">${user.public_repos}</p>
          <p class="text-xs text-[#737373]">Repos</p>
        </div>
        <div>
          <p class="font-bold">${user.followers}</p>
          <p class="text-xs text-[#737373]">Followers</p>
        </div>
        <div>
          <p class="font-bold">${user.following}</p>
          <p class="text-xs text-[#737373]">Following</p>
        </div>
      </div>

       <p class="font-bold mt-[5px]">${user.location}</p>

      <a href="${user.html_url}" 
        target="_blank"
        class="mt-5 text-white px-6 py-2 rounded-lg bg-gradient-to-br from-[#a600ff] to-[#ff00bb] transition">
        View Profile
      </a>
    </div>
  `;
}