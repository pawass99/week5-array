// Array data tailored to Muhammad Fawaz Hadimatulloh's circle and interests
const fawazNetwork = [
  "Fawaz",
  "Hadimatulloh",
  "Ardi",
  "Saufan",
  "Raja",
  "Jariz",
  "Aqsha",
  "Aan",
  "PianoLover",
  "DrakorSeeker",
  "FilmExplorer",
  "NewExperienceHunters",
  "ConspiracyListener"
];

// map(): ubah semua nama menjadi huruf besar
const uppercasedNames = fawazNetwork.map((name) => name.toUpperCase());
console.log("map() → Semua nama menjadi huruf besar:", uppercasedNames);

// filter(): ambil nama yang panjangnya lebih dari 5 huruf
const longNames = fawazNetwork.filter((name) => name.length > 5);
console.log("filter() → Nama dengan panjang > 5 huruf:", longNames);

// reduce(): hitung total panjang semua nama
const totalCharacters = fawazNetwork.reduce(
  (total, name) => total + name.length,
  0
);
console.log("reduce() → Total jumlah huruf semua nama:", totalCharacters);

// find(): cari nama pertama yang huruf depannya sama dengan huruf depan nama Fawaz
const nameWithF = fawazNetwork.find((name) => name.startsWith("F"));
console.log("find() → Nama pertama yang diawali huruf 'F':", nameWithF);

// some(): cek apakah ada nama dengan panjang lebih dari 10 huruf
const hasVeryLongName = fawazNetwork.some((name) => name.length > 10);
console.log("some() → Ada nama dengan panjang > 10 huruf?:", hasVeryLongName);

// every(): cek apakah semua nama memiliki panjang lebih dari 3 huruf
const allNamesLongerThanThree = fawazNetwork.every((name) => name.length > 3);
console.log(
  "every() → Semua nama panjangnya > 3 huruf?:",
  allNamesLongerThanThree
);
