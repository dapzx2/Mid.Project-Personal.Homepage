/* Prevent browser from restoring old scroll position */
if('scrollRestoration' in history){history.scrollRestoration='manual';}
window.addEventListener('pageshow',()=>{window.scrollTo(0,0);});

document.addEventListener('DOMContentLoaded',()=>{

/* Smart navbar — transparent default, solid on scroll (all pages) */
const navbar=document.querySelector('.navbar');
if(navbar){
const updateNavbar=()=>{
if(window.scrollY>10){navbar.classList.add('scrolled');}
else{navbar.classList.remove('scrolled');}
};
updateNavbar();
window.addEventListener('scroll',updateNavbar,{passive:true});
}

/* Page transition overlay */
const transition=document.querySelector('.page-transition');
if(transition){
document.querySelectorAll('a[href]').forEach(link=>{
const href=link.getAttribute('href');
if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:')||link.target==='_blank')return;
link.addEventListener('click',e=>{
try{const url=new URL(href,window.location.href);if(url.origin!==window.location.origin)return;}catch(_){/* relative URL, proceed */}
e.preventDefault();
transition.classList.add('active');
setTimeout(()=>{window.location.href=href;},120);
});
});
}

/* Hamburger menu */
const hamburger=document.querySelector('.hamburger');
const navLinks=document.querySelector('.nav-links');
const navOverlay=document.querySelector('.nav-overlay');
if(hamburger){
hamburger.addEventListener('click',()=>{hamburger.classList.toggle('active');navLinks.classList.toggle('open');if(navOverlay)navOverlay.classList.toggle('open');document.body.style.overflow=navLinks.classList.contains('open')?'hidden':'';});
if(navOverlay){navOverlay.addEventListener('click',()=>{hamburger.classList.remove('active');navLinks.classList.remove('open');navOverlay.classList.remove('open');document.body.style.overflow='';});}
navLinks.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{hamburger.classList.remove('active');navLinks.classList.remove('open');if(navOverlay)navOverlay.classList.remove('open');document.body.style.overflow='';}));
}

/* Active nav link */
const currentPage=window.location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.nav-links a').forEach(link=>{const href=link.getAttribute('href');if(href===currentPage||(currentPage===''&&href==='index.html'))link.classList.add('active');if(window.location.pathname.includes('/posts/')&&(href==='../blog.html'))link.classList.add('active');});

/* Scroll reveal */
const revealEls=document.querySelectorAll('.reveal');
if(revealEls.length>0){const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');obs.unobserve(e.target);}});},{threshold:0.12});revealEls.forEach(el=>obs.observe(el));}

/* Skill bars */
const skillFills=document.querySelectorAll('.skill-fill');
if(skillFills.length>0){const sObs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.getAttribute('data-width');sObs.unobserve(e.target);}});},{threshold:0.3});skillFills.forEach(b=>sObs.observe(b));}

/* Lightbox */
const galleryItems=document.querySelectorAll('.gallery-item');
const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightbox-img');
if(galleryItems.length>0&&lightbox){
galleryItems.forEach(item=>item.addEventListener('click',()=>{const img=item.querySelector('img');lightboxImg.src=img.src;lightboxImg.alt=img.alt;lightbox.classList.add('active');document.body.style.overflow='hidden';}));
lightbox.addEventListener('click',e=>{if(e.target!==lightboxImg){lightbox.classList.remove('active');document.body.style.overflow='';}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('active')){lightbox.classList.remove('active');document.body.style.overflow='';}});
}

/* Contact form validation */
const contactForm=document.getElementById('contact-form');
if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();let valid=true;
[{id:'nama',msg:'Nama wajib diisi'},{id:'email',msg:'Email wajib diisi'},{id:'pesan',msg:'Pesan wajib diisi'}].forEach(f=>{const inp=document.getElementById(f.id);const g=inp.closest('.form-group');const err=g.querySelector('.error-msg');g.classList.remove('error');if(!inp.value.trim()){g.classList.add('error');if(err)err.textContent=f.msg;valid=false;}});
const emailInp=document.getElementById('email');
if(emailInp&&emailInp.value.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInp.value.trim())){const g=emailInp.closest('.form-group');g.classList.add('error');const err=g.querySelector('.error-msg');if(err)err.textContent='Format email tidak valid';valid=false;}
if(valid){const s=document.querySelector('.form-success');if(s){s.style.display='block';contactForm.reset();setTimeout(()=>s.style.display='none',4000);}}});}

/* Typing animation */
const typingEl=document.getElementById('typing-text');
if(typingEl){const phrases=['Machine Learning Enthusiast','Game Development','Web Development','Lifelong Learner'];let pi=0,ci=0,del=false;
function type(){const cur=phrases[pi];if(del){typingEl.textContent=cur.substring(0,ci-1);ci--;}else{typingEl.textContent=cur.substring(0,ci+1);ci++;}
let d=del?40:80;if(!del&&ci===cur.length){d=2000;del=true;}else if(del&&ci===0){del=false;pi=(pi+1)%phrases.length;d=500;}setTimeout(type,d);}type();}

/* Back to top */
const btt=document.getElementById('back-to-top');
if(btt){window.addEventListener('scroll',()=>btt.classList.toggle('visible',window.scrollY>400));btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));}
});
