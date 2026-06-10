
function saveUser(user){ localStorage.setItem('wasatUser', JSON.stringify(user)); }
function getUsers(){ return JSON.parse(localStorage.getItem('wasatUsers') || '[]'); }
function setUsers(users){ localStorage.setItem('wasatUsers', JSON.stringify(users)); }
document.addEventListener('DOMContentLoaded',()=>{
  const signup = document.getElementById('signupForm');
  signup?.addEventListener('submit', e=>{
    e.preventDefault();
    const user = {
      name: document.getElementById('signupName').value.trim(),
      email: document.getElementById('signupEmail').value.trim(),
      password: document.getElementById('signupPassword').value,
      type: document.getElementById('signupType').value,
      budget: document.getElementById('signupBudget').value,
      sector: document.getElementById('signupSector').value
    };
    const users = getUsers().filter(u=>u.email!==user.email); users.push(user); setUsers(users); saveUser(user);
    document.getElementById('signupMsg').className='success';
    document.getElementById('signupMsg').textContent='تم إنشاء الحساب بنجاح. سيتم تحويلك إلى لوحة المستثمر.';
    setTimeout(()=>location.href='dashboard.html', 900);
  });
  const login = document.getElementById('loginForm');
  login?.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;
    const found = getUsers().find(u=>u.email===email && u.password===pass);
    const user = found || {name:'مستثمر جديد', email, type:'مستثمر فردي', sector:'تقنية مالية', budget:'250 ألف - 750 ألف ريال'};
    saveUser(user);
    document.getElementById('loginMsg').className='success';
    document.getElementById('loginMsg').textContent='تم تسجيل الدخول بنجاح.';
    setTimeout(()=>location.href='dashboard.html', 700);
  });
});
