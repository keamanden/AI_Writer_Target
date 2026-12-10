"use strict";

var STORAGE_KEY = "kanban.notes";
var COLORS = ["#ffd480", "#a7d08c", "#9dc3e6", "#f4b6c3", "#d9b3e6"];
var board = document.getElementById("board");
var addNoteButton = document.getElementById("add-note");
var nextId = 1;

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

var notes = loadNotes();
notes.forEach(function (note) {
  var id = Number(note.id);
  if (id >= nextId) {
    nextId = id + 1;
  }
});

function renderNote(note) {
  var element = document.createElement("div");
  element.className = "note";
  element.dataset.id = note.id;
  element.style.left = note.x + "px";
  element.style.top = note.y + "px";
  element.style.backgroundColor = note.color;

  var handle = document.createElement("div");
  handle.className = "handle";
  handle.title = "Drag to move";

  var text = document.createElement("textarea");
  text.value = note.text;
  text.addEventListener("input", function () {
    note.text = text.value;
    saveNotes();
  });

  var del = document.createElement("button");
  del.className = "delete";
  del.textContent = "x";
  del.title = "Delete note";
  del.addEventListener("click", function () {
    notes = notes.filter(function (n) { return n.id !== note.id; });
    saveNotes();
    element.remove();
  });

  element.appendChild(handle);
  element.appendChild(text);
  element.appendChild(del);
  board.appendChild(element);
  makeDraggable(handle, element, note);
}

function createNote(x, y) {
  var note = {
    id: nextId++,
    x: Math.max(0, x - 90),
    y: Math.max(0, y - 20),
    text: "",
    color: COLORS[(nextId - 2) % COLORS.length],
  };
  notes.push(note);
  saveNotes();
  renderNote(note);
  var text = board.querySelector('[data-id="' + note.id + '"] textarea');
  if (text) {
    text.focus();
  }
}

function makeDraggable(handle, element, note) {
  var startX = 0;
  var startY = 0;
  var startLeft = 0;
  var startTop = 0;

  handle.addEventListener("pointerdown", function (event) {
    event.preventDefault();
    startX = event.clientX;
    startY = event.clientY;
    startLeft = note.x;
    startTop = note.y;
    element.classList.add("dragging");
    handle.setPointerCapture(event.pointerId);

    function onMove(moveEvent) {
      note.x = startLeft + (moveEvent.clientX - startX);
      note.y = startTop + (moveEvent.clientY - startY);
      element.style.left = note.x + "px";
      element.style.top = note.y + "px";
    }

    function onUp(upEvent) {
      element.classList.remove("dragging");
      saveNotes();
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerup", onUp);
    }

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerup", onUp);
  });
}

board.addEventListener("dblclick", function (event) {
  if (event.target.closest(".note")) {
    return;
  }
  var rect = board.getBoundingClientRect();
  createNote(event.clientX - rect.left, event.clientY - rect.top);
});

addNoteButton.addEventListener("click", function () {
  createNote(40, 40);
});

notes.forEach(renderNote);
