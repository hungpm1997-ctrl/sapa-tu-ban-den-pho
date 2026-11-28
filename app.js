const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)};nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});const date=document.querySelector('#date');const now=new Date();date.min=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;document.querySelector('#search').onsubmit=e=>{e.preventDefault();const kind=document.querySelector('#kind').value;document.querySelectorAll('[data-kind]').forEach(c=>c.hidden=kind!=='all'&&c.dataset.kind!==kind);document.querySelector('#result').textContent='Đã lọc theo trải nghiệm. Ngày đi và số khách dùng để tư vấn, chưa kiểm tra phòng trống.';document.querySelector('#combo').scrollIntoView()};document.querySelectorAll('[data-choice]').forEach(a=>a.onclick=()=>{document.querySelector('#request').value=`${a.dataset.choice}; ngày đi: ${date.value||'chưa chọn'}; ${document.querySelector('#guests').value}`});document.querySelector('#inquiry').onsubmit=e=>{e.preventDefault();const draft=document.querySelector('#draft');draft.hidden=false;draft.value=`Xin chào, tôi là ${document.querySelector('#name').value}. Tôi muốn được tư vấn: ${document.querySelector('#request').value}`;document.querySelector('#message').textContent='Nội dung đã được tạo. Bạn có thể sao chép; chưa gửi đến hệ thống nào.';draft.select()};if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.section').forEach(s=>{s.classList.add('reveal');observer.observe(s)})}


// Banner: 5 giây mỗi ảnh, lặp liên tục.
(()=>{const hero=document.querySelector('.hero');if(!hero)return;const wrap=document.createElement('div');wrap.className='hero-slides';wrap.setAttribute('aria-hidden','true');const files=['02.jpg','03.jpg','04.jpg','05.jpg','01.jpg'];const slides=files.map((file,i)=>{const el=document.createElement('div');el.className='hero-slide'+(i===0?' active':'');el.style.backgroundImage=`url("${file}")`;wrap.append(el);return el});hero.prepend(wrap);let current=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)');setInterval(()=>{if(document.hidden||reduced.matches)return;slides[current].classList.remove('active');current=(current+1)%slides.length;slides[current].classList.add('active')},5000)})();
// Scroll Reveal Animation V1.3
(() => {
    function initScrollMotion() {
        if (!('IntersectionObserver' in window)) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const elements = document.querySelectorAll(
            'section:not(.hero) h2, section:not(.hero) h3, .card, article'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.animate([
                        {
                            opacity: 0,
                            transform: 'translateY(45px)'
                        },
                        {
                            opacity: 1,
                            transform: 'translateY(0)'
                        }
                    ], {
                        duration: 850,
                        easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        elements.forEach(el => {
            if (!el.closest('.hero, header')) {
                observer.observe(el);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollMotion);
    } else {
        initScrollMotion();
    }
})();

// Tìm kiếm nội dung hiện có, hỗ trợ tiếng Việt không dấu.
(()=>{const root=document.querySelector('.site-search'),input=document.querySelector('#site-query'),toggle=document.querySelector('#site-search-toggle'),results=document.querySelector('#site-results'),list=document.querySelector('#site-search-list'),status=document.querySelector('#site-search-status');if(!root||!input)return;
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const items=[];const add=(el,title,detail,keywords)=>{if(!el.id)el.id='search-target-'+items.length;items.push({el,title,detail,key:normalize(title+' '+detail+' '+keywords)});};
document.querySelectorAll('#combo article').forEach(el=>{const kind=el.dataset.kind;add(el,el.querySelector('h3').textContent,el.querySelector('small').textContent,'combo '+el.textContent+' '+({couple:'2n1d cap doi',nature:'3n2d san may',family:'gia dinh'}[kind]||''));});
const about=document.querySelector('#about');if(about)add(about,'Giới thiệu Sapa Từ Bản Đến Phố','Về chúng tôi',about.textContent);const stay=document.querySelector('#stay');add(stay,'Khách sạn, homestay & resort','Nghỉ dưỡng',stay.textContent);document.querySelectorAll('#explore article').forEach(el=>add(el,el.querySelector('h3').textContent,'Khám phá',el.textContent));document.querySelectorAll('.service-section').forEach(el=>{add(el,el.querySelector('h2').textContent,'Dịch vụ',el.textContent);});add(document.querySelector('#contact'),'Liên hệ tư vấn','Liên hệ','dat phong hotline');
function render(){const q=normalize(input.value);list.replaceChildren();results.hidden=!q;if(!q)return;const matches=items.filter(item=>q.split(' ').every(word=>item.key.includes(word)));status.textContent=matches.length?matches.length+' kết quả phù hợp':'Không tìm thấy nội dung phù hợp.';matches.forEach(item=>{const li=document.createElement('li'),a=document.createElement('a'),small=document.createElement('small');a.href='#'+item.el.id;a.textContent=item.title;small.textContent=item.detail;a.append(small);li.append(a);list.append(li);a.addEventListener('click',()=>{if(item.el.hidden){document.querySelector('#kind').value='all';document.querySelectorAll('[data-kind]').forEach(c=>c.hidden=false);}close();});});}
function close(){results.hidden=true;root.classList.remove('expanded');toggle.setAttribute('aria-expanded','false');}toggle.addEventListener('click',()=>{if(root.classList.contains('expanded')){close();return;}root.classList.add('expanded');toggle.setAttribute('aria-expanded','true');input.focus();render();});input.addEventListener('input',render);input.addEventListener('focus',render);root.addEventListener('keydown',e=>{if(e.key==='Escape'){close();if(toggle.offsetWidth)toggle.focus();else input.blur();}if(e.key==='Enter'&&e.target===input){e.preventDefault();list.querySelector('a')?.click();}});document.addEventListener('click',e=>{if(!root.contains(e.target))close();});})();

(()=>{const d=document.querySelector('#service-menu');if(!d)return;d.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{d.open=false;}));document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false;});d.addEventListener('keydown',e=>{if(e.key==='Escape'){d.open=false;d.querySelector('summary').focus();}});})();
