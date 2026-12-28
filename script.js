// Simple JavaScript logic for the hotel booking interface project

// Hotel rooms data

let rooms = [

  { hotel: "Hotel Green Park", city: "Coimbatore", type: "Single", price: 1200, rating: 4.2, icon: "🌳" },

  { hotel: "Hotel Green Park", city: "Coimbatore", type: "Double", price: 2000, rating: 4.2, icon: "🌳" },

  { hotel: "Sea View Hotel", city: "Chennai", type: "Deluxe", price: 3500, rating: 4.5, icon: "🌊" },

  { hotel: "Sea View Hotel", city: "Chennai", type: "Suite", price: 6000, rating: 4.5, icon: "🌊" },

  { hotel: "Mountain Stay", city: "Ooty", type: "Double", price: 2500, rating: 4.7, icon: "⛰️" },

  { hotel: "City Comfort Inn", city: "Madurai", type: "Single", price: 1000, rating: 4.0, icon: "🏙️" }

];



let bookings = loadBookings();

let selectedRoom = null;

let editIndex = -1;



let message = document.getElementById("message");

let roomsArea = document.getElementById("roomsArea");

let tableBody = document.getElementById("bookingTableBody");



// Load saved bookings from localStorage

function loadBookings() {

  let saved = localStorage.getItem("hotelBookings");

  if (saved) {

    return JSON.parse(saved);

  }

  return [];

}



// Save bookings to localStorage

function saveBookings() {

  localStorage.setItem("hotelBookings", JSON.stringify(bookings));

}



// Show hotel room cards

function showRooms() {

  roomsArea.innerHTML = "";



  let searchText = document.getElementById("hotelSearch").value.toLowerCase();

  let filterType = document.getElementById("roomFilter").value;

  let sortType = document.getElementById("priceSort").value;



  // Copy rooms with original index, then search, filter and sort

  let displayRooms = rooms.map(function (room, index) {

    return { room: room, index: index };

  }).filter(function (item) {

    let matchesSearch = item.room.hotel.toLowerCase().includes(searchText) ||

      item.room.city.toLowerCase().includes(searchText);

    let matchesFilter = filterType === "All" || item.room.type === filterType;

    return matchesSearch && matchesFilter;

  });



  if (sortType === "low") {

    displayRooms.sort(function (a, b) { return a.room.price - b.room.price; });

  } else if (sortType === "high") {

    displayRooms.sort(function (a, b) { return b.room.price - a.room.price; });

  }



  if (displayRooms.length === 0) {

    roomsArea.innerHTML = "<p>No hotels found.</p>";

  }



  displayRooms.forEach(function (item) {

    let room = item.room;

    let index = item.index;

    let card = document.createElement("div");

    card.className = "room-card";

    if (selectedRoom && selectedRoom.hotel === room.hotel && selectedRoom.type === room.type) {

      card.className = "room-card selected";

    }

    card.innerHTML =

      '<div class="room-icon">' + room.icon + "</div>" +

      "<h3>" + room.hotel + "</h3>" +

      "<p>" + room.city + " | " + room.type + " Room</p>" +

      "<p>Rating: " + room.rating + " / 5</p>" +

      '<p class="price">Rs. ' + room.price + " per night</p>" +

      '<button type="button" onclick="selectRoom(' + index + ')">Book This Room</button>';

    roomsArea.appendChild(card);

  });

}



// Select a room for booking

function selectRoom(index) {

  selectedRoom = rooms[index];

  document.getElementById("selectedHotel").value =

    selectedRoom.hotel + ", " + selectedRoom.city + " - " + selectedRoom.type +

    " Room (Rs. " + selectedRoom.price + "/night)";

  updatePrice();

  showRooms();

  message.textContent = "Room selected. Fill guest details and confirm booking.";

  let section = document.getElementById("bookingSection");

  if (section && section.scrollIntoView) {

    section.scrollIntoView({ behavior: "smooth" });

  }

}



// Calculate number of nights between two dates

