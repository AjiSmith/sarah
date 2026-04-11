const noteTitle = document.getElementById('noteTitle');
const noteDate = document.getElementById('noteDate');
const noteText = document.getElementById('noteText');
const notesContainer = document.getElementById('notesContainer');

document.addEventListener('DOMContentLoaded', renderNotes);

function addNote() {
  if (noteTitle.value === '' || noteText.value === '') {
    alert("Title and Note cannot be empty.");
    return;
  }

  const notes = JSON.parse(localStorage.getItem('archivedNotes') || '[]');
  const newNote = {
    id: Date.now(),
    title: noteTitle.value,
    date: noteDate.value || "No Date", // Jika kosong, set default
    text: noteText.value
  };

  notes.push(newNote);
  localStorage.setItem('archivedNotes', JSON.stringify(notes));

  // Clear inputs
  noteTitle.value = '';
  noteDate.value = '';
  noteText.value = '';

  renderNotes();
}

function renderNotes() {
  const notes = JSON.parse(localStorage.getItem('archivedNotes') || '[]');
  notesContainer.innerHTML = notes.map(note => `
        <div class="note-widget animate-fade-in relative group">
            <div class="flex justify-between items-start mb-2 border-b border-white/5 pb-2">
                <h3 class="text-sm font-semibold tracking-tight uppercase truncate max-w-[150px]">${note.title}</h3>
                <span class="manual-date leading-none">${note.date}</span>
            </div>
            <p class="text-xs leading-relaxed opacity-70 mb-4 whitespace-pre-wrap">${note.text}</p>
            
            <div class="flex justify-end space-x-3 opacity-30 group-hover:opacity-100 transition-opacity">
                <button onclick="editNote(${note.id})" class="text-[9px] uppercase tracking-tighter text-blue-400">Modify</button>
                <button onclick="deleteNote(${note.id})" class="text-[9px] uppercase tracking-tighter text-red-400">Erase</button>
            </div>
        </div>
    `).reverse().join('');
}

function deleteNote(id) {
  if (confirm("Erase this memory forever?")) {
    let notes = JSON.parse(localStorage.getItem('archivedNotes'));
    notes = notes.filter(n => n.id !== id);
    localStorage.setItem('archivedNotes', JSON.stringify(notes));
    renderNotes();
  }
}

function editNote(id) {
  const notes = JSON.parse(localStorage.getItem('archivedNotes'));
  const note = notes.find(n => n.id === id);

  const newTitle = prompt("Modify Title:", note.title);
  const newDate = prompt("Modify Date:", note.date);
  const newText = prompt("Modify Note:", note.text);

  if (newTitle !== null && newText !== null) {
    note.title = newTitle;
    note.date = newDate;
    note.text = newText;
    localStorage.setItem('archivedNotes', JSON.stringify(notes));
    renderNotes();
  }
}

var swiper = new Swiper(".mySwiper", {
  effect: "cards",
  grabCursor: true,
  loop: true,
  cardsEffect: {
    slideShadows: false,
    rotate: true, // Memberikan sedikit rotasi agar terlihat seperti tumpukan foto fisik
    perSlideOffset: 8, // Jarak antar tumpukan kartu
    perSlideRotate: 2, // Rotasi antar tumpukan kartu
  },
});