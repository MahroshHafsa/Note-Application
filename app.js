const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

displayNotes();

saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) return;

    if (editIndex === null) {
        notes.push({ title, content });
    } else {
        notes[editIndex] = { title, content };
        editIndex = null;
        saveBtn.textContent = "Add Note";
    }

    localStorage.setItem("notes", JSON.stringify(notes));

    titleInput.value = "";
    contentInput.value = "";

    displayNotes();
});

function displayNotes() {
    notesContainer.innerHTML = "";

    notes.forEach((note, index) => {
        const noteCard = document.createElement("div");
        noteCard.classList.add("note");

        noteCard.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <div class="actions">
                <button class="edit-btn" onclick="editNote(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
            </div>
        `;

        notesContainer.appendChild(noteCard);
    });
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

function editNote(index) {
    titleInput.value = notes[index].title;
    contentInput.value = notes[index].content;

    editIndex = index;
    saveBtn.textContent = "Update Note";
}