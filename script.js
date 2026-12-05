document.querySelectorAll('nav a').forEach(link=> {
    link.addEventListener('click',function(event){
        const target=document.querySelector(this.getAttribute('href'));
        if(target){
            event.preventDefault();
            target.scrollIntiView({
                behavior:'smooth'
            });
        }
    });
})