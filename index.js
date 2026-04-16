  const form = document.querySelector("#repairForm");
const output = document.querySelector("#output");
const list = document.querySelector("#bookingsList");
const search = document.querySelector("#search");

// Load bookings
function getBookings() {
    return JSON.parse(localStorage.getItem("bookings")) || [];
}

// Save bookings
function saveBookings(bookings) {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

// Display bookings
function displayBookings(filter = "") {
    const bookings = getBookings();
    list.innerHTML = "";

    bookings
        .filter(b => b.phone.includes(filter))
        .forEach((b, index) => {
            const div = document.createElement("div");
            div.className = "booking";

            div.innerHTML = `
                <strong>${b.name}</strong> (${b.phone})<br>
                Device: ${b.model}<br>
                Status: ${b.status}<br>
                Cost: ${b.cost || "N/A"}<br>

                <button onclick="updateStatus(${index})">Change Status</button>
                <button onclick="addCost(${index})">Add Cost</button>
                <button onclick="deleteBooking(${index})">Delete</button>
            `;

            list.appendChild(div);
        });
}

// Submit form
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const model = document.getElementById("model").value;

    if (!name || !phone || !model) {
        output.textContent = "Fill all fields";
        output.style.color = "red";
        return;
    }

    const booking = {
        name,
        phone,
        model,
        status: "Pending",
        cost: ""
    };

    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);

    output.textContent = "Booking saved ✔";
    output.style.color = "green";

    form.reset();
    displayBookings();
});

// Delete
function deleteBooking(index) {
    const bookings = getBookings();
    bookings.splice(index, 1);
    saveBookings(bookings);
    displayBookings();
}

// Update status
function updateStatus(index) {
    const bookings = getBookings();

    if (bookings[index].status === "Pending") {
        bookings[index].status = "In Progress";
    } else if (bookings[index].status === "In Progress") {
        bookings[index].status = "Completed";
    } else {
        bookings[index].status = "Pending";
    }

    saveBookings(bookings);
    displayBookings();
}

// Add cost
function addCost(index) {
    const cost = prompt("Enter repair cost:");

    if (cost) {
        const bookings = getBookings();
        bookings[index].cost = cost;
        saveBookings(bookings);
        displayBookings();
    }
}

// Search
search.addEventListener("input", function () {
    displayBookings(search.value);
});

// Initial load
displayBookings();