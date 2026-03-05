// Mengambil elemen-elemen dari DOM
const countdownEl = document.getElementById('countdown');
const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const inputDaysEl = document.getElementById('inputDays');
const inputHoursEl = document.getElementById('inputHours');
const inputMinutesEl = document.getElementById('inputMinutes');
const inputSecondsEl = document.getElementById('inputSeconds');
const startBtn = document.getElementById('startTimer');

// variabel untuk menyimpan waktu yang tersisa
let countdownInterval;

// Fungsi untuk memulai timer
const startTimer = () => {
  // Mengambil nilai dari input
  let days = parseInt(inputDaysEl.value) || 0;
  let hours = parseInt(inputHoursEl.value) || 0;
  let minutes = parseInt(inputMinutesEl.value) || 0;
  let seconds = parseInt(inputSecondsEl.value) || 0;

  // convert semua waktu ke dalam detik
  let totalSeconds = days * 86400 + hours * 3600 + minutes * 60 + seconds;

  // jika tidak ada waktu yang dimasukkan, jangan mulai timer
  if (totalSeconds <= 0) {
    alert('Please enter a valid time!');
    return;
  }

  // membersikan input setelah memulai timer
  inputDaysEl.value = '';
  inputHoursEl.value = '';
  inputMinutesEl.value = '';
  inputSecondsEl.value = '';

  // menampilkan countdown setiap detik
  countdownInterval = setInterval(() => {
    // menghitung jam, menit, dan detik yang tersisa
    const remainingDays = Math.floor(totalSeconds / 86400);
    const remainingHours = Math.floor((totalSeconds % 86400) / 3600);
    const remainingMinutes = Math.floor((totalSeconds % 3600) / 60);
    const remainingSeconds = totalSeconds % 60;

    // menampilkan waktu yang tersisa di DOM
    daysEl.textContent = String(remainingDays).padStart(2, '0');
    hoursEl.textContent = String(remainingHours).padStart(2, '0');
    minutesEl.textContent = String(remainingMinutes).padStart(2, '0');
    secondsEl.textContent = String(remainingSeconds).padStart(2, '0');

    // jika waktu habis, hentikan timer
    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
      alert('Time is up!');
    }

    // mengurangi total detik setiap detik
    totalSeconds--;
  }, 1000);
};

// menambahkan event listener untuk tombol start
startBtn.addEventListener('click', () => {
  // hentikan semua timer yang sedang berjalan sebelum memulai yang baru
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }
  startTimer();
});
