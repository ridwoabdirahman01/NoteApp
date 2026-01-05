 const noteInput = document.getElementById("note-input");
const contentInput = document.getElementById("note-content");
const createBtn = document.querySelector(".btn_add");
const meetingSection = document.querySelector(".meeting");
const template = document.querySelector(".meetingNote.template");
const searchInput = document.getElementById("search-input");
const plusBtn = document.querySelector(".createNote");
const topSection = document.querySelector(".top");

let notes = [];

/* LOCAL STORAGE */
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  const saved = localStorage.getItem("notes");
  if (saved) {
    notes = JSON.parse(saved);
    renderNotes();
  }
}

loadNotes();

/*  SHOW / HIDE INPUTS*/
plusBtn.addEventListener("click", () => {
  topSection.style.display = "grid";
  noteInput.focus();
});

/*  ADD NOTE  */
createBtn.addEventListener("click", () => {
  const title = noteInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert("Fadlan buuxi title & content");
    return;
  }

  const note = {
    id: Date.now(),
    title,
    content,
    time: new Date().toLocaleString()
  };

  notes.push(note);
  saveNotes();
  renderNotes();

  noteInput.value = "";
  contentInput.value = "";
  topSection.style.display = "none";
});

/* SEARCH */
searchInput.addEventListener("input", () => {
  renderNotes(searchInput.value.toLowerCase());
});

/*   RENDER NOTES */
function renderNotes(searchText = "") {
  document
    .querySelectorAll(".meetingNote:not(.template)")
    .forEach(n => n.remove());

  notes
    .filter(note =>
      note.title.toLowerCase().includes(searchText) ||
      note.content.toLowerCase().includes(searchText)
    )
    .forEach(note => {
      const el = template.cloneNode(true);
      el.classList.remove("template");
      el.style.display = "flex";

      el.querySelector(".note-title").textContent = note.title;
      el.querySelector(".note-content").textContent = note.content;
      el.querySelector(".time").textContent = note.time;

      el.querySelector(".btn_del").onclick = () => deleteNote(note.id);
      el.querySelector(".btn_Edit").onclick = () => editNote(note.id);

      meetingSection.appendChild(el);
    });
}

/*  DELETE */
function deleteNote(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  renderNotes(searchInput.value.toLowerCase());
}

/*  EDIT */
function editNote(id) {
  const note = notes.find(n => n.id === id);
  noteInput.value = note.title;
  contentInput.value = note.content;
  topSection.style.display = "grid";

  deleteNote(id);
}
 