function calculateNights(checkIn, checkOut) {

  let start = new Date(checkIn);

  let end = new Date(checkOut);

  let difference = end - start;

  return Math.round(difference / (1000 * 60 * 60 * 24));

}



// Update total amount display

function updatePrice() {

  let checkIn = document.getElementById("checkIn").value;

  let checkOut = document.getElementById("checkOut").value;

  let priceInfo = document.getElementById("priceInfo");



  if (selectedRoom && checkIn && checkOut) {

    let nights = calculateNights(checkIn, checkOut);

    if (nights > 0) {

      priceInfo.textContent = nights + " night(s) x Rs. " + selectedRoom.price +

        " = Total Rs. " + (nights * selectedRoom.price);

      return;

    }

  }

  priceInfo.textContent = "Total amount will appear here.";

}



// Escape user text before showing it in the table

function escapeHtml(text) {

  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

}



// Show bookings in the table

function showBookings()  {
  tableBody.innerHTML = "";

  let searchText = document.getElementById("bookingSearch").value.toLowerCase();
  let shownCount = 0;

  bookings.forEach(function (booking, index) {
    let matchesSearch = booking.guestName.toLowerCase().includes(searchText) ||
      booking.hotel.toLowerCase().includes(searchText);
    if (!matchesSearch) {
      return;
    }
    shownCount++;
    let row = document.createElement("tr");
    row.innerHTML =
      "<td>" + escapeHtml(booking.guestName) + "</td>" +
      "<td>" + booking.hotel + ", " + booking.city + "</td>" +
      "<td>" + booking.type + "</td>" +
      "<td>" + booking.checkIn + "</td>" +
      "<td>" + booking.checkOut + "</td>" +
      "<td>" + booking.guests + "</td>" +
      "<td>" + booking.nights + "</td>" +
      "<td>Rs. " + booking.totalAmount + "</td>" +
      '<td><button type="button" class="edit-btn" onclick="editBooking(' + index + ')">Edit</button>' +
      '<button type="button" class="delete-btn" onclick="deleteBooking(' + index + ')">Cancel</button></td>';
    tableBody.appendChild(row);
  });

  if (shownCount === 0) {
    tableBody.innerHTML = '<tr><td colspan="9">No bookings found.</td></tr>';
  }

  updateSummary();
}

// Edit a booking: fill the form with old values
function editBooking(index) {
  let booking = bookings[index];

  selectedRoom = { hotel: booking.hotel, city: booking.city, type: booking.type, price: booking.price };
  document.getElementById("selectedHotel").value =
    booking.hotel + ", " + booking.city + " - " + booking.type + " Room (Rs. " + booking.price + "/night)";
  document.getElementById("guestName").value = booking.guestName;
  document.getElementById("guestPhone").value = booking.guestPhone;
  document.getElementById("checkIn").value = booking.checkIn;
  document.getElementById("checkOut").value = booking.checkOut;
  document.getElementById("guestCount").value = booking.guests;

  editIndex = index;
  document.getElementById("bookBtn").textContent = "Update Booking";
  updatePrice();
  message.textContent = "Editing booking. Change details and click Update Booking.";
}

// Cancel a booking
function deleteBooking(index) {
  let confirmDelete = confirm("Cancel this booking?");
  if (confirmDelete) {
    bookings.splice(index, 1);
    saveBookings();
    showBookings();
    message.textContent = "Booking cancelled.";
  }
}

// Update summary cards
function updateSummary() {
  let totalAmount = 0;
  let totalNights = 0;

  bookings.forEach(function (booking) {
    totalAmount = totalAmount + booking.totalAmount;
    totalNights = totalNights + booking.nights;
  });

  document.getElementById("totalBookings").textContent = bookings.length;
  document.getElementById("totalAmount").textContent = "Rs. " + totalAmount;
  document.getElementById("totalNights").textContent = totalNights;
}

