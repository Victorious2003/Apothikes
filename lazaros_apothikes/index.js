// Modals (Τα παράθυρα)
const modalSmall = document.getElementById("modalSmall");
const modalMedium = document.getElementById("modalMedium");
const modalLarge = document.getElementById("modalLarge");

// Buttons (Τα κουμπιά που ανοίγουν τα παράθυρα)
const btnSmall = document.getElementById("btnSmall");
const btnMedium = document.getElementById("btnMedium");
const btnLarge = document.getElementById("btnLarge");

// Close Buttons (Τα "X" για κλείσιμο)
const closeBtns = document.getElementsByClassName("close-btn");

// Όταν πατηθεί το κουμπί Small
btnSmall.onclick = function() {
    modalSmall.style.display = "block";
}

// Όταν πατηθεί το κουμπί Medium
btnMedium.onclick = function() {
    modalMedium.style.display = "block";
}

// Όταν πατηθεί το κουμπί Large
btnLarge.onclick = function() {
    modalLarge.style.display = "block";
}

// --- ΛΕΙΤΟΥΡΓΙΕΣ ΚΛΕΙΣΙΜΑΤΟΣ ---

// 1. Κλείσιμο με το κουμπί "X"
// Επειδή έχουμε πολλά "X", κάνουμε loop για να δουλεύουν όλα
for (let btn of closeBtns) {
    btn.onclick = function() {
        modalSmall.style.display = "none";
        modalMedium.style.display = "none";
        modalLarge.style.display = "none";
    }
}

// 2. Κλείσιμο αν πατήσει ο χρήστης έξω από το κουτί (στο γκρι φόντο)
window.onclick = function(event) {
    if (event.target == modalSmall) {
        modalSmall.style.display = "none";
    }
    if (event.target == modalMedium) {
        modalMedium.style.display = "none";
    }
    if (event.target == modalLarge) {
        modalLarge.style.display = "none";
    }
}