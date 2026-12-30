// Simple JavaScript logic for the hotel booking interface project

// Hotel rooms data
let rooms = [
  { hotel: "Hotel Green Park", city: "Coimbatore", type: "Single", price: 1200, rating: 4.2, image: "images/hotel1.jpg", amenities: "📶 Free WiFi · 🍳 Breakfast", capacity: 1, offer: "10% OFF", icon: "🌳" },
  { hotel: "Hotel Green Park", city: "Coimbatore", type: "Double", price: 2000, rating: 4.2, image: "images/hotel2.jpg", amenities: "📶 Free WiFi · 🍳 Breakfast · 🅿️ Parking", capacity: 2, offer: "15% OFF", icon: "🌳" },
  { hotel: "Sea View Hotel", city: "Chennai", type: "Deluxe", price: 3500, rating: 4.5, image: "images/hotel3.jpg", amenities: "📶 Free WiFi · 🏊 Pool · 🍳 Breakfast", capacity: 3, offer: "20% OFF", icon: "🌊" },
  { hotel: "Sea View Hotel", city: "Chennai", type: "Suite", price: 6000, rating: 4.5, image: "images/hotel4.jpg", amenities: "📶 Free WiFi · 🏊 Pool · 🛎️ Room Service", capacity: 4, offer: "25% OFF", icon: "🌊" },
  { hotel: "Mountain Stay", city: "Ooty", type: "Double", price: 2500, rating: 4.7, image: "images/hotel5.jpg", amenities: "📶 Free WiFi · ☕ Tea/Coffee · 🅿️ Parking", capacity: 2, offer: "10% OFF", icon: "⛰️" },
  { hotel: "City Comfort Inn", city: "Madurai", type: "Single", price: 1000, rating: 4.0, image: "images/hotel6.jpg", amenities: "📶 Free WiFi · 🅿️ Parking", capacity: 1, offer: "5% OFF", icon: "🏙️" },
  { hotel: "Royal Orchid Suites", city: "Bangalore", type: "Deluxe", price: 4200, rating: 4.6, image: "images/hotel7.jpg", amenities: "📶 Free WiFi · 🏊 Pool · 🍳 Breakfast", capacity: 3, offer: "20% OFF", icon: "🌆" },
  { hotel: "Royal Orchid Suites", city: "Bangalore", type: "Suite", price: 7500, rating: 4.6, image: "images/hotel8.jpg", amenities: "📶 Free WiFi · 🛎️ Room Service · 🏋️ Gym", capacity: 4, offer: "30% OFF", icon: "🌆" },
  { hotel: "Lake View Hotel", city: "Hyderabad", type: "Double", price: 2800, rating: 4.4, image: "images/hotel9.jpg", amenities: "📶 Free WiFi · 🍳 Breakfast · 🅿️ Parking", capacity: 2, offer: "15% OFF", icon: "🏞️" },
  { hotel: "Lake View Hotel", city: "Hyderabad", type: "Single", price: 1600, rating: 4.4, image: "images/hotel10.jpg", amenities: "📶 Free WiFi · ☕ Tea/Coffee", capacity: 1, offer: "10% OFF", icon: "🏞️" },
  { hotel: "Backwater Resort", city: "Kochi", type: "Deluxe", price: 3900, rating: 4.8, image: "images/hotel11.jpg", amenities: "📶 Free WiFi · 🏊 Pool · 🍳 Breakfast", capacity: 3, offer: "25% OFF", icon: "🚤" },
  { hotel: "Backwater Resort", city: "Kochi", type: "Double", price: 2600, rating: 4.8, image: "images/hotel12.jpg", amenities: "📶 Free WiFi · 🅿️ Parking · ☕ Tea/Coffee", capacity: 2, offer: "15% OFF", icon: "🚤" }
];

let bookings = loadBookings();
let selectedRoom = null;
let editIndex = -1;
let wishlist = [];
let pendingBooking = null;
let reviews = loadReviews();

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
  let location = document.getElementById("locationSelect").value;
  let maxPrice = Number(document.getElementById("priceRange").value);

  // Copy rooms with original index, then search, filter and sort
  let displayRooms = rooms.map(function (room, index) {
    return { room: room, index: index };
  }).filter(function (item) {
    let matchesSearch = item.room.hotel.toLowerCase().includes(searchText) ||
      item.room.city.toLowerCase().includes(searchText);
    let matchesFilter = filterType === "All" || item.room.type === filterType;
    let matchesLocation = location === "All" || item.room.city === location;
    return matchesSearch && matchesFilter && matchesLocation && item.room.price <= maxPrice;
  });

  if (sortType === "low") {
    displayRooms.sort(function (a, b) { return a.room.price - b.room.price; });
  } else if (sortType === "high") {
    displayRooms.sort(function (a, b) { return b.room.price - a.room.price; });
  } else if (sortType === "rating") {
    displayRooms.sort(function (a, b) { return b.room.rating - a.room.rating; });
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
      '<img class="room-img" src="' + room.image + '" alt="' + room.hotel + '" onclick="openGallery(' + index + ')">' +
      '<span class="type-badge">' + room.type + " Room</span>" +
      "<h3>" + room.hotel + "</h3>" +
      "<p>📍 " + room.city + "</p>" +
      "<p>⭐ " + room.rating + " / 5 · 👥 " + room.capacity + " Guest(s)</p>" +
      "<p>" + room.amenities + "</p>" +
      '<p class="offer">🏷️ ' + room.offer + " · Free Cancellation</p>" +
      '<p class="price">Rs. ' + room.price + " <small>per night</small></p>" +
      '<button type="button" onclick="selectRoom(' + index + ')">Book This Room</button>' +
      '<button type="button" class="wish-btn" onclick="toggleWishlist(' + index + ')">' +
      (wishlist.includes(index) ? "❤️ Saved" : "🤍 Wishlist") + "</button>";
    roomsArea.appendChild(card);
  });
}

