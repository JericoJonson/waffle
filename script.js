const sidebar=document.getElementById('sidebar');
const mobileMenu=document.getElementById('mobileMenu');
const toast=document.getElementById('toast');

function showToast(message){
  toast.textContent=message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
}

mobileMenu.addEventListener('click',()=>sidebar.classList.toggle('open'));

document.querySelector('.has-sub').addEventListener('click',()=>{
  document.getElementById('menuSub').classList.toggle('open');
});

document.querySelectorAll('.nav-item:not(.has-sub)').forEach(item=>{
  item.addEventListener('click',()=>{
    document.querySelectorAll('.nav-item').forEach(x=>x.classList.remove('active'));
    item.classList.add('active');
    showToast(`${item.querySelector('span').textContent} selected`);
    if(window.innerWidth<=800) sidebar.classList.remove('open');
  });
});

document.querySelectorAll('.delete').forEach(btn=>btn.addEventListener('click',()=>{
  if(confirm('Delete this menu item?')){
    btn.closest('tr').remove();
    showToast('Menu item deleted');
  }
}));

document.querySelectorAll('.edit').forEach(btn=>btn.addEventListener('click',()=>showToast('Edit menu feature is ready for your backend')));
document.getElementById('addMenu').addEventListener('click',()=>showToast('Add New Menu clicked'));
document.getElementById('notification').addEventListener('click',()=>showToast('You have 3 new notifications'));
document.getElementById('logout').addEventListener('click',()=>showToast('Logout clicked'));

document.querySelectorAll('.link-btn').forEach(btn=>btn.addEventListener('click',()=>showToast(btn.textContent.trim())));
