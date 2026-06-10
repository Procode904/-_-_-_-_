
document.addEventListener('DOMContentLoaded',()=>{
  const user = JSON.parse(localStorage.getItem('wasatUser') || '{}');
  document.getElementById('dashName').textContent = user.name ? user.name.split(' ')[0] : 'بك';
  const box = document.getElementById('dashProjects');
  if(typeof projects !== 'undefined' && box){
    const sector = user.sector || 'تقنية مالية';
    const selected = projects.filter(p=>p.sector===sector).concat(projects).slice(0,3);
    box.innerHTML = selected.map(projectCard).join('');
  }
});
