 const form = document.querySelector("#repairForm");
const output = document.querySelector("#output");
const list = document.querySelector("#bookingsList");
const search = document.querySelector("#search");


// ========================
// GET BOOKINGS
// ========================
function getBookings() {
    return JSON.parse(localStorage.getItem("bookings")) || [];
}


// ========================
// SAVE BOOKINGS
// ========================
function saveBookings(bookings) {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}


// ========================
// DISPLAY ALL BOOKINGS (ADMIN VIEW)
// ========================
function displayBookings() {
    const bookings = getBookings();
    list.innerHTML = "";

    bookings.forEach((b, index) => {
        const div = document.createElement("div");
        div.className = "booking";

        div.innerHTML = `
            <strong>${b.name}</strong> (${b.phone})<br>
            ID: ${b.id}<br>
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


// ========================
// FORM SUBMIT
// ========================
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
        id: Date.now().toString(),
        name,
        phone,
        model,
        status: "Pending",
        cost: ""
    };

    const bookings = getBookings();
    bookings.push(booking);
    saveBookings(bookings);

    // SUCCESS MESSAGE (CUSTOMER VIEW)
    output.innerHTML = `
        <p style="color: green;">Booking successful ✔</p>
        <p><strong>Your Booking ID:</strong> ${booking.id}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Device:</strong> ${model}</p>
        <p><strong>Status:</strong> Pending</p>
    `;

    // AUTO CLEAR MESSAGE AFTER 5 SECONDS
    setTimeout(() => {
        output.innerHTML = "";
    }, 5000);

    form.reset();
});


// ========================
// DELETE BOOKING
// ========================
function deleteBooking(index) {
    const bookings = getBookings();
    bookings.splice(index, 1);
    saveBookings(bookings);
    displayBookings();
}


// ========================
// UPDATE STATUS
// ========================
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


// ========================
// ADD COST
// ========================
function addCost(index) {
    const cost = prompt("Enter repair cost:");

    if (cost) {
        const bookings = getBookings();
        bookings[index].cost = cost;
        saveBookings(bookings);
        displayBookings();
    }
}


// ========================
// SEARCH (FULL HISTORY VIEW)
// ========================
function findBooking(filter) {
    const bookings = getBookings();

    const results = bookings.filter(b =>
        b.id.includes(filter) ||
        b.phone.includes(filter) ||
        b.name.toLowerCase().includes(filter.toLowerCase())
    );

    if (results.length === 0) {
        output.innerHTML = "<p style='color:red;'>No booking found</p>";
        return;
    }

    output.innerHTML = "<h3>📦 Booking History</h3>";

    results.forEach(result => {
        output.innerHTML += `
            <div style="border:1px solid #ccc; margin:10px; padding:10px;">
                <p><strong>ID:</strong> ${result.id}</p>
                <p><strong>Name:</strong> ${result.name}</p>
                <p><strong>Phone:</strong> ${result.phone}</p>
                <p><strong>Device:</strong> ${result.model}</p>
                <p><strong>Status:</strong> ${result.status}</p>
                <p><strong>Cost:</strong> ${result.cost || "Not set"}</p>
            </div>
        `;
    });
}


// SEARCH INPUT
search.addEventListener("input", function () {
    findBooking(search.value);
});
// INITIAL LOAD.
displayBookings();