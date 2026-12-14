// 10 gemeinfreie amerikanische & deutsche Weihnachtslieder: (a) chords & (b) melody
const SONGS_JSON = {
  jingleBells: {
    title: "Jingle Bells",
    tempo: 132,
    chords: [
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["D3", "F#3", "A3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
    ],
    melody: [
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 2 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 2 },
      { notes: ["E4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["C4"], duration: 3 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 1 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 2 },
      { notes: ["G4"], duration: 2 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 2 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 2 },
      { notes: ["E4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["C4"], duration: 3 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 1 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 1 },
    ],
  },
  stilleNacht: {
    title: "Stille Nacht, heilige Nacht",
    tempo: 76,
    chords: [
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
    ],
    melody: [
      { notes: ["G4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 1.3333 },
      { notes: ["G4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 1.3333 },
      { notes: ["D5"], duration: 2 },
      { notes: ["D5"], duration: 4 },
      { notes: ["B4"], duration: 1.3333 },
      { notes: ["C5"], duration: 2 },
      { notes: ["C5"], duration: 4 },
      { notes: ["G4"], duration: 1.3333 },
      { notes: ["A4"], duration: 2 },
      { notes: ["A4"], duration: 4 },
      { notes: ["C5"], duration: 3 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 1.3333 },
      { notes: ["A4"], duration: 2 },
      { notes: ["A4"], duration: 4 },
      { notes: ["C5"], duration: 3 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 1.3333 },
      { notes: ["D5"], duration: 2 },
      { notes: ["D5"], duration: 4 },
      { notes: ["F5"], duration: 3 },
      { notes: ["D5"], duration: 8 },
      { notes: ["B4"], duration: 4 },
      { notes: ["C5"], duration: 1.3333 },
      { notes: ["E5"], duration: 1.3333 },
      { notes: ["C5"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 1.3333 },
    ],
  },
  oTannenbaum: {
    title: "O Tannenbaum",
    tempo: 100,
    chords: [
      { notes: ["R"], duration: 4 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 4 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 4 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["Bb3", "D4", "F4"], duration: 4 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
    ],
    melody: [
      { notes: ["C4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["A4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["A4"], duration: 3 },
      { notes: ["G4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["Bb4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 2 },
      { notes: ["C4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["A4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["A4"], duration: 3 },
      { notes: ["G4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["Bb4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 2 },
      { notes: ["C5"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["A4"], duration: 4 },
      { notes: ["D5"], duration: 3 },
      { notes: ["C5"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["Bb4"], duration: 2 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["C5"], duration: 3 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["A4"], duration: 2 },
    ],
  },
  weWishYou: {
    title: "We Wish You a Merry Christmas",
    tempo: 136,
    chords: [
      { notes: ["R"], duration: 4 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["A3", "C#4", "E4"], duration: 1.3333 },
      { notes: ["D3", "F#3", "A3"], duration: 1.3333 },
      { notes: ["B3", "D#4", "F#4"], duration: 1.3333 },
      { notes: ["E3", "G3", "B3"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["D3", "F#3", "A3"], duration: 4 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
    ],
    melody: [
      { notes: ["D4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["G4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["F#4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["A4"], duration: 8 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["F#4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["B4"], duration: 4 },
      { notes: ["B4"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 8 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["F#4"], duration: 4 },
      { notes: ["G4"], duration: 2 },
    ],
  },
  alleJahreWieder: {
    title: "Alle Jahre wieder",
    tempo: 96,
    chords: [
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["Bb3", "D4", "F4"], duration: 2 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
    ],
    melody: [
      { notes: ["A4"], duration: 3 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 2 },
      { notes: ["G4"], duration: 2 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 1 },
      { notes: ["A4"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["D5"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["Bb4"], duration: 4 },
      { notes: ["A4"], duration: 2 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["F4"], duration: 1 },
    ],
  },
  deckTheHalls: {
    title: "Deck the Halls",
    tempo: 132,
    chords: [
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
    ],
    melody: [
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["C4"], duration: 4 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 3 },
      { notes: ["D4"], duration: 8 },
      { notes: ["C4"], duration: 4 },
      { notes: ["B3"], duration: 4 },
      { notes: ["C4"], duration: 2 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["C4"], duration: 4 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["D4"], duration: 8 },
      { notes: ["E4"], duration: 3 },
      { notes: ["D4"], duration: 8 },
      { notes: ["C4"], duration: 4 },
      { notes: ["B3"], duration: 4 },
      { notes: ["C4"], duration: 2 },
    ],
  },
  lesAnges: {
    title: "Les Anges dans nos campagnes (Gloria)",
    tempo: 116,
    chords: [
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
      { notes: ["Bb3", "D4", "F4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["F3", "A3", "C4"], duration: 1 },
    ],
    melody: [
      { notes: ["A4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["C5"], duration: 2.6667 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 2 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["A4"], duration: 2.6667 },
      { notes: ["G4"], duration: 8 },
      { notes: ["F4"], duration: 2 },
      { notes: ["C5"], duration: 2 },
      { notes: ["D5"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["Bb4"], duration: 2 },
      { notes: ["C5"], duration: 8 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["A4"], duration: 2 },
      { notes: ["Bb4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["G4"], duration: 2 },
      { notes: ["C4"], duration: 2 },
      { notes: ["F4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["Bb4"], duration: 4 },
      { notes: ["A4"], duration: 2 },
      { notes: ["G4"], duration: 2 },
      { notes: ["F4"], duration: 1 },
    ],
  },

  joyToTheWorld: {
    title: "Joy to the World",
    tempo: 112,
    chords: [
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["G3", "B3", "D4"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
    ],
    melody: [
      { notes: ["C5"], duration: 4 },
      { notes: ["B4"], duration: 6 },
      { notes: ["A4"], duration: 16 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 3 },
      { notes: ["G4"], duration: 8 },
      { notes: ["A4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["B4"], duration: 3 },
      { notes: ["B4"], duration: 8 },
      { notes: ["C5"], duration: 2 },
      { notes: ["R"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["G4"], duration: 6 },
      { notes: ["F4"], duration: 16 },
      { notes: ["E4"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["C5"], duration: 8 },
      { notes: ["B4"], duration: 8 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 8 },
      { notes: ["G4"], duration: 6 },
      { notes: ["F4"], duration: 16 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 8 },
      { notes: ["E4"], duration: 16 },
      { notes: ["F4"], duration: 16 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 16 },
      { notes: ["E4"], duration: 16 },
      { notes: ["D4"], duration: 8 },
      { notes: ["D4"], duration: 8 },
      { notes: ["D4"], duration: 8 },
      { notes: ["D4"], duration: 16 },
      { notes: ["E4"], duration: 16 },
      { notes: ["F4"], duration: 3 },
      { notes: ["E4"], duration: 16 },
      { notes: ["D4"], duration: 16 },
      { notes: ["C4"], duration: 8 },
      { notes: ["C5"], duration: 4 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 6 },
      { notes: ["F4"], duration: 16 },
      { notes: ["E4"], duration: 8 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 2 },
    ],
  },
  leiseRieselt: {
    title: "Leise rieselt der Schnee",
    tempo: 84,
    chords: [
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["Bb3", "D4", "F4"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["F3", "A3", "C4"], duration: 1.3333 },
      { notes: ["G3", "B3", "D4"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
      { notes: ["C3", "E3", "G3"], duration: 1.3333 },
    ],
    melody: [
      { notes: ["A4"], duration: 2 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 1.3333 },
      { notes: ["F4"], duration: 2 },
      { notes: ["D4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 1.3333 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F#4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 1.3333 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["D4"], duration: 3 },
      { notes: ["E4"], duration: 8 },
      { notes: ["D4"], duration: 4 },
      { notes: ["C4"], duration: 1.3333 },
    ],
  },
  oDuFroehliche: {
    title: "O du fröhliche",
    tempo: 96,
    chords: [
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 1 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
      { notes: ["F3", "A3", "C4"], duration: 2 },
      { notes: ["G3", "B3", "D4"], duration: 2 },
      { notes: ["C3", "E3", "G3"], duration: 1 },
    ],
    melody: [
      { notes: ["G4"], duration: 2 },
      { notes: ["A4"], duration: 2 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["G4"], duration: 2 },
      { notes: ["A4"], duration: 2 },
      { notes: ["G4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["G4"], duration: 2 },
      { notes: ["G4"], duration: 2 },
      { notes: ["A4"], duration: 2 },
      { notes: ["B4"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["B4"], duration: 2 },
      { notes: ["A4"], duration: 2 },
      { notes: ["G4"], duration: 1 },
      { notes: ["D4"], duration: 3 },
      { notes: ["E4"], duration: 8 },
      { notes: ["D4"], duration: 4 },
      { notes: ["E4"], duration: 4 },
      { notes: ["F4"], duration: 3 },
      { notes: ["G4"], duration: 8 },
      { notes: ["F4"], duration: 2 },
      { notes: ["E4"], duration: 3 },
      { notes: ["F4"], duration: 8 },
      { notes: ["E4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["G4"], duration: 3 },
      { notes: ["A4"], duration: 8 },
      { notes: ["G4"], duration: 2 },
      { notes: ["C5"], duration: 4 },
      { notes: ["B4"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["C5"], duration: 4 },
      { notes: ["A4"], duration: 4 },
      { notes: ["G4"], duration: 4 },
      { notes: ["F4"], duration: 4 },
      { notes: ["E4"], duration: 2 },
      { notes: ["D4"], duration: 2 },
      { notes: ["C4"], duration: 1 },
    ],
  },
};
const NOTE_OFFSETS = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
  H: 11,
};
const KEYBOARD_MAP = {
  a: "C4",
  w: "C#4",
  s: "D4",
  e: "D#4",
  d: "E4",
  f: "F4",
  t: "F#4",
  g: "G4",
  z: "G#4",
  h: "A4",
  u: "A#4",
  j: "B4",
  k: "C5",
  o: "C#5",
  l: "D5",
  p: "D#5",
  ö: "E5",
};
const PIANO_KEYS = [
  { note: "C3", type: "white" },
  { note: "C#3", type: "black" },
  { note: "D3", type: "white" },
  { note: "D#3", type: "black" },
  { note: "E3", type: "white" },
  { note: "F3", type: "white" },
  { note: "F#3", type: "black" },
  { note: "G3", type: "white" },
  { note: "G#3", type: "black" },
  { note: "A3", type: "white" },
  { note: "A#3", type: "black" },
  { note: "B3", type: "white" },
  { note: "C4", type: "white", kbd: "A" },
  { note: "C#4", type: "black", kbd: "W" },
  { note: "D4", type: "white", kbd: "S" },
  { note: "D#4", type: "black", kbd: "E" },
  { note: "E4", type: "white", kbd: "D" },
  { note: "F4", type: "white", kbd: "F" },
  { note: "F#4", type: "black", kbd: "T" },
  { note: "G4", type: "white", kbd: "G" },
  { note: "G#4", type: "black", kbd: "Z" },
  { note: "A4", type: "white", kbd: "H" },
  { note: "A#4", type: "black", kbd: "U" },
  { note: "B4", type: "white", kbd: "J" },
  { note: "C5", type: "white", kbd: "K" },
  { note: "C#5", type: "black", kbd: "O" },
  { note: "D5", type: "white", kbd: "L" },
  { note: "D#5", type: "black", kbd: "P" },
  { note: "E5", type: "white", kbd: "Ö" },
  { note: "F5", type: "white" },
];
let audioCtx = null;
let isPlaying = false;
let scheduledTimeouts = new Array();
const activeLiveNotes = new Map();
const keyActiveCounts = new Map();
// DOM-Elemente
const notesInput = document.getElementById("notesInput");
const tempoInput = document.getElementById("tempoInput");
const tempoValue = document.getElementById("tempoValue");
const waveSelect = document.getElementById("waveSelect");
const playChordsBtn = document.getElementById("playChordsBtn");
const playMelodyBtn = document.getElementById("playMelodyBtn");
const playBothBtn = document.getElementById("playBothBtn");
const stopBtn = document.getElementById("stopBtn");
const currentNoteDisplay = document.getElementById("currentNoteDisplay");
const pianoContainer = document.getElementById("piano");
const jsonFileInput = document.getElementById("jsonFileInput");
// Initialisierung: Buttons, Start-Lied & Klavier zeichnen
renderSongButtons();
loadSong("jingleBells");
renderPiano();
// --- Event Listeners ---
tempoInput.addEventListener("input", function () {
  tempoValue.textContent = tempoInput.value;
});
playChordsBtn.addEventListener("click", function () {
  playTracks(["chords"]);
});
playMelodyBtn.addEventListener("click", function () {
  playTracks(["melody"]);
});
playBothBtn.addEventListener("click", function () {
  playTracks(["chords", "melody"]);
});
stopBtn.addEventListener("click", stopPlayback);
// JSON Import (Einzelnes Lied ODER Gesamtdatei mit allen Liedern)
document.getElementById("importJsonBtn").addEventListener("click", function () {
  jsonFileInput.click();
});
jsonFileInput.addEventListener("change", function (e) {
  const file = e.target.files.item(0);
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (event) {
    try {
      const imported = JSON.parse(event.target.result);
      stopPlayback();
      if (imported.chords || imported.melody) {
        const customKey = "imported_" + Date.now();
        SONGS_JSON[customKey] = imported;
        renderSongButtons();
        const allBtns = document.querySelectorAll(".song-btn");
        allBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        const lastBtn = allBtns.item(allBtns.length - 1);
        if (lastBtn) lastBtn.classList.add("active");
        loadSong(customKey);
      } else {
        const keys = Object.keys(imported);
        if (keys.length === 0) {
          alert("Die JSON-Datei enthält keine Lieder.");
          return;
        }
        keys.forEach(function (k) {
          SONGS_JSON[k] = imported[k];
        });
        renderSongButtons();
        loadSong(keys.at(0));
      }
    } catch (err) {
      alert("Fehler beim Lesen der JSON-Datei: " + err.message);
    }
    jsonFileInput.value = "";
  };
  reader.readAsText(file);
});
// PC-Tastatur Live-Spielen
window.addEventListener("keydown", function (e) {
  if (document.activeElement === notesInput || e.repeat) return;
  const note = KEYBOARD_MAP[e.key.toLowerCase()];
  if (note) {
    startLiveNote(note);
  }
});
window.addEventListener("keyup", function (e) {
  const note = KEYBOARD_MAP[e.key.toLowerCase()];
  if (note) {
    stopLiveNote(note);
  }
});
// --- Lied-Buttons & Laden ---
function renderSongButtons() {
  const grid = document.querySelector(".presets-grid");
  if (!grid) return;
  grid.innerHTML = "";
  const keys = Object.keys(SONGS_JSON);
  keys.forEach(function (key, index) {
    const song = SONGS_JSON[key];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className =
      index === 0 ? "btn-small song-btn active" : "btn-small song-btn";
    btn.dataset.song = key;
    btn.textContent = index + 1 + ". " + (song.title || key);
    btn.addEventListener("click", function () {
      document.querySelectorAll(".song-btn").forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      stopPlayback();
      loadSong(key);
    });
    grid.appendChild(btn);
  });
}
function loadSong(songKey) {
  const song = SONGS_JSON[songKey];
  if (!song) return;
  tempoInput.value = song.tempo;
  tempoValue.textContent = song.tempo;
  notesInput.value = JSON.stringify(song, null, 2);
}
// --- Virtuelles Klavier ---
function renderPiano() {
  pianoContainer.innerHTML = "";
  PIANO_KEYS.forEach(function (item) {
    const keyEl = document.createElement("div");
    keyEl.className = "key " + item.type;
    keyEl.dataset.note = item.note;

    const kbdHtml = item.kbd
      ? '<span class="kbd-hint">' + item.kbd + "</span>"
      : "";

    let noteHtml = "";
    if (item.type === "black") {
      const pitch = item.note.slice(0, -1);
      const octave = item.note.slice(-1);
      noteHtml =
        '<span class="note-name">' +
        pitch +
        "<br><small>" +
        octave +
        "</small></span>";
    } else {
      noteHtml = '<span class="note-name">' + item.note + "</span>";
    }

    keyEl.innerHTML = noteHtml + kbdHtml;

    keyEl.addEventListener("mousedown", function () {
      startLiveNote(item.note);
    });
    keyEl.addEventListener("mouseup", function () {
      stopLiveNote(item.note);
    });
    keyEl.addEventListener("mouseleave", function () {
      stopLiveNote(item.note);
    });

    pianoContainer.appendChild(keyEl);
  });
}
function setKeyLit(noteName, isLit) {
  const normalized = normalizeNoteForPiano(noteName);
  const keyEl = pianoContainer.querySelector(
    '.key[data-note="' + normalized + '"]',
  );
  if (!keyEl) return;
  const currentCount = keyActiveCounts.get(normalized) || 0;
  const nextCount = isLit ? currentCount + 1 : Math.max(0, currentCount - 1);
  keyActiveCounts.set(normalized, nextCount);
  if (nextCount > 0) {
    keyEl.classList.add("active");
  } else {
    keyEl.classList.remove("active");
  }
  updateDisplayFromActiveKeys();
}
function updateDisplayFromActiveKeys() {
  const activeNotes = new Array();
  keyActiveCounts.forEach(function (count, note) {
    if (count > 0) {
      activeNotes.push(note);
    }
  });
  currentNoteDisplay.textContent =
    activeNotes.length > 0 ? activeNotes.join(" + ") : "-";
}
function normalizeNoteForPiano(noteStr) {
  const flatToSharp = {
    Db: "C#",
    Eb: "D#",
    Gb: "F#",
    Ab: "G#",
    Bb: "A#",
    H: "B",
  };
  const match = noteStr.match(/^([A-Ga-g][#b]?)(-?\d+)$/);
  if (!match) return noteStr;
  const rawNote = match.at(1);
  const octaveStr = match.at(2);
  let name = rawNote.charAt(0).toUpperCase() + rawNote.slice(1);
  if (flatToSharp[name]) {
    name = flatToSharp[name];
  }
  return name + octaveStr;
}
// --- Audio-Engine ---
function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}
function noteToFrequency(noteStr) {
  if (
    !noteStr ||
    noteStr.toUpperCase() === "R" ||
    noteStr.toUpperCase() === "P"
  ) {
    return 0;
  }
  const match = noteStr.trim().match(/^([A-Ga-g][#b]?)(-?\d+)$/);
  if (!match) return null;
  const rawNote = match.at(1);
  const octaveStr = match.at(2);
  const noteName = rawNote.charAt(0).toUpperCase() + rawNote.slice(1);
  const octave = parseInt(octaveStr, 10);
  const semitoneOffset = NOTE_OFFSETS[noteName];
  if (semitoneOffset === undefined) return null;
  const midiNote = (octave + 1) * 12 + semitoneOffset;
  return 440 * Math.pow(2, (midiNote - 69) / 12);
}
function startLiveNote(noteStr) {
  if (activeLiveNotes.has(noteStr)) return;
  const freq = noteToFrequency(noteStr);
  if (!freq) return;
  ensureAudioContext();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  osc.type = waveSelect.value;
  osc.frequency.setValueAtTime(freq, now);
  gainNode.gain.setValueAtTime(0.001, now);
  gainNode.gain.exponentialRampToValueAtTime(0.22, now + 0.02);
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  osc.start(now);
  activeLiveNotes.set(noteStr, { osc: osc, gainNode: gainNode });
  setKeyLit(noteStr, true);
}
function stopLiveNote(noteStr) {
  const active = activeLiveNotes.get(noteStr);
  if (!active) return;
  const now = audioCtx.currentTime;
  active.gainNode.gain.setValueAtTime(active.gainNode.gain.value, now);
  active.gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
  active.osc.stop(now + 0.09);
  activeLiveNotes.delete(noteStr);
  setKeyLit(noteStr, false);
}
// --- JSON-Spuren parsen und abspielen ---
function parseTrackSteps(rawList) {
  if (!Array.isArray(rawList)) return new Array();
  return rawList
    .map(function (item) {
      const noteArray = Array.isArray(item.notes)
        ? item.notes
        : [item.note || "R"];
      const durationDivider = parseFloat(item.duration) || 4;
      return {
        notes: noteArray
          .map(function (n) {
            return { label: n, freq: noteToFrequency(n) };
          })
          .filter(function (n) {
            return n.freq !== null;
          }),
        beats: 4 / durationDivider,
      };
    })
    .filter(function (step) {
      return step.notes.length > 0;
    });
}
function playTracks(trackNames) {
  if (isPlaying) {
    stopPlayback();
  }
  let songData;
  try {
    songData = JSON.parse(notesInput.value);
  } catch (err) {
    alert("Fehler im JSON-Code: " + err.message);
    return;
  }
  const tracksToPlay = new Array();
  for (let i = 0; i < trackNames.length; i++) {
    const name = trackNames.at(i);
    if (songData[name]) {
      tracksToPlay.push({
        name: name,
        steps: parseTrackSteps(songData[name]),
        gainFactor: name === "chords" ? 0.55 : 1.0,
      });
    }
  }
  if (
    tracksToPlay.length === 0 ||
    tracksToPlay.every(function (t) {
      return t.steps.length === 0;
    })
  ) {
    alert("Keine gültigen Noten für die gewählte Spur im JSON gefunden.");
    return;
  }
  ensureAudioContext();
  isPlaying = true;
  setPlayButtonsDisabled(true);
  const bpm = parseInt(tempoInput.value, 10);
  const secondsPerBeat = 60 / bpm;
  const waveType = waveSelect.value;
  const startTimeBase = audioCtx.currentTime + 0.05;
  let maxEndTime = startTimeBase;
  tracksToPlay.forEach(function (track) {
    let currentTime = startTimeBase;
    track.steps.forEach(function (step) {
      const stepDuration = step.beats * secondsPerBeat;
      const playDuration = stepDuration * 0.9;
      const startDelayMs = Math.max(
        0,
        (currentTime - audioCtx.currentTime) * 1000,
      );
      const endDelayMs = Math.max(
        0,
        (currentTime + playDuration - audioCtx.currentTime) * 1000,
      );
      const startId = setTimeout(function () {
        if (!isPlaying) return;
        step.notes.forEach(function (n) {
          if (n.freq > 0) {
            setKeyLit(n.label, true);
          }
        });
      }, startDelayMs);
      const endId = setTimeout(function () {
        step.notes.forEach(function (n) {
          if (n.freq > 0) {
            setKeyLit(n.label, false);
          }
        });
      }, endDelayMs);
      scheduledTimeouts.push(startId, endId);
      const activeNotesCount = step.notes.filter(function (n) {
        return n.freq > 0;
      }).length;
      step.notes.forEach(function (n) {
        if (n.freq > 0) {
          scheduleTone(
            n.freq,
            currentTime,
            playDuration,
            waveType,
            activeNotesCount,
            track.gainFactor,
          );
        }
      });
      currentTime += stepDuration;
    });
    if (currentTime > maxEndTime) {
      maxEndTime = currentTime;
    }
  });
  const totalDurationMs = (maxEndTime - audioCtx.currentTime) * 1000;
  const finishId = setTimeout(function () {
    stopPlayback();
  }, totalDurationMs);
  scheduledTimeouts.push(finishId);
}
function scheduleTone(
  freq,
  startTime,
  duration,
  waveType,
  polyphonyCount,
  gainFactor,
) {
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  osc.type = waveType;
  osc.frequency.setValueAtTime(freq, startTime);
  const count = polyphonyCount || 1;
  const factor = gainFactor || 1.0;
  const maxGain = (0.22 / Math.sqrt(count)) * factor;
  gainNode.gain.setValueAtTime(0.001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(maxGain, startTime + 0.02);
  gainNode.gain.setValueAtTime(
    maxGain,
    Math.max(startTime + 0.02, startTime + duration - 0.03),
  );
  gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration);
}
function setPlayButtonsDisabled(disabled) {
  playChordsBtn.disabled = disabled;
  playMelodyBtn.disabled = disabled;
  playBothBtn.disabled = disabled;
  stopBtn.disabled = !disabled;
}
function stopPlayback() {
  isPlaying = false;
  scheduledTimeouts.forEach(function (id) {
    clearTimeout(id);
  });
  scheduledTimeouts = new Array();
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
  keyActiveCounts.clear();
  document.querySelectorAll(".key.active").forEach(function (el) {
    el.classList.remove("active");
  });
  setPlayButtonsDisabled(false);
  currentNoteDisplay.textContent = "-";
}
