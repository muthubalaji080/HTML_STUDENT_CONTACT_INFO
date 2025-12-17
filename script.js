// Constants for table column indices
const COLUMNS = {
    INDEX: 0,
    NAME: 1,
    EMAIL: 2
};

// Extract form data from input fields
function getFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim()
    };
}

// Validate form inputs
function validateFormData(name, email) {
    if (!name || !email) {
        return { valid: false, error: "Please fill in all fields!" };
    }
    return { valid: true };
}

// Check if email already exists in the table
function isEmailExists(table, email) {
    const rows = table.rows;
    for (let i = 0; i < rows.length; i++) {
        const rowEmail = rows[i].cells[COLUMNS.EMAIL].innerText;
        if (rowEmail === email) {
            return true;
        }
    }
    return false;
}

// Create and insert a new contact row in the table
function addContactToTable(table, name, email) {
    const index = table.rows.length + 1;
    const row = table.insertRow();

    const cellIndex = row.insertCell(COLUMNS.INDEX);
    const cellName = row.insertCell(COLUMNS.NAME);
    const cellEmail = row.insertCell(COLUMNS.EMAIL);

    cellIndex.innerText = index;
    cellIndex.classList.add("index-column");
    cellName.innerText = name;
    cellEmail.innerText = email;
}

// Clear form input fields
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

// Handle form submission
document.getElementById("contact-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const { name, email } = getFormData();

    // Validate inputs
    const validation = validateFormData(name, email);
    if (!validation.valid) {
        alert(validation.error);
        return;
    }

    const table = document.getElementById("submitted-info").getElementsByTagName("tbody")[0];

    // Check for duplicate email
    if (isEmailExists(table, email)) {
        alert("Email already exists!");
        return;
    }

    // Add contact to table and clear form
    addContactToTable(table, name, email);
    clearForm();
});