// Open big photo gallery
function openGallery(index) {
  let room = rooms[index];
  document.getElementById("galleryImg").src = room.image;
  document.getElementById("galleryTitle").textContent = room.hotel + ", " + room.city;
  document.getElementById("galleryInfo").textContent =
    room.type + " Room · ⭐ " + room.rating + " / 5 · Rs. " + room.price + " per night · " + room.amenities;
  document.getElementById("gallery").classList.remove("hidden");
}

document.getElementById("galleryCloseBtn").addEventListener("click", function () {
  document.getElementById("gallery").classList.add("hidden");
});

// Dark mode toggle
document.getElementById("darkBtn").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Colour theme change
function setTheme(theme) {
  document.body.className = document.body.classList.contains("dark") ? "dark theme-" + theme : "theme-" + theme;
}

// Price slider
document.getElementById("priceRange").addEventListener("input", function () {
  document.getElementById("priceValue").textContent = "Rs. " + this.value;
  showRooms();
});

// Reviews
function loadReviews() {
  let saved = localStorage.getItem("hotelReviews");
  if (saved) {
    return JSON.parse(saved);
  }
  return [
    { name: "sathish", hotel: "Sea View Hotel", rating: 5, text: "Super sea view, clean rooms, good breakfast!" },
    { name: "sunitha", hotel: "Mountain Stay", rating: 5, text: "Best stay in Ooty, very peaceful." },
    { name: "hari", hotel: "Backwater Resort", rating: 4, text: "Nice resort, pool was excellent." }
  ];
}

function showReviews() {
  let area = document.getElementById("reviewsArea");
  area.innerHTML = "";
  reviews.forEach(function (review) {
    let stars = "⭐".repeat(review.rating);
    let div = document.createElement("div");
    div.className = "review-card";
    div.innerHTML = "<strong>" + escapeHtml(review.name) + "</strong> · " + review.hotel +
      "<br>" + stars + "<p>" + escapeHtml(review.text) + "</p>";
    area.appendChild(div);
  });
}

document.getElementById("reviewBtn").addEventListener("click", function () {
  let name = document.getElementById("reviewName").value.trim();
  let text = document.getElementById("reviewText").value.trim();
  if (name === "" || text === "") {
    document.getElementById("reviewMessage").textContent = "Please enter your name and review.";
    return;
  }
  reviews.unshift({
    name: name,
    hotel: document.getElementById("reviewHotel").value,
    rating: Number(document.getElementById("reviewRating").value),
    text: text
  });
  localStorage.setItem("hotelReviews", JSON.stringify(reviews));
  showReviews();
  document.getElementById("reviewName").value = "";
  document.getElementById("reviewText").value = "";
  document.getElementById("reviewMessage").textContent = "Review added. Thank you!";
});

// Add or remove hotel from wishlist
function toggleWishlist(index) {
  if (wishlist.includes(index)) {
    wishlist = wishlist.filter(function (i) { return i !== index; });
    message.textContent = rooms[index].hotel + " removed from wishlist.";
  } else {
    wishlist.push(index);
    message.textContent = rooms[index].hotel + " added to wishlist ❤️";
  }
  showRooms();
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
function showBookings() {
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
      "<td>" + (booking.paymentMethod || "Cash") + "<br>" + (booking.paymentStatus || "Pending") + "</td>" +
      '<td><button type="button" class="edit-btn" onclick="editBooking(' + index + ')">Edit</button>' +
      '<button type="button" class="delete-btn" onclick="deleteBooking(' + index + ')">Cancel</button></td>';
    tableBody.appendChild(row);
  });

  if (shownCount === 0) {
    tableBody.innerHTML = '<tr><td colspan="10">No bookings found.</td></tr>';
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
  if (guestPhone.length !== 10 || isNaN(guestPhone)) {
    message.textContent = "Phone number must be 10 digits.";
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
    bookingId: "SN" + Math.floor(1000 + Math.random() * 9000),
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
    // New booking goes to payment page first
    pendingBooking = booking;
    document.getElementById("paymentSummary").textContent =
      booking.hotel + " (" + booking.type + " Room) - " + booking.nights +
      " night(s). Total to pay: Rs. " + booking.totalAmount;
    document.getElementById("paymentMessage").textContent = "";
    document.getElementById("paymentPage").classList.remove("hidden");
    return;
  }

  bookings[editIndex] = booking;
  editIndex = -1;
  document.getElementById("bookBtn").textContent = "Confirm Booking";
  message.textContent = "Booking updated successfully.";
  saveBookings();
  showBookings();
  document.getElementById("bookingForm").reset();
  selectedRoom = null;
  updatePrice();
  showRooms();
});

