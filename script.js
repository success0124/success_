
// Get saved students from Local Storage
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const totalStudents = document.getElementById("totalStudents");
const emptyMessage = document.getElementById("emptyMessage");

const studentId = document.getElementById("studentId");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const gender = document.getElementById("gender");
const course = document.getElementById("course");

const editIndex = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Save students to Local Storage
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display students
function displayStudents(list = students) {

    studentTable.innerHTML = "";

    totalStudents.textContent = students.length;

    emptyMessage.hidden = list.length !== 0;

    list.forEach((student) => {

        const row = document.createElement("tr");

        // Safely display student information
        [
            student.id,
            student.name,
            student.email,
            student.phone,
            student.gender,
            student.course
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Create action buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}

// Register or update student
studentForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const student = {
        id: studentId.value.trim(),
        name: fullName.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        gender: gender.value,
        course: course.value.trim()
    };

    const editingId = editIndex.value;

    // Check for duplicate student ID
    const duplicate = students.some(s =>
        s.id.toLowerCase() === student.id.toLowerCase() &&
        s.id !== editingId
    );

    if (duplicate) {
        alert("A student with this ID already exists!");
        return;
    }

    if (editingId) {

        // Update existing student
        const index = students.findIndex(
            s => s.id === editingId
        );

        if (index !== -1) {
            students[index] = student;
            alert("Student information updated successfully!");
        }

    } else {

        // Register new student
        students.push(student);
        alert("Student registered successfully!");
    }

    saveStudents();
    resetForm();
    displayStudents();
});

// Edit student
function editStudent(id) {

    const student = students.find(s => s.id === id);

    if (!student) return;

    studentId.value = student.id;
    fullName.value = student.name;
    email.value = student.email;
    phone.value = student.phone;
    gender.value = student.gender;
    course.value = student.course;

    editIndex.value = student.id;

    formTitle.textContent = "Update Student Information";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(
            student => student.id !== id
        );

        saveStudents();
        displayStudents();

        // Cancel edit if the deleted record was being edited
        if (editIndex.value === id) {
            resetForm();
        }

        alert("Student deleted successfully!");
    }
}

// Search students
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>

        student.id.toLowerCase().includes(searchValue) ||
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        student.course.toLowerCase().includes(searchValue)

    );

    displayStudents(filteredStudents);
});

// Reset form
function resetForm() {

    studentForm.reset();

    editIndex.value = "";

    formTitle.textContent = "Register New Student";
    submitBtn.textContent = "Register Student";

    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// Display saved records when page loads
displayStudents();
