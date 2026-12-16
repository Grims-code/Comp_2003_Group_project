// ==========================================
// THERAPY ROOM BOOKING SYSTEM
// ==========================================


// ==========================================
// DATE RESTRICTIONS
// ==========================================

const today = new Date();
today.setHours(0, 0, 0, 0);

const maximumDate = new Date(today);
maximumDate.setDate(maximumDate.getDate() + 42);

function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateString) {
    if (!dateString) return "Not selected";

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB");
}


// Apply date restrictions to both date selectors.

const dateInputs = [
    document.getElementById("searchDate"),
    document.getElementById("detailDate")
];

dateInputs.forEach(input => {
    input.min = formatDate(today);
    input.max = formatDate(maximumDate);
    input.value = formatDate(today);
});

// ==========================================
// LIGHT MODE / DARK MODE
// ==========================================

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Apply the selected theme.

function setTheme(isDark) {

    if (isDark) {

        document.body.classList.add("dark-mode");

        // Change moon to sun.

        themeIcon.innerHTML = "&#9728;";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to light mode"
        );

    } else {

        document.body.classList.remove("dark-mode");

        // Change sun to moon.

        themeIcon.innerHTML = "&#9790;";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to dark mode"
        );

    }

}


// Load the saved theme.
// If no preference exists, use light mode.

const savedTheme = localStorage.getItem("theme");

setTheme(savedTheme === "dark");


// Switch between light and dark mode when clicked.

themeToggle.addEventListener("click", () => {

    const isDark =
        document.body.classList.contains("dark-mode");

    const newTheme = !isDark;

    setTheme(newTheme);

    // Save the user's preference.

    localStorage.setItem(
        "theme",
        newTheme ? "dark" : "light"
    );

});

// ==========================================
// PAGE NAVIGATION
// ==========================================

const pages = document.querySelectorAll(".page");
const navigationLinks = document.querySelectorAll(
    ".site-header nav a[data-page]"
);

function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    // Highlight the current page in navigation.

    navigationLinks.forEach(link => {

        const linkPage = link.dataset.page;

        let isActive = false;

        if (pageId === "dashboard" && linkPage === "dashboard") {
            isActive = true;
        }

        if (
            (pageId === "rooms" || pageId === "roomDetails") &&
            linkPage === "rooms"
        ) {
            isActive = true;
        }

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

    // Update the browser address without reloading.

    const hashNames = {
        rooms: "rooms",
        roomDetails: "rooms",
        confirmation: "confirmation",
        dashboard: "dashboard"
    };

    history.replaceState(null, "", "#" + hashNames[pageId]);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Handle all navigation buttons and links.

document.addEventListener("click", event => {

    const navigationButton = event.target.closest("[data-page]");

    if (navigationButton) {

        event.preventDefault();

        showPage(navigationButton.dataset.page);

    }

});


// Open the correct page if a URL hash is supplied.

function loadInitialPage() {

    const hash = window.location.hash.replace("#", "");

    const validPages = [
        "rooms",
        "dashboard",
        "confirmation"
    ];

    if (validPages.includes(hash)) {
        showPage(hash);
    } else {
        showPage("rooms");
    }

}

loadInitialPage();


// ==========================================
// ACCOUNT AND LOGOUT LINKS
// ==========================================

document.getElementById("accountLink").addEventListener(
    "click",
    event => {

        event.preventDefault();

        alert("Account settings are not available in this prototype.");

    }
);

document.getElementById("logoutLink").addEventListener(
    "click",
    event => {

        event.preventDefault();

        const logout = confirm("Are you sure you want to log out?");

        if (logout) {
            alert("Logout functionality would be connected to the login system.");
        }

    }
);


// ==========================================
// ROOM DATA
// ==========================================

const rooms = {

    "101": {
        name: "Room 101",
        title: "Private Therapy Room",
        floor: "First Floor",
        description:
            "This room provides a comfortable and private environment for individual therapy sessions.",
        facilities: [
            "Comfortable chairs",
            "Sofa",
            "Desk",
            "Natural lighting"
        ],
        image:
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900"
    },

    "102": {
        name: "Room 102",
        title: "Quiet Therapy Room",
        floor: "Ground Floor",
        description:
            "A quiet and spacious therapy room suitable for private consultations.",
        facilities: [
            "Comfortable chairs",
            "Table",
            "Private consultation space"
        ],
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900"
    },

    "103": {
        name: "Room 103",
        title: "Individual Therapy Room",
        floor: "Second Floor",
        description:
            "A bright and welcoming room suitable for individual therapy sessions.",
        facilities: [
            "Sofa",
            "Desk",
            "Natural lighting",
            "Comfortable seating"
        ],
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900"
    }

};


// Store the current booking information.

let currentBooking = {
    room: "101",
    date: "",
    start: "",
    end: ""
};

let selectedSlot = null;


// ==========================================
// ROOM SELECTOR
// ==========================================

const searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", event => {

    event.preventDefault();

    const date = document.getElementById("searchDate").value;
    const start = document.getElementById("startTime").value;
    const end = document.getElementById("endTime").value;

    const message = document.getElementById("searchMessage");

    if (!date) {

        message.textContent = "Please select a booking date.";
        message.className = "feedback error";

        return;

    }

    if (start >= end) {

        message.textContent =
            "The end time must be later than the start time.";

        message.className = "feedback error";

        return;

    }

    message.textContent =
        `Search criteria selected: ${formatDisplayDate(date)}, ${start} - ${end}.`;

    message.className = "feedback success";

    // This is intentionally a visual search prototype.
    // Actual filtering has not been implemented.

});


