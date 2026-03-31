'use strict';

document.querySelector('.burger').onclick = () => {
  document.querySelector('.menu').classList.toggle('active');
};

document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.onclick=()=>{
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.remove('active'));
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
  }
});

document.querySelectorAll('.acc-btn').forEach(btn=>{
  btn.onclick=()=>{
    let c = btn.nextElementSibling;
    c.style.display = c.style.display==='block'?'none':'block';
  }
});

document.querySelector('.theme-btn').onclick=()=>{
  document.body.classList.toggle('dark');
};
