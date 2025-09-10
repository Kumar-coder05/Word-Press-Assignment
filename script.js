
document.addEventListener('DOMContentLoaded', function(){
  // Disclaimer logic
  const accepted = localStorage.getItem('bsprashanth_disclaimer_accepted');
  if(!accepted){
    document.getElementById('disclaimer-modal').style.display='flex';
  }
  document.getElementById('accept-btn').addEventListener('click', function(){
    localStorage.setItem('bsprashanth_disclaimer_accepted','1');
    document.getElementById('disclaimer-modal').style.display='none';
  });
  document.getElementById('decline-btn').addEventListener('click', function(){
    alert('You must accept the disclaimer to view this site.');
  });
});
