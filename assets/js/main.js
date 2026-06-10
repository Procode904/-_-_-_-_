
const projects = [
  {title:'منصة دفع رقمي للمتاجر الصغيرة', sector:'تقنية مالية', city:'الرياض', capital:420000, risk:'متوسط', duration:'12 شهر', returnRate:'14% - 18%', image:'assets/img/fintech.svg', progress:76, desc:'حلول دفع وفواتير رقمية تستهدف المتاجر الصغيرة ورواد الأعمال.'},
  {title:'مستودعات ذكية للتجارة الإلكترونية', sector:'لوجستيات', city:'جدة', capital:850000, risk:'متوسط', duration:'18 شهر', returnRate:'16% - 21%', image:'assets/img/logistics.svg', progress:64, desc:'مركز تخزين وإدارة طلبات مع نظام تتبع ذكي للتجار.'},
  {title:'حلول طاقة شمسية للمباني', sector:'طاقة', city:'الدمام', capital:690000, risk:'منخفض', duration:'15 شهر', returnRate:'10% - 14%', image:'assets/img/renewable.svg', progress:82, desc:'تصميم وتركيب حلول كفاءة الطاقة للمباني التجارية.'},
  {title:'منصة تجارب سياحية محلية', sector:'سياحة', city:'العلا', capital:300000, risk:'متوسط', duration:'10 أشهر', returnRate:'13% - 17%', image:'assets/img/tourism.svg', progress:58, desc:'حجوزات وتجارب محلية موجهة للسياح والزوار داخل المملكة.'},
  {title:'نظام زراعة ذكية بالمستشعرات', sector:'زراعة', city:'القصيم', capital:230000, risk:'منخفض', duration:'9 أشهر', returnRate:'9% - 13%', image:'assets/img/agriculture.svg', progress:71, desc:'متابعة رطوبة التربة واستهلاك المياه وربطها بلوحة تحكم سهلة.'},
  {title:'تطبيق إدارة مصروفات للشركات الناشئة', sector:'تقنية مالية', city:'الرياض', capital:180000, risk:'مرتفع', duration:'8 أشهر', returnRate:'18% - 26%', image:'assets/img/fintech.svg', progress:49, desc:'أداة مالية تساعد الشركات الصغيرة على إدارة المصروفات والتقارير.'},
  {title:'خدمة توصيل مبرد للأغذية', sector:'لوجستيات', city:'مكة', capital:560000, risk:'متوسط', duration:'14 شهر', returnRate:'12% - 18%', image:'assets/img/logistics.svg', progress:67, desc:'سلسلة توصيل مبردة للمطاعم والمتاجر الغذائية.'},
  {title:'مركز ترفيه عائلي بتجربة رقمية', sector:'سياحة', city:'الخبر', capital:950000, risk:'مرتفع', duration:'20 شهر', returnRate:'17% - 24%', image:'assets/img/tourism.svg', progress:55, desc:'مركز ترفيهي يعتمد على الحجز الرقمي وبرامج العضوية.'},
  {title:'حلول مراقبة استهلاك الكهرباء', sector:'طاقة', city:'نيوم', capital:740000, risk:'متوسط', duration:'16 شهر', returnRate:'12% - 16%', image:'assets/img/renewable.svg', progress:73, desc:'أجهزة وتحليلات تساعد الشركات على تقليل الفاتورة وتحسين الكفاءة.'}
];
function formatMoney(num){ return new Intl.NumberFormat('ar-SA').format(num) + ' ريال'; }
function riskClass(risk){ return risk === 'منخفض' ? 'blue' : risk === 'مرتفع' ? 'red' : 'gold'; }
function projectCard(project){
  return `<article class="card project-card">
    <img class="feature-image" src="${project.image}" alt="${project.sector}">
    <div class="project-top"><div><h3>${project.title}</h3><p>${project.desc}</p></div><span class="tag ${riskClass(project.risk)}">${project.risk}</span></div>
    <div class="project-tags"><span class="tag">${project.sector}</span><span class="tag gold">${project.city}</span></div>
    <div class="progress"><span style="width:${project.progress}%"></span></div>
    <div class="project-meta"><div class="meta"><small>رأس المال</small><b>${formatMoney(project.capital)}</b></div><div class="meta"><small>المدة</small><b>${project.duration}</b></div><div class="meta"><small>عائد تقديري</small><b>${project.returnRate}</b></div></div>
    <a class="btn-outline" href="chat.html">تواصل مع رائد الأعمال</a>
  </article>`;
}
function renderFeatured(){
  const box = document.getElementById('featuredProjects');
  if(!box) return;
  box.innerHTML = projects.slice(0,3).map(projectCard).join('');
}
function renderProjects(list=projects){
  const grid = document.getElementById('projectsGrid');
  if(!grid) return;
  grid.innerHTML = list.length ? list.map(projectCard).join('') : '<div class="empty card">لا توجد نتائج مطابقة. جرّب تغيير الفلاتر.</div>';
}
function applyFilters(){
  const search = (document.getElementById('searchInput')?.value || '').trim().toLowerCase();
  const sector = document.getElementById('sectorFilter')?.value || 'all';
  const risk = document.getElementById('riskFilter')?.value || 'all';
  const capital = document.getElementById('capitalFilter')?.value || 'all';
  let list = projects.filter(p => {
    const matchSearch = !search || (p.title+p.city+p.sector+p.desc).toLowerCase().includes(search);
    const matchSector = sector === 'all' || p.sector === sector;
    const matchRisk = risk === 'all' || p.risk === risk;
    const matchCapital = capital === 'all' || (capital === 'low' && p.capital < 250000) || (capital === 'mid' && p.capital >= 250000 && p.capital <= 750000) || (capital === 'high' && p.capital > 750000);
    return matchSearch && matchSector && matchRisk && matchCapital;
  });
  renderProjects(list);
}
function setupFilters(){
  ['searchInput','sectorFilter','riskFilter','capitalFilter'].forEach(id => document.getElementById(id)?.addEventListener('input', applyFilters));
  renderProjects();
}
function setupRecommendation(){
  document.getElementById('recommendBtn')?.addEventListener('click', () => {
    const budget = Number(document.getElementById('recBudget').value || 0);
    const sector = document.getElementById('recSector').value;
    const result = document.getElementById('recommendResult');
    const candidates = projects.filter(p => p.sector === sector && (!budget || p.capital <= budget));
    const chosen = candidates[0] || projects.find(p=>p.sector===sector) || projects[0];
    result.className = 'success';
    result.innerHTML = `أفضل اقتراح: <b>${chosen.title}</b><br>المدينة: ${chosen.city} — رأس المال: ${formatMoney(chosen.capital)} — المخاطر: ${chosen.risk}`;
  });
}
function setupCalculator(){
  document.getElementById('calcBtn')?.addEventListener('click', () => {
    const amount = Number(document.getElementById('calcAmount').value || 0);
    const rate = Number(document.getElementById('calcRate').value || 0);
    const out = document.getElementById('calcOutput');
    if(!amount || !rate){ out.textContent = 'أدخل البيانات'; return; }
    const profit = amount * rate / 100;
    out.textContent = formatMoney(Math.round(profit));
  });
}
function setupCounters(){
  document.querySelectorAll('[data-count]').forEach(el=>{
    const target = Number(el.dataset.count); let n=0; const step=Math.max(1,Math.ceil(target/36));
    const timer = setInterval(()=>{ n += step; if(n>=target){ n=target; clearInterval(timer);} el.textContent=n; },28);
  });
}
function setupNav(){
  const links = document.getElementById('navLinks');
  document.getElementById('menuToggle')?.addEventListener('click', ()=>links.classList.toggle('open'));
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{ if(a.getAttribute('href')===current) a.classList.add('active'); });
}
function setupChat(){
  const contacts = document.querySelectorAll('.contact');
  const nameEl = document.getElementById('chatName');
  const projectEl = document.getElementById('chatProject');
  const messages = document.getElementById('messages');
  contacts.forEach(contact => contact.addEventListener('click',()=>{
    contacts.forEach(c=>c.classList.remove('active')); contact.classList.add('active');
    nameEl.textContent = contact.dataset.name; projectEl.textContent = contact.dataset.project;
    messages.innerHTML = `<div class="message"><b>${contact.dataset.name}</b><br>مرحباً، أنا جاهز للإجابة عن أسئلتك حول ${contact.dataset.project}.<small>الآن</small></div>`;
  }));
  document.getElementById('sendMessage')?.addEventListener('click', sendMessage);
  document.getElementById('messageInput')?.addEventListener('keydown', e=>{ if(e.key==='Enter') sendMessage(); });
  function sendMessage(){
    const input = document.getElementById('messageInput'); if(!input.value.trim()) return;
    const txt = input.value.trim(); input.value='';
    messages.insertAdjacentHTML('beforeend', `<div class="message me">${txt}<small>الآن</small></div>`);
    setTimeout(()=>messages.insertAdjacentHTML('beforeend', `<div class="message"><b>${nameEl.textContent}</b><br>وصلت رسالتك. سأرسل لك ملخصاً مالياً ونقاط القوة والمخاطر المتوقعة للمشروع.<small>الآن</small></div>`), 550);
    messages.scrollTop = messages.scrollHeight;
  }
}
function setupAI(){
  const btn=document.getElementById('aiButton'), panel=document.getElementById('aiPanel'), input=document.getElementById('aiInput'), send=document.getElementById('aiSend'), body=document.getElementById('aiBody');
  btn?.addEventListener('click',()=>panel.classList.toggle('open'));
  send?.addEventListener('click', reply); input?.addEventListener('keydown',e=>{if(e.key==='Enter') reply();});
  function reply(){
    const text=input.value.trim(); if(!text) return; input.value='';
    body.insertAdjacentHTML('beforeend', `<div class="reply" style="background:rgba(57,217,138,.13)">${text}</div>`);
    let answer='أقترح البدء بمشروع متوسط المخاطر مع طلب دراسة مالية مختصرة قبل أي قرار.';
    if(text.includes('تقنية')||text.includes('دفع')) answer='بناءً على اهتمامك بالتقنية، مشروع التقنية المالية مناسب لأنه قابل للتوسع ويحتاج متابعة قوية لنموذج الإيرادات.';
    if(text.includes('سياحة')||text.includes('العلا')) answer='قطاع السياحة مناسب إذا كنت تفضل مشروعاً مرتبطاً بالتجارب والخدمات، لكن اهتم بالموسمية وخطة التسويق.';
    if(text.includes('زراعة')||text.includes('مياه')) answer='الزراعة الذكية مناسبة لرأس المال الأقل نسبياً، وميزة المشروع أنه يرتبط بتقليل الهدر وتحسين الإنتاج.';
    body.insertAdjacentHTML('beforeend', `<div class="reply">${answer}</div>`); body.scrollTop=body.scrollHeight;
  }
}
document.addEventListener('DOMContentLoaded',()=>{setupNav();renderFeatured();setupFilters();setupRecommendation();setupCalculator();setupCounters();setupChat();setupAI();});