// Demo data button
document.getElementById("demoBtn").addEventListener("click", function () {
  bookings = [
    { guestName: "Arun Kumar", guestPhone: "9876543210", hotel: "Hotel Green Park", city: "Coimbatore", type: "Double", price: 2000, checkIn: "2026-12-28", checkOut: "2026-12-30", guests: 2, nights: 2, totalAmount: 4000, paymentMethod: "UPI", paymentStatus: "Paid" },
    { guestName: "Priya Sharma", guestPhone: "9123456780", hotel: "Sea View Hotel", city: "Chennai", type: "Deluxe", price: 3500, checkIn: "2026-12-29", checkOut: "2027-01-01", guests: 3, nights: 3, totalAmount: 10500, paymentMethod: "Card", paymentStatus: "Paid" }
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
document.getElementById("locationSelect").addEventListener("change", showRooms);

// Show UPI or card box based on selected method
document.querySelectorAll('input[name="payMethod"]').forEach(function (radio) {
  radio.addEventListener("change", function () {
    document.getElementById("upiBox").classList.toggle("hidden", radio.value !== "UPI" || !radio.checked);
    if (radio.checked) {
      document.getElementById("upiBox").classList.toggle("hidden", radio.value !== "UPI");
      document.getElementById("cardBox").classList.toggle("hidden", radio.value !== "Card");
      document.getElementById("payBtn").textContent = radio.value === "Cash" ? "Confirm Booking" : "Pay Now";
    }
  });
});

// Pay Now button
document.getElementById("payBtn").addEventListener("click", function () {
  if (!pendingBooking) {
    return;
  }
  let method = document.querySelector('input[name="payMethod"]:checked').value;
  let payMessage = document.getElementById("paymentMessage");

  if (method === "UPI") {
    let upiId = document.getElementById("upiId").value.trim();
    if (!upiId.includes("@")) {
      payMessage.textContent = "Please enter a valid UPI ID. Example: name@okhdfc";
      return;
    }
  }
  if (method === "Card") {
    let cardNumber = document.getElementById("cardNumber").value.replace(/ /g, "");
    let expiry = document.getElementById("cardExpiry").value.trim();
    let cvv = document.getElementById("cardCvv").value.trim();
    if (cardNumber.length !== 16 || isNaN(cardNumber)) {
      payMessage.textContent = "Card number must be 16 digits.";
      return;
    }
    if (expiry.length !== 5 || !expiry.includes("/")) {
      payMessage.textContent = "Enter expiry like 12/28.";
      return;
    }
    if (cvv.length !== 3 || isNaN(cvv)) {
      payMessage.textContent = "CVV must be 3 digits.";
      return;
    }
  }

  payMessage.textContent = "Processing payment...";
  document.getElementById("payBtn").disabled = true;

  setTimeout(function () {
    pendingBooking.paymentMethod = method;
    pendingBooking.paymentStatus = method === "Cash" ? "Pending" : "Paid";
    bookings.push(pendingBooking);
    saveBookings();
    showBookings();
    document.getElementById("paymentPage").classList.add("hidden");
    document.getElementById("payBtn").disabled = false;
    document.getElementById("popupText").textContent =
      "Booking ID: " + pendingBooking.bookingId + " | " + pendingBooking.guestName +
      ", your " + pendingBooking.type + " room at " + pendingBooking.hotel +
      " is booked for " + pendingBooking.nights + " night(s). Total: Rs. " +
      pendingBooking.totalAmount + " (" + method + " - " + pendingBooking.paymentStatus + ")";
    document.getElementById("popup").classList.remove("hidden");
    message.textContent = "Booking confirmed successfully.";
    pendingBooking = null;
    document.getElementById("bookingForm").reset();
    selectedRoom = null;
    updatePrice();
    showRooms();
  }, 1200);
});

// Cancel payment
document.getElementById("payCancelBtn").addEventListener("click", function () {
  pendingBooking = null;
  document.getElementById("paymentPage").classList.add("hidden");
  message.textContent = "Payment cancelled. Booking not confirmed.";
});

// Popup close button
document.getElementById("popupCloseBtn").addEventListener("click", function () {
  document.getElementById("popup").classList.add("hidden");
});

// Check-in date cannot be in the past
let today = new Date().toISOString().split("T")[0];
document.getElementById("checkIn").min = today;
document.getElementById("checkOut").min = today;

// Show rooms and bookings when page opens
showRooms();
showBookings();
showReviews();
