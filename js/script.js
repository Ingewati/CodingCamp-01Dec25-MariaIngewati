// update current time in panel
function updateTime(){
  const el = document.getElementById('timeNow');
  if(el) el.textContent = new Date().toLocaleString();
}
updateTime();
setInterval(updateTime,60000);

// Simple validation helpers
function isEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
function isPhone(v){return /^\+?[0-9\-\s]{6,20}$/.test(v)}

function clearErrors(){['err-name','err-email','err-phone','err-message'].forEach(id=>{const e=document.getElementById(id); if(e) e.textContent=''});}

function handleSubmit(e){
  e.preventDefault();
  clearErrors();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  let ok = true;

  if(name.length < 2){document.getElementById('err-name').textContent='Nama harus diisi minimal 2 karakter'; ok=false}
  if(!isEmail(email)){document.getElementById('err-email').textContent='Masukkan email yang valid'; ok=false}
  if(!isPhone(phone)){document.getElementById('err-phone').textContent='Masukkan nomor telepon yang valid (hanya angka, spasi atau +)'; ok=false}
  if(message.length < 6){document.getElementById('err-message').textContent='Pesan minimal 6 karakter'; ok=false}

  if(!ok) return false;

  // tampilkan ringkasan di panel
  document.getElementById('s-name').textContent = name;
  document.getElementById('s-email').textContent = email;
  document.getElementById('s-phone').textContent = phone;
  document.getElementById('s-message').textContent = message;
  document.getElementById('timeNow').textContent = new Date().toLocaleString();

  alert('Terima kasih, pesan Anda telah diterima.');
  return false;
}

// attach submit handler when DOM ready
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  if(form) form.addEventListener('submit', handleSubmit);

  // Welcoming speech: isi nama di greeting jika ada query ?name=...
  const params = new URLSearchParams(location.search);
  const n = params.get('name') || localStorage.getItem('visitorName');
  if(n){
    const g = document.getElementById('greeting');
    if(g) g.textContent = 'Hi, ' + n + ' — Welcome To Website';
  }

  // allow saving name from form to localStorage for persistent greeting
  const nameInput = document.getElementById('name');
  if(nameInput){
    nameInput.addEventListener('blur', function(){
      if(this.value.trim().length>1) localStorage.setItem('visitorName', this.value.trim());
    });
  }
});
