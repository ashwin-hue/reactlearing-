// Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
      const navbar = document.querySelector('.glass-nav');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
    
    // Product card click - scroll to contact & prefill message
    document.querySelectorAll('.product-card .stretched-link').forEach(a=>{
      a.addEventListener('click', (e)=>{
        e.preventDefault();
        const product = e.currentTarget.dataset.product || '';
        const form = document.querySelector('#quoteForm');
        if(form){
          form.scrollIntoView({behavior:'smooth', block:'center'});
          setTimeout(()=>{
            form.querySelector('[name=message]').value = `Requesting quote for: ${product}`;
            form.querySelector('[name=name]').focus();
          },500);
        }
      });
    });
    
    // WhatsApp button
    const waBtn = document.getElementById('whatsappBtn');
    if(waBtn) waBtn.addEventListener('click', ()=>{
      const text = encodeURIComponent('Hello Uncle Packaging, I would like a quote.');
      window.open(`https://wa.me/91XXXXXXXXXX?text=${text}`, '_blank');
    });
    
    // Mock form submit (replace with AJAX endpoint if available)
    document.getElementById('quoteForm')?.addEventListener('submit', function(e){
      e.preventDefault();
      // show message
      const msg = document.getElementById('formMsg');
      msg.style.display = 'inline-block';
      setTimeout(()=>{ msg.style.display = 'none'; this.reset(); }, 2500);
    });
    
    // Smooth scroll for navbar links
    document.querySelectorAll('.nav-link').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href && href.startsWith('#')){
          e.preventDefault();
          document.querySelector(href)?.scrollIntoView({behavior:'smooth', block:'start'});
        }
      });
    });
    
    // Floating animation for hero image
    (function(){
      const floatEl = document.querySelector('.hero-visual .floating-card');
      if(!floatEl) return;
      let t = 0;
      function tick(){
        t += 0.02;
        floatEl.style.transform = `translateY(${Math.sin(t) * 6}px) rotate(${Math.sin(t/2)*0.6}deg)`;
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    })();