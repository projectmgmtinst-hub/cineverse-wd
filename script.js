let price = 0;
let selectedSeats = [];

function bookMovie(name, moviePrice) {
    localStorage.setItem("movie", name);
    localStorage.setItem("price", moviePrice);
    window.location.href = "booking.html";
}

function loadMovie() {
    document.getElementById("movie").value = localStorage.getItem("movie");
    price = parseInt(localStorage.getItem("price"));
    createSeats();
}

function createSeats() {
    let container = document.getElementById("seatContainer");
    container.innerHTML = "";

    for (let i = 1; i <= 30; i++) {
        let seat = document.createElement("div");
        seat.classList.add("seat");

        if (Math.random() < 0.2) {
            seat.classList.add("booked");
        }

        seat.addEventListener("click", () => selectSeat(seat, i));
        container.appendChild(seat);
    }
}

function selectSeat(seat, seatNumber) {
    if (seat.classList.contains("booked")) return;

    seat.classList.toggle("selected");

    if (selectedSeats.includes(seatNumber)) {
        selectedSeats = selectedSeats.filter(s => s !== seatNumber);
    } else {
        selectedSeats.push(seatNumber);
    }

    calculate();
}

function calculate() {
    let total = selectedSeats.length * price;
    document.getElementById("total").innerText = "Total: ₹" + total;
}

function confirmBooking() {
    if (selectedSeats.length === 0) {
        alert("Please select seats!");
        return;
    }

    alert(
        "Booking Confirmed!\n\nSeats: " +
        selectedSeats.join(", ") +
        "\nTotal: ₹" +
        (selectedSeats.length * price)
    );
}
let foodCart = [];

function addFood(name, price) {
    let foodCart = JSON.parse(localStorage.getItem("food")) || [];

    foodCart.push({name, price});

    localStorage.setItem("food", JSON.stringify(foodCart));

    alert(name + " added to your snacks 🍿");
}
function loadMovie() {
    document.getElementById("movie").value = localStorage.getItem("movie");
    price = parseInt(localStorage.getItem("price"));
    createSeats();
    loadFood();
}

function loadFood() {
    let food = JSON.parse(localStorage.getItem("food")) || [];
    let text = "";
    let totalFood = 0;

    if (food.length === 0) {
        document.getElementById("foodItems").innerText = "No food selected";
        window.foodTotal = 0;
        return;
    }

    food.forEach(item => {
        text += item.name + " (₹" + item.price + ")\n";
        totalFood += item.price;
    });

    document.getElementById("foodItems").innerText = text;
    window.foodTotal = totalFood;
}

function calculate() {
    let total = selectedSeats.length * price + (window.foodTotal || 0);

    document.getElementById("total").innerText =
        "Tickets: ₹" + (selectedSeats.length * price);

    document.getElementById("finalTotal").innerText =
        "Final Total: ₹" + total;
}