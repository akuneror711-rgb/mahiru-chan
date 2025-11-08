// 1. pilih tombol berdasarkan ID-nya
const tombolsapa = document.getElementById('sapaButton');
// 2. tambahkan 'event listener' untuk aksi 'click'
tombolSapa.addEventlistener('click', function() {
    // 3. jalankan kode ini ketika tombol di-klik
    alert('halo! Terimakasih sudah datang!');
});

// 1. Select the button and the body
const themeToggleButton = document.getElementById('tombol-tema');
const bodyElement = document.body;
// 2. Add a 'click' event listener to the button
themeToggleButton.addEventListener('click',function() {
  // 3.. Toggle the 'dark-mode' class on the body
  bodyElement.classList.toggle('dark-mode');
});