// Date change updates price
document.getElementById("checkIn").addEventListener("change", updatePrice);
document.getElementById("checkOut").addEventListener("change", updatePrice);

// Confirm booking
document.getElementById("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault();

  let guestName = document.getElementById("guestName").value.trim();
  let guestPhone = document.getElementById("guestPhone").value.trim();
  let checkIn = document.getElementById("checkIn").value;
  let checkOut = document.getElementById("checkOut").value;
  let guests = Number(document.getElementById("guestCount").value);

  // Simple validation
  if (!selectedRoom) {
    message.textContent = "Please select a room first.";
    return;
  }
  if (guestName === "" || guestPhone === "") {
    message.textContent = "Please enter guest name and phone number.";
    return;
  }
  if (!checkIn || !checkOut) {
    message.textContent = "Please select check-in and check-out dates.";
    return;
  }
  let nights = calculateNights(checkIn, checkOut);
  if (nights <= 0) {
    message.textContent = "Check-out date must be after check-in date.";
    return;
  }
  if (guests <= 0) {
    message.textContent = "Please enter number of guests.";
    return;
  }

  let booking = {
    guestName: guestName,
    guestPhone: guestPhone,
    hotel: selectedRoom.hotel,
    city: selectedRoom.city,
    type: selectedRoom.type,
    price: selectedRoom.price,
    checkIn: checkIn,
    checkOut: checkOut,
    guests: guests,
    nights: nights,
    totalAmount: nights * selectedRoom.price
  };

  if (editIndex === -1) {
    bookings.push(booking);
    message.textContent = "Booking confirmed successfully.";
  } else {
    bookings[editIndex] = booking;
    editIndex = -1;
    document.getElementById("bookBtn").textContent = "Confirm Booking";
    message.textContent = "Booking updated successfully.";
  }

  saveBookings();
  showBookings();
  document.getElementById("popupText").textContent =
    booking.guestName + ", your " + booking.type + " room at " + booking.hotel +
    " is booked for " + booking.nights + " night(s). Total: Rs. " + booking.totalAmount;
  document.getElementById("popup").classList.remove("hidden");
  document.getElementById("bookingForm").reset();
  selectedRoom = null;
  updatePrice();
  showRooms();
});

// Demo data button
document.getElementById("demoBtn").addEventListener("click", function () {
  bookings = [
    { guestName: "Arun Kumar", guestPhone: "9876543210", hotel: "Hotel Green Park", city: "Coimbatore", type: "Double", price: 2000, checkIn: "2026-12-28", checkOut: "2026-12-30", guests: 2, nights: 2, totalAmount: 4000 },
    { guestName: "Priya Sharma", guestPhone: "9123456780", hotel: "Sea View Hotel", city: "Chennai", type: "Deluxe", price: 3500, checkIn: "2026-12-29", checkOut: "2027-01-01", guests: 3, nights: 3, totalAmount: 10500 }
  ];

  editIndex = -1;
  document.getElementById("bookBtn").textContent = "Confirm Booking";
  saveBookings();
  showBookings();
  message.textContent = "Demo bookings loaded.";
});

// Reset button
document.getElementById("resetBtn").addEventListener("click", function () {
  bookings = [];
  editIndex = -1;
  document.getElementById("bookBtn").textContent = "Confirm Booking";
  saveBookings();
  showBookings();
  message.textContent = "All bookings cleared.";
});

// Quick filter chips
function quickFilter(type) {
  document.getElementById("roomFilter").value = type;
  showRooms();
}

// Search, filter and sort events
document.getElementById("hotelSearch").addEventListener("input", showRooms);
document.getElementById("roomFilter").addEventListener("change", showRooms);
document.getElementById("priceSort").addEventListener("change", showRooms);
document.getElementById("bookingSearch").addEventListener("input", showBookings);

// Popup close button
document.getElementById("popupCloseBtn").addEventListener("click", function () {
  document.getElementById("popup").classList.add("hidden");
});

// Show rooms and bookings when page opens
showRooms();
showBookings();
