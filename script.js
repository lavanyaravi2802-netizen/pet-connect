// =========================
// ⭐ SIDEBAR PAGE SWITCH
// =========================
const navLinks = document.querySelectorAll(".sidebar nav a");
const sections = document.querySelectorAll(".section");
const pageTitle = document.getElementById("pageTitle");

navLinks.forEach(link => {
    link.addEventListener("click", () => {

        // Active link highlight
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");

        // Show correct section
        const target = link.getAttribute("data-target");
        sections.forEach(sec => sec.classList.remove("visible"));
        document.getElementById(target).classList.add("visible");

        // Update title
        pageTitle.textContent = link.textContent.replace(/[^A-Za-z ]/g, "");
    });
});


// =========================
// ⭐ MOBILE MENU TOGGLE
// =========================
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});


// =========================
// ⭐ FAQ QUESTION TOGGLE
// =========================
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.nextElementSibling.classList.toggle("show");
    });
});


// =========================
// ⭐ CONNECT BUTTON ACTION
// =========================
const connectButtons = document.querySelectorAll(".connect-btn");

connectButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.textContent = "Connected ✔";
        btn.style.background = "#4CAF50";
        btn.style.color = "#fff";
        btn.disabled = true;
    });
});


// =========================
// ⭐ EDIT PROFILE POPUP
// =========================

// Create popup dynamically
function openEditPopup() {
    const popup = document.createElement("div");
    popup.className = "popup";
    popup.innerHTML = `
        <div class="popup-box">
            <h2>Edit Profile</h2>
            <input type="text" id="nameInput" placeholder="Enter new name">
            <button id="saveProfile">Save</button>
            <button id="closePopup">Cancel</button>
        </div>
    `;
    document.body.appendChild(popup);

    // Close popup
    document.getElementById("closePopup").onclick = () => popup.remove();

    // Save new name
    document.getElementById("saveProfile").onclick = () => {
        const newName = document.getElementById("nameInput").value;
        if (newName.trim() !== "") {
            document.querySelector(".username").textContent = newName;
        }
        popup.remove();
    };
}

document.querySelector(".edit-btn").addEventListener("click", openEditPopup);


// =========================
// ⭐ SETTINGS DROPDOWN ACTION
// =========================
const settingSelects = document.querySelectorAll("#settings select");

settingSelects.forEach(select => {
    select.addEventListener("change", () => {
        alert(`Updated: ${select.value}`);
    });
});


// =========================
// ⭐ OPTIONAL: ADD PET BUTTON
// =========================
// If you create a button: <button id="addPetBtn">Add Pet</button>

const addPetBtn = document.getElementById("addPetBtn");

if (addPetBtn) {
    addPetBtn.addEventListener("click", () => {
        alert("Feature coming soon! 🐶🐱");
    });
}