// ==========================================
// VIEW ROOM BUTTONS
// ==========================================

document.querySelectorAll(".view-room").forEach(button => {

    button.addEventListener("click", () => {

        const roomId = button.dataset.room;

        openRoom(roomId);

    });

});


function openRoom(roomId) {

    const room = rooms[roomId];

    if (!room) return;

    currentBooking.room = roomId;

    currentBooking.date =
        document.getElementById("searchDate").value ||
        formatDate(today);

    currentBooking.start =
        document.getElementById("startTime").value;

    currentBooking.end =
        document.getElementById("endTime").value;

    selectedSlot = null;

    document.getElementById("detailRoomTitle").textContent =
        `${room.name} - ${room.title}`;

    document.getElementById("detailDescription").textContent =
        room.description;

    document.getElementById("detailFloor").innerHTML =
        `<strong>Floor:</strong> ${room.floor}`;

    document.getElementById("detailRoomImage").src =
        room.image;

    document.getElementById("detailRoomImage").alt =
        `Photograph of ${room.name}`;

    const facilities =
        document.getElementById("detailFacilities");

    facilities.replaceChildren();

    room.facilities.forEach(facility => {

        const item = document.createElement("li");

        item.textContent = facility;

        facilities.appendChild(item);

    });

    const detailDate = document.getElementById("detailDate");

    detailDate.value = currentBooking.date;

    generateTimeSlots();

    showPage("roomDetails");

}


// ==========================================
// TIME SLOT AVAILABILITY
// ==========================================

// Sample availability data for demonstration.
// A real system would retrieve this from a database.

function generateTimeSlots() {

    const container = document.getElementById("timeSlots");

    const message = document.getElementById("slotMessage");

    const bookButton = document.getElementById("bookRoomButton");

    container.replaceChildren();

    selectedSlot = null;

    bookButton.disabled = true;

    message.textContent =
        "Please select an available time slot.";

    message.className = "feedback";

    const date = document.getElementById("detailDate").value;

    const roomId = currentBooking.room;

    if (!date) return;

    // Generate sample availability based on room and date.
    // This is illustrative, not real-time availability.

    const dayNumber = new Date(date + "T00:00:00").getDate();

    const slots = [
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00"
    ];

    slots.forEach((start, index) => {

        const hour = Number(start.substring(0, 2));

        const end = String(hour + 1).padStart(2, "0") + ":00";

        // Example availability pattern.

        const unavailable =
            (index + dayNumber + Number(roomId)) % 4 === 0;

        const button = document.createElement("button");

        button.type = "button";

        button.className = unavailable
            ? "time-slot unavailable-slot"
            : "time-slot available-slot";

        button.textContent =
            `${start} - ${end} | ${unavailable ? "Unavailable" : "Available"}`;

        button.setAttribute(
            "aria-label",
            `${start} to ${end}, ${unavailable ? "Unavailable" : "Available"}`
        );

        if (unavailable) {

            button.disabled = true;

        } else {

            button.addEventListener("click", () => {

                selectTimeSlot(button, start, end);

            });

        }

        container.appendChild(button);

    });

}


// ==========================================
// SELECT A TIME SLOT
// ==========================================

function selectTimeSlot(button, start, end) {

    document.querySelectorAll(".time-slot").forEach(slot => {

        slot.classList.remove("selected-slot");

        slot.setAttribute("aria-pressed", "false");

    });

    button.classList.add("selected-slot");

    button.setAttribute("aria-pressed", "true");

    selectedSlot = {
        start: start,
        end: end
    };

    currentBooking.date =
        document.getElementById("detailDate").value;

    currentBooking.start = start;

    currentBooking.end = end;

    const message = document.getElementById("slotMessage");

    message.textContent =
        `Selected slot: ${start} - ${end}. You can now book this room.`;

    message.className = "feedback success";

    document.getElementById("bookRoomButton").disabled = false;

}


