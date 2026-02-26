const roleScreen = document.getElementById("roleScreen");
const patientScreen = document.getElementById("patientScreen");
const doctorScreen = document.getElementById("doctorScreen");

const doctorSelect = document.getElementById("doctorSelect");
const doctorLoginSelect = document.getElementById("doctorLoginSelect");
const dateInput = document.getElementById("appointmentDate");
const timeSlotSelect = document.getElementById("timeSlot");
const form = document.getElementById("appointmentForm");
const result = document.getElementById("result");
const appointmentList = document.getElementById("appointmentList");

/* Doctors with expertise */
const doctors = [
    { name: "Dr. Pawan Tyagi", expertise: "Orthopedics" },
    { name: "Dr. Anshu Kumar", expertise: "Cardiology" },
    { name: "Dr. RS Mehta", expertise: "Dermatology" },
    { name: "Dr. Pravesh Yadav", expertise: "Neurology" },
    { name: "Dr. Priyanka Sharma", expertise: "Dentist" }
];

/*
 bookings structure:
 bookings[doctorName][date] = [timeSlots]
*/
let bookings = {};

function selectRole(role) {
    roleScreen.classList.add("hidden");

    if (role === "patient") {
        patientScreen.classList.remove("hidden");
        loadDoctorsForPatient();
    } else {
        doctorScreen.classList.remove("hidden");
        loadDoctorsForDoctor();
    }
}

/* Load doctors for PATIENT (with expertise) */
function loadDoctorsForPatient() {
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';

    doctors.forEach(d => {
        const option = document.createElement("option");
        option.value = d.name;
        option.textContent = `${d.name} (${d.expertise})`;
        doctorSelect.appendChild(option);
    });
}

/* Load doctors for DOCTOR login */
function loadDoctorsForDoctor() {
    doctorLoginSelect.innerHTML = '<option value="">Select Your Name</option>';

    doctors.forEach(d => {
        const option = document.createElement("option");
        option.value = d.name;
        option.textContent = `${d.name} (${d.expertise})`;
        doctorLoginSelect.appendChild(option);
    });
}

/* Update available slots */
function updateSlots() {
    const doctor = doctorSelect.value;
    const date = dateInput.value;

    [...timeSlotSelect.options].forEach(o => o.disabled = false);

    if (bookings[doctor] && bookings[doctor][date]) {
        bookings[doctor][date].forEach(time => {
            [...timeSlotSelect.options].forEach(o => {
                if (o.value === time) o.disabled = true;
            });
        });
    }
}

doctorSelect.addEventListener("change", updateSlots);
dateInput.addEventListener("change", updateSlots);

/* Book appointment */
form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("patientName").value;
    const doctor = doctorSelect.value;
    const date = dateInput.value;
    const time = timeSlotSelect.value;

    if (!bookings[doctor]) bookings[doctor] = {};
    if (!bookings[doctor][date]) bookings[doctor][date] = [];

    if (bookings[doctor][date].includes(time)) {
        result.textContent = "❌ Slot already booked.";
        result.style.color = "red";
        return;
    }

    bookings[doctor][date].push(time);

    result.textContent =
        `✅ Appointment booked with ${doctor} on ${date} at ${time}`;
    result.style.color = "green";

    form.reset();
});

/* Doctor dashboard – show only own appointments */
doctorLoginSelect.addEventListener("change", () => {
    appointmentList.innerHTML = "";
    const doctor = doctorLoginSelect.value;

    if (!bookings[doctor]) return;

    for (let date in bookings[doctor]) {
        bookings[doctor][date].forEach(time => {
            const li = document.createElement("li");
            li.textContent = `📅 ${date} | ⏰ ${time}`;
            appointmentList.appendChild(li);
        });
    }
});
function emergencyConsult() {
    alert("🚨 Emergency request sent!\nA doctor will contact you immediately.");
}

function sendHelp() {
    const msg = document.getElementById("helpMessage").value;

    if (msg.trim() === "") {
        alert("Please describe your issue.");
        return;
    }

    alert("🆘 Help request submitted successfully!");
    document.getElementById("helpMessage").value = "";
}