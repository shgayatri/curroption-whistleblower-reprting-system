// Show different sections
function showSection(id) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// Convert uploaded file to Base64
function toBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// Handle report submission
document.getElementById("reportForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const title = document.getElementById("title").value;
    const details = document.getElementById("details").value;
    const location = document.getElementById("location").value;
    const date = document.getElementById("date").value;
    const fileInput = document.getElementById("proof").files[0];

    let proofBase64 = "";
    if (fileInput) {
        proofBase64 = await toBase64(fileInput);
    }

    const report = {
        id: Date.now(),
        name: name || "Anonymous",
        email: email || "Not Provided",
        title,
        details,
        location,
        date,
        proof: proofBase64 ? "Attached" : "No proof",
        status: "New"
    };

    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    reports.push(report);
    localStorage.setItem("reports", JSON.stringify(reports));

    document.getElementById("msg").textContent = "✅ Report submitted successfully!";
    document.getElementById("reportForm").reset();
});

// Admin login
function loginAdmin() {
    const pass = document.getElementById("adminPass").value;
    if (pass === "admin123") {
        document.getElementById("adminContent").style.display = "block";
        loadReports();
    } else {
        alert("Incorrect password!");
    }
}

// Load all reports
function loadReports() {
    const list = document.getElementById("reportList");
    list.innerHTML = "";
    const reports = JSON.parse(localStorage.getItem("reports")) || [];

    if (reports.length === 0) {
        list.innerHTML = "<p>No reports found.</p>";
        return;
    }

    reports.forEach(r => {
        const div = document.createElement("div");
        div.classList.add("report-card");
        div.innerHTML = `
            <h4>${r.title}</h4>
            <p><strong>Details:</strong> ${r.details}</p>
            <p><strong>Location:</strong> ${r.location}</p>
            <p><strong>Date:</strong> ${r.date}</p>
            <p><strong>Proof:</strong> ${r.proof}</p>
            <p class="status">Status: ${r.status}</p>
            <button onclick="deleteReport(${r.id})">Delete</button>
        `;
        list.appendChild(div);
    });
}

// Delete report
function deleteReport(id) {
    const reports = JSON.parse(localStorage.getItem("reports")) || [];
    const filtered = reports.filter(r => r.id !== id);
    localStorage.setItem("reports", JSON.stringify(filtered));
    loadReports();
}