// Update availability whenever the date changes.

document.getElementById("detailDate").addEventListener(
    "change",
    event => {

        const date = event.target.value;

        if (!date) {

            selectedSlot = null;

            document.getElementById("bookRoomButton").disabled = true;

            document.getElementById("timeSlots").replaceChildren();

            document.getElementById("slotMessage").textContent =
                "Please select a date.";

            return;

        }

        currentBooking.date = date;

        generateTimeSlots();

    }
);


// ==========================================
// BOOK ROOM
// ==========================================

document.getElementById("bookRoomButton").addEventListener(
    "click",
    () => {

        if (!selectedSlot) {

            alert("Please select an available time slot first.");

            return;

        }

        // Carry the selected details into the review page.

        currentBooking.start = selectedSlot.start;

        currentBooking.end = selectedSlot.end;

        populateBookingDetails();

        // Always show the review before the success screen.

        document.getElementById("bookingReview").hidden = false;

        document.getElementById("bookingSuccess").hidden = true;

        showPage("confirmation");

    }
);


// ==========================================
// POPULATE BOOKING DETAILS
// ==========================================

function populateBookingDetails() {

    const room = rooms[currentBooking.room];

    const duration =
        Number(currentBooking.end.substring(0, 2)) -
        Number(currentBooking.start.substring(0, 2));

    document.getElementById("reviewRoom").textContent =
        room.name;

    document.getElementById("reviewFloor").textContent =
        room.floor;

    document.getElementById("reviewDate").textContent =
        formatDisplayDate(currentBooking.date);

    document.getElementById("reviewStart").textContent =
        currentBooking.start;

    document.getElementById("reviewEnd").textContent =
        currentBooking.end;

    document.getElementById("reviewDuration").textContent =
        `${duration} Hour${duration === 1 ? "" : "s"}`;

}


// ==========================================
// CONFIRM BOOKING
// ==========================================

document.getElementById("confirmBooking").addEventListener(
    "click",
    () => {

        if (!currentBooking.date || !selectedSlot) {

            alert("Please select an available booking slot.");

            return;

        }

        const room = rooms[currentBooking.room];

        // Update the successful booking summary.

        document.getElementById("successRoom").textContent =
            room.name;

        document.getElementById("successFloor").textContent =
            room.floor;

        document.getElementById("successDate").textContent =
            formatDisplayDate(currentBooking.date);

        document.getElementById("successTime").textContent =
            `${currentBooking.start} - ${currentBooking.end}`;

        // Hide review and display success.
        // This demonstrates the two separate wireframe states.

        document.getElementById("bookingReview").hidden = true;

        document.getElementById("bookingSuccess").hidden = false;

        // Add the demonstration booking to the dashboard.

        addBookingToDashboard();

        showPage("confirmation");

    }
);


// ==========================================
// ADD BOOKING TO DASHBOARD
// ==========================================

function addBookingToDashboard() {

    const room = rooms[currentBooking.room];

    const container =
        document.getElementById("upcomingBookings");

    const booking = document.createElement("article");

    booking.className = "dashboard-booking";

    booking.innerHTML = `
        <div>
            <h3>NEW BOOKING</h3>
            <p><strong>Room:</strong> ${room.name}</p>
            <p><strong>Date:</strong> ${formatDisplayDate(currentBooking.date)}</p>
            <p><strong>Time:</strong> ${currentBooking.start} - ${currentBooking.end}</p>
            <p><strong>Location:</strong> Main Building</p>
            <span class="booking-status confirmed">Confirmed</span>
        </div>

        <button class="cancel-button" type="button">
            Cancel Booking
        </button>
    `;

    container.prepend(booking);

}


// ==========================================
// CANCEL BOOKINGS
// ==========================================

document.getElementById("upcomingBookings").addEventListener(
    "click",
    event => {

        const cancelButton = event.target.closest(".cancel-button");

        if (!cancelButton) return;

        const booking = cancelButton.closest(".dashboard-booking");

        const confirmed = confirm(
            "Are you sure you want to cancel this booking?"
        );

        if (!confirmed) return;

        // Update the booking status.

        const status = booking.querySelector(".booking-status");

        status.textContent = "Cancelled";

        status.classList.remove("confirmed");

        status.classList.add("cancelled");

        // Remove the cancellation button after cancellation.

        cancelButton.remove();

        // Visually move the booking into past bookings.

        booking.classList.add("past-booking");

        document.getElementById("pastBookings").prepend(booking);

    }
);


// ==========================================
// INITIALISE ROOM AVAILABILITY
// ==========================================

generateTimeSlots();
