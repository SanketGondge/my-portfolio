 const menuIcon = document.querySelector('#menu-icons');
 const navLinks = document.querySelector('.nav-links');
 

 menuIcon.onclick =() =>{
    navLinks.classList.toggle('active');
   
 }


const githubBtn = document.querySelector('.visit-btn');
githubBtn.onclick = () => {
   window.open('https://github.com/SanketGondge','_blank');
}




         