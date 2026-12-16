/* =========================
   LABCARE FRONTEND
   ========================= */

let selectedLab = "";
let selectedTest = "";
let selectedPrice = 0;
let selectedPayment = "";


/* =========================
   PAGE NAVIGATION
   ========================= */

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================
   SELECT LAB
   ========================= */

function selectLab(labName) {

    selectedLab = labName;

    localStorage.setItem(
        "selectedLab",
        selectedLab
    );

    updateBooking();

    showPage("tests");
}


/* =========================
   SELECT TEST
   ========================= */

function selectTest(testName, price) {

    selectedTest = testName;

    selectedPrice = price;

    localStorage.setItem(
        "selectedTest",
        selectedTest
    );

    localStorage.setItem(
        "selectedPrice",
        selectedPrice
    );

    updateBooking();

    showPage("booking");
}


/* =========================
   UPDATE BOOKING
   ========================= */

function updateBooking() {

    const lab = document.getElementById("selectedLab");
    const test = document.getElementById("selectedTest");
    const price = document.getElementById("selectedPrice");

    if (lab) {
        lab.textContent =
            selectedLab || "Not selected";
    }

    if (test) {
        test.textContent =
            selectedTest || "Not selected";
    }

    if (price) {
        price.textContent =
            selectedPrice + " EGP";
    }
}


/* =========================
   BOOKING
   ========================= */

function goToPayment(event) {

    event.preventDefault();

    if (!selectedLab) {

        alert(
            "Please choose a laboratory first."
        );

        showPage("labs");

        return;
    }

    if (!selectedTest) {

        alert(
            "Please choose a test first."
        );

        showPage("tests");

        return;
    }

    const date =
        document.getElementById(
            "appointmentDate"
        ).value;

    const time =
        document.getElementById(
            "appointmentTime"
        ).value;

    const patientName =
        document.getElementById(
            "patientName"
        ).value;

    const patientPhone =
        document.getElementById(
            "patientPhone"
        ).value;


    localStorage.setItem(
        "appointmentDate",
        date
    );

    localStorage.setItem(
        "appointmentTime",
        time
    );

    localStorage.setItem(
        "patientName",
        patientName
    );

    localStorage.setItem(
        "patientPhone",
        patientPhone
    );


    const amount =
        document.getElementById(
            "paymentAmount"
        );

    if (amount) {
        amount.textContent =
            selectedPrice + " EGP";
    }

    showPage("payment");
}


/* =========================
   PAYMENT
   ========================= */

function selectPayment(button, method) {

    const buttons =
        document.querySelectorAll(
            ".payment-method"
        );

    buttons.forEach(btn => {
        btn.classList.remove("selected");
    });

    button.classList.add("selected");

    selectedPayment = method;

    localStorage.setItem(
        "paymentMethod",
        selectedPayment
    );
}


function completePayment() {

    if (!selectedPayment) {

        alert(
            "Please select a payment method."
        );

        return;
    }

    const bookingId =
        "LAB-" +
        Math.floor(
            100000 + Math.random() * 900000
        );

    localStorage.setItem(
        "bookingId",
        bookingId
    );


    document.getElementById(
        "bookingId"
    ).textContent = bookingId;
    document.getElementById(
        "confirmLab"
    ).textContent = selectedLab;


    document.getElementById(
        "confirmTest"
    ).textContent = selectedTest;


    document.getElementById(
        "confirmDate"
    ).textContent =
        localStorage.getItem(
            "appointmentDate"
        );


    document.getElementById(
        "confirmTime"
    ).textContent =
        localStorage.getItem(
            "appointmentTime"
        );


    saveBooking();

    showPage("confirmation");
}


/* =========================
   SAVE BOOKING
   ========================= */

function saveBooking() {

    const booking = {

        id: localStorage.getItem(
            "bookingId"
        ),

        patient:
            localStorage.getItem(
                "patientName"
            ),

        phone:
            localStorage.getItem(
                "patientPhone"
            ),

        lab: selectedLab,

        test: selectedTest,

        price: selectedPrice,

        date:
            localStorage.getItem(
                "appointmentDate"
            ),

        time:
            localStorage.getItem(
                "appointmentTime"
            ),

        payment:
            selectedPayment,

        status: "Confirmed"

    };


    localStorage.setItem(
        "booking",
        JSON.stringify(booking)
    );
}


/* =========================
   LAB SEARCH
   ========================= */

function searchLabs() {

    const input =
        document.getElementById(
            "labSearch"
        );

    const search =
        input.value.toLowerCase();


    const labs =
        document.querySelectorAll(
            ".lab-card"
        );


    labs.forEach(lab => {

        const name =
            lab.dataset.name.toLowerCase();

        if (name.includes(search)) {

            lab.style.display = "block";

        } else {

            lab.style.display = "none";

        }

    });
}


/* =========================
   REGISTER
   ========================= */

function registerUser(event) {

    event.preventDefault();

    const name =
        document.getElementById(
            "registerName"
        ).value;


    localStorage.setItem(
        "userName",
        name
    );


    alert(
        "Account created successfully! 💜"
    );

    showPage("login");
}


/* =========================
   LOGIN
   ========================= */

function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById(
            "loginEmail"
        ).value;


    localStorage.setItem(
        "userEmail",
        email
    );


    alert(
        "Welcome back! 💜"
    );

    showPage("home");
}


/* =========================
   VIEW RESULT
   ========================= */

function viewResult(testName) {

    alert(
        "Result for " +
        testName +
        "\n\n" +
        "Hemoglobin: 13.5 g/dL\n" +
        "WBC: 7.2 ×10³/µL\n" +
        "Platelets: 250 ×10³/µL\n\n" +
        "This is a demo result."
    );
}


/* =========================
   LOAD SAVED DATA
   ========================= */

window.addEventListener(
    "DOMContentLoaded",
    function () {

        selectedLab =
            localStorage.getItem(
                "selectedLab"
            ) || "";

        selectedTest =
            localStorage.getItem(
                "selectedTest"
            ) || "";

        selectedPrice =
            Number(
                localStorage.getItem(
                    "selectedPrice"
                )
            ) || 0;


        updateBooking();

    }
);