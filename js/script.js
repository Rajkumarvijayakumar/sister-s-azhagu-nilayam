
    // 1. SERVICES DATA (6 Banner Services)
    const services = [
      {
        id: 'bridal-makeup',
        name: 'Bridal Makeup',
        desc: 'HD, Airbrush & traditional South Indian bridal makeup tailored for lasting radiance under stage lights.',
        badge: 'Signature',
        iconImage: 'assets/service-bridal-makeup-icon.jpg',
        mediaType: 'video', mediaSrc: 'assets/service-bridal-makeup.mp4',
        icon: `<svg class="w-8 h-8 text-lightGold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"/><path d="M5 19l1.2-2.8L9 15l-2.8-1.2L5 11l-1.2 2.8L1 15l2.8 1.2L5 19z"/><path d="M19 20l.9-2.1L22 17l-2.1-.9L19 14l-.9 2.1L16 17l2.1.9L19 20z"/></svg>`,
        actionType: 'book'
      },
      {
        id: 'saree-prepleating',
        name: 'Saree Pre-pleating & Box Folding',
        desc: 'Crisp, travel-ready box folding and flawless custom pre-pleating for effortless, graceful saree draping.',
        badge: 'Bridal Prep',
        iconImage: 'assets/service-saree-icon.jpg', mediaType: 'video', mediaSrc: 'assets/service-saree-prepleating.mp4',
        icon: `<svg class="w-8 h-8 text-lightGold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6l4 14M9 5l3 15M14 5l2 15M19 6l1 14M3 6h18"/></svg>`,
        actionType: 'book'
      },
      {
        id: 'mehendi',
        name: 'Mehendi',
        desc: 'Intricate bridal henna designs with rich natural stain, custom motifs, and delicate floral detailing.',
        badge: 'Custom Art',
        iconImage: 'assets/service-mehendi-icon.jpg', mediaType: 'video', mediaSrc: 'assets/service-mehendi.mp4',
        icon: `<svg class="w-8 h-8 text-lightGold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22c4-3 7-7 7-11a7 7 0 00-14 0c0 4 3 8 7 11z"/><circle cx="12" cy="11" r="2.5"/></svg>`,
        actionType: 'book'
      },
      {
        id: 'facial',
        name: 'Facial',
        desc: 'Luminous pre-bridal glow facials, de-tan rituals, and soothing skin care for a camera-ready complexion.',
        badge: 'Glow Care',
        iconImage: 'assets/service-facial-icon.jpg', mediaType: 'video', mediaSrc: 'assets/service-facial.mp4',
        icon: `<svg class="w-8 h-8 text-lightGold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 005 0"/></svg>`,
        actionType: 'book'
      },
      {
        id: 'tailoring',
        name: 'Tailoring',
        desc: 'Precision bridal blouse stitching, custom fitting, and alterations designed for all-day comfort and elegance.',
        badge: 'Bespoke Fit',
        iconImage: 'assets/service-tailoring-icon.jpg', mediaType: 'video', mediaSrc: 'assets/service-tailoring.mp4',
        icon: `<svg class="w-8 h-8 text-lightGold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></svg>`,
        actionType: 'book'
      },
            {
        id: 'hairstyle',
        name: 'Hairstyle',
        desc: 'Bridal curls, braids and floral styling for every function.',
        badge: 'Trending',
        iconImage: 'assets/service-hairstyle-icon.jpg',
        mediaType: 'video',
        mediaSrc: 'assets/service-hairstyle.mp4'
      },
    ];

    // 2. HAIRSTYLES DATA (21 Supplied Hairstyle Images)
    const hairstyles = [
      { id: 1,  file: 'assets/hair style.jpg',   name: 'Beads with Braid',             category: 'Braids & Floral', desc: 'Classic South Indian long braid woven with shimmering gold beads and fresh jasmine poola.' },
      { id: 2,  file: 'assets/hair style2.jpg',  name: 'Twist Beads on Braids',        category: 'Braids & Floral', desc: 'Criss-cross gold beaded twist pattern paired with traditional temple jadai ornaments.' },
      { id: 3,  file: 'assets/hair style3.jpg',  name: 'Mermaid',                      category: 'Mermaid',         desc: 'Voluminous sculpted mermaid braid adorned with lotus pins and soft jasmine cluster.' },
      { id: 4,  file: 'assets/hair style4.jpg',  name: 'Messy Braid',                  category: 'Braids & Floral', desc: 'Soft textured bridal braid dressed with classic gold coin jadai billai.' },
      { id: 5,  file: 'assets/hair style5.jpg',  name: 'Waterfall 1',                  category: 'Waterfall',       desc: 'Romantic cascading waterfall braid over loose waves accented with delicate pearl pins.' },
      { id: 6,  file: 'assets/hair style6.jpg',  name: 'Bow Hairstyle',                category: 'Modern & Curls',  desc: 'Playful yet graceful sculpted hair bow style finished with a sparkling butterfly clip.' },
      { id: 7,  file: 'assets/hair style7.jpg',  name: 'Waterfall 2',                  category: 'Waterfall',       desc: 'Full crown-wrap waterfall braid seamlessly flowing into soft wavy bridal lengths.' },
      { id: 8,  file: 'assets/hair style8.jpg',  name: 'Waterfall 3',                  category: 'Waterfall',       desc: 'Sleek side-swept waterfall braid ideal for engagements and daytime reception looks.' },
      { id: 9,  file: 'assets/hair style9.jpg',  name: 'Waterfall 4',                  category: 'Waterfall',       desc: 'Intricate lattice-woven multi-layer waterfall style with structured bridal elegance.' },
      { id: 10, file: 'assets/hair style10.jpg', name: 'Fish Braid',                   category: 'Braids & Floral', desc: 'Tightly woven traditional fishtail braid topped with a delicate baby’s breath floral halo.' },
      { id: 11, file: 'assets/hair style11.jpg', name: 'French Braid',                 category: 'Braids & Floral', desc: 'Neat, polished classic French braid offering timeless symmetry and all-day hold.' },
      { id: 12, file: 'assets/hair style12.jpg', name: 'Mermaid with Single Loop',     category: 'Mermaid',         desc: 'Plush mermaid segments accented with gold floral clips and an ornate side brooch.' },
      { id: 13, file: 'assets/hair style13.jpg', name: 'Reverse French Braids',        category: 'Braids & Floral', desc: 'Raised 3D Dutch/reverse French braid for bold texture and natural fullness.' },
      { id: 14, file: 'assets/hair style14.jpg', name: '4 Strand',                     category: 'Braids & Floral', desc: 'Wide, symmetrical four-strand braided length crowned with classic white jasmine.' },
      { id: 15, file: 'assets/hair style15.jpg', name: 'Reverse Mermaid',              category: 'Mermaid',         desc: 'Dramatic sculpted reverse mermaid braid dressed with traditional gold jhumka hair jewelry.' },
      { id: 16, file: 'assets/hair style16.jpg', name: 'Reverse Mermaid with Flower',  category: 'Mermaid',         desc: 'Full-length reverse mermaid braid wrapped lavishly in fresh fragrant jasmine garlands.' },
      { id: 17, file: 'assets/hair style17.jpg', name: 'Loop with Twist',              category: 'Mermaid',         desc: 'Looped bridal braid sectioned gracefully with concentric jasmine floral bands.' },
      { id: 19, file: 'assets/hair style19.jpg', name: 'Fish Tail with Loop',          category: 'Modern & Curls',  desc: 'Delicate combination of fishtail and puffed loops accented with pink butterfly charms.' },
      { id: 20, file: 'assets/hair style20.jpg', name: 'No Braid Hairstyle',           category: 'Modern & Curls',  desc: 'Sleek twisted ponytail finish studded with amber crystal hair pins.' },
      { id: 21, file: 'assets/hair style21.jpg', name: 'Curls with Fish Tail',         category: 'Modern & Curls',  desc: 'Lush cascading curls centered with a delicate pearl-studded fishtail accent.' },
      { id: 22, file: 'assets/hair style22.jpg', name: '5 Strand Hair Style',          category: 'Braids & Floral', desc: 'Royal five-strand woven bridal braid adorned with gold floral motifs and tassel finish.' }
    ];

    const categories = ['All', 'Braids & Floral', 'Mermaid', 'Waterfall', 'Modern & Curls'];
    let activeCategory = 'All';
    let currentLightboxStyle = null;
    let currentTryOnStyle = null;
    let sharedLocationLink = '';
    let locationRequestVersion = 0;
    let cameraStream = null;
    let isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 3. RENDER SERVICES CARDS
    const servicesGrid = document.getElementById('servicesGrid');
    function renderServices() {
      servicesGrid.innerHTML = services.map(s => `
        <article class="reveal-3d service-card-lux p-6 sm:p-7 flex flex-col justify-between">
          <div class="relative z-10">
            <div class="flex items-start justify-between gap-3 mb-5">
              <div class="icon-medallion">
                ${s.iconImage ? `<img src="${s.iconImage}" alt="" class="w-full h-full rounded-full object-cover" />` : s.icon}
              </div>
              <span class="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-widest bg-luxuryGold/12 text-lightGold border border-luxuryGold/35">
                ${s.badge}
              </span>
            </div>
            ${s.mediaSrc ? (s.mediaType === 'video'
              ? `<video playsinline webkit-playsinline muted loop preload="auto"  data-service-video data-service-src="${s.mediaSrc}" class="w-full h-44 sm:h-52 object-cover ${s.id === 'hairstyle' ? 'object-[center_25%]' : ''} rounded-2xl mb-5 border border-luxuryGold/25 bg-black"></video>`              : `<img src="${s.mediaSrc}" alt="${s.name}" loading="lazy" class="w-full h-44 sm:h-52 object-cover rounded-2xl mb-5 border border-luxuryGold/25 bg-black" />`) : ''}            <h3 class="font-playfair text-xl sm:text-2xl font-bold text-warmCream leading-snug tracking-tight">
              <span class="text-gold-gradient">${s.name}</span>
            </h3>
            <p class="mt-2.5 text-xs sm:text-sm text-warmCream/75 leading-relaxed font-light">${s.desc}</p>
          </div>
        </article>
      `).join('');

      const serviceVideos = servicesGrid.querySelectorAll('[data-service-video]');
      serviceVideos.forEach(video => {
        const slowMotion = () => { video.defaultPlaybackRate = 0.75; video.playbackRate = 0.75; };
        video.addEventListener('loadedmetadata', slowMotion);
        video.addEventListener('click', () => {
          if (video.paused) video.play().catch(() => {});
        });
        slowMotion();
      });

           function loadAndPlayServiceVideo(video) {
        if (!video.dataset.loaded) {
          video.muted = true;
          video.src = video.dataset.serviceSrc;
          video.dataset.loaded = 'true';
        }
        video.play().catch(() => {});
      }

      if ('IntersectionObserver' in window) {
        const serviceVideoObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) loadAndPlayServiceVideo(entry.target);
            else {
              if (entry.target.dataset.loaded) entry.target.pause();
            }
          });
        }, { rootMargin: '600px 0px', threshold: 0.12 });
        serviceVideos.forEach(video => serviceVideoObserver.observe(video));
      } else {
        serviceVideos.forEach(loadAndPlayServiceVideo);
      }

    }

    // 4. RENDER CATEGORY FILTERS & HAIRSTYLE CARDS
    const filterBar = document.getElementById('filterBar');
    const hairstylesGrid = document.getElementById('hairstylesGrid');

    function renderFilters() {
      filterBar.innerHTML = categories.map(cat => {
        const active = cat === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${active}"
            data-cat="${cat}"
            class="touch-btn whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition border ${
              active
                ? 'bg-royalPink border-rosePink text-white shadow-lg shadow-royalPink/40'
                : 'bg-obsidianCard border-luxuryGold/35 text-warmCream/85 hover:border-lightGold hover:text-lightGold'
            }"
          >
            ${cat}
          </button>
        `;
      }).join('');

      filterBar.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCategory = btn.dataset.cat;
          renderFilters();
          renderHairstyles();
        });
      });
    }

    function renderHairstyles() {
      const list = activeCategory === 'All'
        ? hairstyles
        : hairstyles.filter(h => h.category === activeCategory);

      hairstylesGrid.innerHTML = list.map(h => `
        <article class="reveal-3d hair-card-editorial flex flex-col">
          <!-- Edge-to-Edge Full-Bleed Portrait Photo -> Opens Lightbox -->
          <button
            type="button"
            data-open-lightbox="${h.id}"
            aria-label="Enlarge ${h.name} hairstyle photo"
            class="relative group w-full aspect-[4/5] bg-black overflow-hidden focus:outline-none focus:ring-2 focus:ring-inset focus:ring-lightGold text-left"
          >
            <img
              src="${h.file}"
              alt="${h.name} - Sister's அழகு நிலையம் bridal hairstyle"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover object-top transition duration-700 ease-out group-hover:scale-105"
              onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
            />
            <!-- Fallback if local image file is missing -->
            <div class="hidden absolute inset-0 flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#1b0a12] via-obsidian to-[#211608]">
              <span class="text-3xl mb-2">✨</span>
              <p class="font-playfair text-xl font-bold text-gold-gradient">${h.name}</p>
              <p class="text-[11px] text-warmCream/55 mt-1">${h.file}</p>
            </div>

            <!-- Top Floating Gold Badge -->
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-lightGold/50 text-[10px] font-semibold tracking-wider uppercase text-lightGold shadow-lg">
              ${h.id} • ${h.category}
            </span>

            <!-- Sleek Dark Glass Bottom Gradient Scrim with Serif Title -->
            <div class="absolute inset-x-0 bottom-0 pt-16 pb-3.5 px-4 bg-gradient-to-t from-black/95 via-black/65 to-transparent flex items-end justify-between gap-2">
              <h3 class="font-playfair text-lg sm:text-xl font-bold text-warmCream leading-tight drop-shadow">
                ${h.name}
              </h3>
              <span class="shrink-0 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-black/55 backdrop-blur-sm border border-lightGold/40 text-lightGold flex items-center justify-center group-hover:bg-lightGold group-hover:text-black transition" aria-hidden="true">
                <svg class="w-5 h-5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
                  <path d="M8 8 3 3m13 5 5-5m-5 13 5 5m-13-5-5 5" />
                </svg>
              </span>
            </div>
          </button>

          <!-- Booking Footer Action -->
          <div class="p-3 bg-[#0e0a0c] border-t border-luxuryGold/20 grid grid-cols-1 gap-2.5">
            <button
              type="button"
              data-book-style="${h.name}"
              class="touch-btn btn-rose-gold rounded-full text-xs font-semibold flex items-center justify-center tracking-wide"
            >
              I Want This
            </button>
          </div>
        </article>
      `).join('');

      // Attach listeners
      hairstylesGrid.querySelectorAll('[data-open-lightbox]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = hairstyles.find(x => x.id === Number(btn.dataset.openLightbox));
          if (item) openLightbox(item);
        });
      });
      hairstylesGrid.querySelectorAll('[data-book-style]').forEach(btn => {
        btn.addEventListener('click', () => openBookingModal(`Hairstyle: ${btn.dataset.bookStyle}`));
      });

      setupScrollObserver();
      setup3DTilt();
    }

    // 5. SCROLL-DRIVEN REVEAL & 3D TILT
    let revealObserver;
    function setupScrollObserver() {
      if (revealObserver) revealObserver.disconnect();
      const targets = document.querySelectorAll('.reveal-3d');
      if (isReducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-visible'));
        return;
      }
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      targets.forEach(el => revealObserver.observe(el));
    }

    function setup3DTilt() {
      if (isReducedMotion) return;
      document.querySelectorAll('.card-3d').forEach(card => {
        card.onmousemove = (e) => {
          if (isReducedMotion) return;
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const rx = ((y / rect.height) - 0.5) * -8;
          const ry = ((x / rect.width) - 0.5) * 8;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
        };
        card.onmouseleave = () => {
          card.style.transform = '';
        };
      });
    }

    function applyMotionPreference() {
      document.body.classList.toggle('reduced-motion', isReducedMotion);
      if (isReducedMotion) {
        document.querySelectorAll('.card-3d').forEach(c => (c.style.transform = ''));
        document.querySelectorAll('.reveal-3d').forEach(el => el.classList.add('is-visible'));
      } else {
        setup3DTilt();
      }
    }

    // 6. LIGHTBOX MODAL LOGIC
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxStage = document.getElementById('lightboxStage');
    let lightboxZoom = 1;
    const activePointers = new Map();
    let pinchStartDistance = 0;
    let pinchStartZoom = 1;
    let dragStart = null;
    function setLightboxZoom(next) {
      lightboxZoom = Math.min(3, Math.max(1, next));
      lightboxImg.style.width = (lightboxZoom * 100) + '%';
      lightboxImg.style.marginLeft = ((1 - lightboxZoom) * 50) + '%';
      lightboxStage.scrollLeft = 0;
    }
    lightboxStage.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      try { lightboxStage.setPointerCapture(event.pointerId); } catch (_) {}
      if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        pinchStartDistance = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        pinchStartZoom = lightboxZoom;
        dragStart = null;
      } else if (activePointers.size === 1) {
        dragStart = { x: event.clientX, y: event.clientY, top: lightboxStage.scrollTop };
      }
    });
    lightboxStage.addEventListener('pointermove', (event) => {
      if (!activePointers.has(event.pointerId)) return;
      activePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (activePointers.size >= 2 && pinchStartDistance) {
        const pts = [...activePointers.values()];
        const distance = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const previousZoom = lightboxZoom;
        const rect = lightboxStage.getBoundingClientRect();
        const anchorY = (pts[0].y + pts[1].y) / 2 - rect.top;
        const oldScrollTop = lightboxStage.scrollTop;
        setLightboxZoom(pinchStartZoom * distance / pinchStartDistance);
        const zoomRatio = lightboxZoom / previousZoom;
        lightboxStage.scrollTop = (oldScrollTop + anchorY) * zoomRatio - anchorY;
      } else if (dragStart) {
        lightboxStage.scrollLeft = 0;
        lightboxStage.scrollTop = dragStart.top - (event.clientY - dragStart.y);
      }
    });
    function endLightboxPointer(event) {
      activePointers.delete(event.pointerId);
      if (activePointers.size < 2) pinchStartDistance = 0;
      if (!activePointers.size) dragStart = null;
    }
    lightboxStage.addEventListener('pointerup', endLightboxPointer);
    lightboxStage.addEventListener('pointercancel', endLightboxPointer);
    lightboxStage.addEventListener('wheel', (event) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      setLightboxZoom(lightboxZoom + (event.deltaY < 0 ? 0.1 : -0.1));
    }, { passive: false });
    const lightboxFallback = document.getElementById('lightboxFallback');
    const lightboxFallbackText = document.getElementById('lightboxFallbackText');

    function openLightbox(item) {
      currentLightboxStyle = item;
      setLightboxZoom(1);
      lightboxStage.scrollTop = 0;
      lightboxStage.scrollLeft = 0;
      document.getElementById('lightboxTitle').textContent = item.name;
      document.getElementById('lightboxCategory').textContent = item.category;
      document.getElementById('lightboxDesc').textContent = item.desc;
      lightboxFallback.classList.add('hidden');
      lightboxImg.style.display = 'block';
      lightboxImg.src = item.file;
      lightboxImg.alt = item.name;
      lightboxImg.onerror = () => {
        lightboxImg.style.display = 'none';
        lightboxFallback.classList.remove('hidden');
        lightboxFallbackText.textContent = item.name;
      };
      lightboxModal.classList.remove('hidden');
      document.getElementById('closeLightboxBtn').focus();
    }

    function closeLightbox() {
      setLightboxZoom(1);
      lightboxStage.scrollTop = 0;
      lightboxStage.scrollLeft = 0;
      lightboxModal.classList.add('hidden');
    }

    document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
    document.getElementById('lightboxBookBtn').addEventListener('click', () => {
      closeLightbox();
      if (currentLightboxStyle) openBookingModal(`Hairstyle: ${currentLightboxStyle.name}`);
    });
        const flyLogo = document.getElementById('flyLogo');
    const logoSlot = document.getElementById('logoSlot');

    function moveLogo() {
      const p = Math.min(window.scrollY / 250, 1);
      const big = flyLogo.offsetWidth;
      const slot = logoSlot.getBoundingClientRect();
      const startX = 16;
      const startY = document.querySelector('header').offsetHeight + 12;
      const x = startX + (slot.left - startX) * p;
      const y = startY + (slot.top - startY) * p;
      const scale = 1 + (slot.width / big - 1) * p;
      flyLogo.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    }

    window.addEventListener('scroll', moveLogo, { passive: true });
    window.addEventListener('resize', moveLogo);
    moveLogo();

    // 7. BOOKING MODAL & WHATSAPP DUAL-NUMBER LOGIC
    const bookingModal = document.getElementById('bookingModal');
    const bookingForm = document.getElementById('bookingForm');
    const bookingReview = document.getElementById('bookingReview');
    const locationStatus = document.getElementById('locationStatus');
    const shareLocationButton = document.getElementById('shareLocationBtn');
    const bookingServiceInputs = Array.from(document.querySelectorAll('.booking-service-check'));
    const selectedHairstyleField = document.getElementById('selectedHairstyleField');
    const getSelectedBookingServices = () => bookingServiceInputs.filter((input) => input.checked).map((input) => input.value);
    const functionDateInput = document.getElementById('functionDate');
    function updateFunctionDateMinimum() {
      const today = new Date();
      const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
      functionDateInput.min = localToday;
      if (functionDateInput.value && functionDateInput.value < localToday) functionDateInput.value = '';
    }
    updateFunctionDateMinimum();
    functionDateInput.addEventListener('focus', updateFunctionDateMinimum);
const functionDateDisplay = document.getElementById('functionDateDisplay');
function showDate() {
  const v = functionDateInput.value;
  functionDateDisplay.textContent = v ? v.split('-').reverse().join('/') : 'dd/mm/yyyy';
}
['input', 'change', 'focus'].forEach(e => functionDateInput.addEventListener(e, showDate));
bookingForm.addEventListener('reset', () => setTimeout(showDate));
functionDateInput.addEventListener('click', () => {
  try { functionDateInput.showPicker(); } catch (_) {}
});
    const functionTimeInput = document.getElementById('functionTime');
    const functionTimeDisplay = document.getElementById('functionTimeDisplay');
    const timePickerModal = document.getElementById('timePickerModal');
    const timePickerHour = document.getElementById('timePickerHour');
    const timePickerMinute = document.getElementById('timePickerMinute');
    const timePickerDial = document.getElementById('timePickerDial');
    const timePickerHand = document.getElementById('timePickerHand');
    const timePickerError = document.getElementById('timePickerError');
    const timePickerPeriodButtons = Array.from(document.querySelectorAll('[data-time-period]'));
    const timePartButtons = Array.from(document.querySelectorAll('[data-time-part]'));
    let timePickerDraftHour = '05';
    let timePickerDraftMinute = '00';
    let timePickerDraftPeriod = 'AM';
    let timePickerActivePart = 'hour';
    let timeDialPointerId = null;
    let timeDialPartAtPointerDown = 'hour';

    function setTimePickerPart(part) {
      timePickerActivePart = part;
      timePartButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.timePart === part)));
      renderTimeClockFace();
    }

    function updateTimePickerReadout() {
      timePickerHour.textContent = timePickerDraftHour;
      timePickerMinute.textContent = timePickerDraftMinute;
      timePartButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.timePart === timePickerActivePart)));
      timePickerPeriodButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.timePeriod === timePickerDraftPeriod)));
      const activeValue = timePickerActivePart === 'hour' ? timePickerDraftHour : timePickerDraftMinute;
      timePickerDial.querySelectorAll('.time-clock-option').forEach((option) => {
        const selected = option.dataset.timeValue === activeValue;
        option.setAttribute('aria-pressed', String(selected));
      });
      const handAngle = timePickerActivePart === 'hour'
        ? (Number(timePickerDraftHour) % 12) * 30
        : Number(timePickerDraftMinute) * 6;
      timePickerHand.style.transform = `rotate(${handAngle}deg)`;
    }

    function renderTimeClockFace() {
      timePickerDial.querySelectorAll('.time-clock-option').forEach((option) => option.remove());
      const part = timePickerActivePart;
      const values = part === 'hour'
        ? Array.from({ length: 12 }, (_, index) => String(index === 0 ? 12 : index).padStart(2, '0'))
        : Array.from({ length: 12 }, (_, index) => String(index * 5).padStart(2, '0'));
      const selectedValue = part === 'hour' ? timePickerDraftHour : timePickerDraftMinute;
      const selectedIndex = part === 'hour'
        ? (Number(timePickerDraftHour) % 12)
        : Math.round(Number(timePickerDraftMinute) / 5) % 12;
      values.forEach((value, index) => {
        const angle = index * 30 * Math.PI / 180;
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'time-clock-option';
        option.style.left = `${50 + Math.sin(angle) * 40}%`;
        option.style.top = `${50 - Math.cos(angle) * 40}%`;
        option.textContent = value;
        option.dataset.timePart = part;
        option.dataset.timeValue = value;
        option.setAttribute('aria-pressed', String(index === selectedIndex && (part === 'hour' || Number(timePickerDraftMinute) % 5 === 0)));
        option.setAttribute('aria-label', part === 'hour' ? `Select ${Number(value)} o'clock` : `Select minute ${value}`);
        option.addEventListener('click', (event) => {
          if (event.detail > 0) return;
          if (part === 'hour') {
            timePickerDraftHour = value;
            setTimePickerPart('minute');
          } else {
            timePickerDraftMinute = value;
            updateTimePickerReadout();
          }
        });
        timePickerDial.append(option);
      });
      updateTimePickerReadout();
    }

    function updateTimePickerControls() {
      updateTimePickerReadout();
    }

    function chooseTimeFromDialPoint(event, part) {
      const rect = timePickerDial.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 90 + 360) % 360;
      if (part === 'hour') {
        const hourIndex = Math.round(angle / 30) % 12;
        timePickerDraftHour = String(hourIndex || 12).padStart(2, '0');
      } else {
        const minute = Math.round(angle / 6) % 60;
        timePickerDraftMinute = String(minute).padStart(2, '0');
      }
      updateTimePickerReadout();
    }

    timePickerDial.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      timeDialPointerId = event.pointerId;
      timeDialPartAtPointerDown = timePickerActivePart;
      try { timePickerDial.setPointerCapture(event.pointerId); } catch (_) {}
      chooseTimeFromDialPoint(event, timeDialPartAtPointerDown);
    });
    timePickerDial.addEventListener('pointermove', (event) => {
      if (event.pointerId === timeDialPointerId) chooseTimeFromDialPoint(event, timeDialPartAtPointerDown);
    });
    function finishTimeDialPointer(event) {
      if (event.pointerId !== timeDialPointerId) return;
      timeDialPointerId = null;
      if (timeDialPartAtPointerDown === 'hour') setTimePickerPart('minute');
      updateTimePickerControls();
    }
    timePickerDial.addEventListener('pointerup', finishTimeDialPointer);
    timePickerDial.addEventListener('pointercancel', finishTimeDialPointer);

    function normalizeBookingTime(value) {
      const match = String(value || '').trim().match(/^(0?[1-9]|1[0-2]):([0-5]\d)\s*(AM|PM)$/i);
      return match ? `${Number(match[1])}:${match[2]} ${match[3].toUpperCase()}` : '';
    }

    function updateTimePickerPeriodButtons() {
      timePickerPeriodButtons.forEach((button) => {
        const active = button.dataset.timePeriod === timePickerDraftPeriod;
        button.setAttribute('aria-pressed', String(active));
      });
    }

    function openTimePicker() {
      const currentTime = normalizeBookingTime(functionTimeInput.value);
      const match = currentTime.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
      timePickerDraftHour = match ? String(match[1]).padStart(2, '0') : '05';
      timePickerDraftMinute = match ? match[2] : '00';
      timePickerDraftPeriod = match ? match[3] : 'AM';
      timePickerActivePart = 'hour';
      timePickerError.classList.add('hidden');
      renderTimeClockFace();
      timePickerModal.classList.remove('hidden');
    }

    function closeTimePicker() {
      timePickerModal.classList.add('hidden');
    }

    document.getElementById('openTimePickerBtn').addEventListener('click', openTimePicker);
    document.getElementById('cancelTimePickerBtn').addEventListener('click', closeTimePicker);
    timePartButtons.forEach((button) => button.addEventListener('click', () => setTimePickerPart(button.dataset.timePart)));
    timePickerPeriodButtons.forEach((button) => button.addEventListener('click', () => {
      timePickerDraftPeriod = button.dataset.timePeriod;
      updateTimePickerControls();
    }));
    document.getElementById('confirmTimePickerBtn').addEventListener('click', () => {
      const selectedTime = normalizeBookingTime(`${timePickerDraftHour}:${timePickerDraftMinute} ${timePickerDraftPeriod}`);
      if (!selectedTime) {
        timePickerError.classList.remove('hidden');
        return;
      }
      functionTimeInput.value = selectedTime;
      functionTimeDisplay.textContent = selectedTime;
      functionTimeDisplay.classList.remove('text-warmCream/45');
      functionTimeDisplay.classList.add('text-warmCream');
      timePickerError.classList.add('hidden');
      closeTimePicker();
      const timeField = bookingValidationFields.find((field) => field.control.id === 'openTimePickerBtn');
      if (timeField) clearBookingFieldError(timeField);
    });
    const bookingValidationFields = [
      { control: document.getElementById('custName'), error: document.getElementById('custNameError'), isValid: () => !!document.getElementById('custName').value.trim() },
                  { control: bookingServiceInputs[0], controls: bookingServiceInputs, error: document.getElementById('bookingServiceError'), isValid: () => getSelectedBookingServices().length > 0 },
      { control: document.getElementById('functionType'), error: document.getElementById('functionTypeError'), isValid: () => !!document.getElementById('functionType').value },
      { control: functionDateInput, error: document.getElementById('functionDateError'), isValid: () => !!functionDateInput.value && functionDateInput.value >= functionDateInput.min },
      { control: document.getElementById('openTimePickerBtn'), error: document.getElementById('functionTimeError'), isValid: () => !!normalizeBookingTime(functionTimeInput.value) },
      { control: shareLocationButton, error: document.getElementById('locationValidationError'), isValid: () => !!sharedLocationLink }
    ];

    function clearBookingFieldError(field) {
      field.error.classList.add('hidden');
      (field.controls || [field.control]).forEach((control) => control.removeAttribute('aria-invalid'));
    }

    bookingValidationFields.forEach((field) => {
      if (field.controls) {
        field.controls.forEach((control) => ['input', 'change'].forEach((eventName) => control.addEventListener(eventName, () => {
          if (field.isValid()) clearBookingFieldError(field);
        })));
        return;
      }
      if (field.control.tagName === 'BUTTON') return;
      ['input', 'change'].forEach((eventName) => {
        field.control.addEventListener(eventName, () => {
          if (field.isValid()) clearBookingFieldError(field);
        });
      });
    });

    function resetBookingFlow() {
      locationRequestVersion += 1;
      bookingForm.reset();
      closeTimePicker();
      functionTimeInput.value = '';
      functionTimeDisplay.textContent = '--:-- --';
      functionTimeDisplay.classList.add('text-warmCream/45');
      functionTimeDisplay.classList.remove('text-warmCream');
      document.getElementById('selectedService').value = '';
      selectedHairstyleField.classList.add('hidden');
      bookingForm.classList.remove('hidden');
      bookingReview.classList.add('hidden');
      bookingValidationFields.forEach(clearBookingFieldError);
      sharedLocationLink = '';
      shareLocationButton.disabled = false;
      shareLocationButton.removeAttribute('aria-busy');
      shareLocationButton.textContent = '📍 Share Location';shareLocationButton.textContent = '📍 Choose on Map';
clearMapPin();
      locationStatus.textContent = '';
      locationStatus.classList.add('hidden');
    }

    function openBookingModal(serviceName) {
      resetBookingFlow();
      updateFunctionDateMinimum();
      if (serviceName?.startsWith('Hairstyle: ')) {
        document.getElementById('selectedService').value = serviceName.slice('Hairstyle: '.length);
        selectedHairstyleField.classList.remove('hidden');
                bookingServiceInputs.find(i => i.value === 'Hairstyle').checked = true;
      } else if (serviceName) {
        const serviceInput = bookingServiceInputs.find((input) => input.value === serviceName);
        if (serviceInput) serviceInput.checked = true;
      }
      bookingModal.classList.remove('hidden');
      document.getElementById('custName').focus();
    }

    function closeBookingModal() {
      bookingModal.classList.add('hidden');
      resetBookingFlow();
    }

    document.getElementById('closeBookingBtn').addEventListener('click', closeBookingModal);
    document.getElementById('editBookingBtn').addEventListener('click', () => {
      bookingReview.classList.add('hidden');
      bookingForm.classList.remove('hidden');
    });

    
  // Geolocation Handler
const mapSearch = document.getElementById('mapSearch');
const gmap = document.getElementById('gmap');
const okPin = document.getElementById('okPin');
const say = t => { locationStatus.textContent = t; locationStatus.classList.remove('hidden'); };
const DEFAULT_CENTER = '11.73,79.54';
const satellite = (q, z) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=k&z=${z}&output=embed`;

function resetOk() {
  sharedLocationLink = '';
  okPin.textContent = '📍 Pin the Location';
}

function showPlace() {
  mapSearch.blur(); // keyboard close aagum
  const q = mapSearch.value.trim();
  if (!q) return;
  resetOk();
  gmap.src = satellite(q, 17);
  gmap.classList.remove('hidden');
  okPin.classList.remove('hidden');
  say('If the pin is on the correct place, tap Pin the Location.');
}

mapSearch.addEventListener('input', () => {
  resetOk();
  okPin.classList.add('hidden');
});
mapSearch.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); showPlace(); }
});
shareLocationButton.addEventListener('click', showPlace);

okPin.addEventListener('click', () => {
  const q = mapSearch.value.trim();
  if (!q) return say('Please type the hall name.');
  sharedLocationLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  document.getElementById('custAddress').value = q;
  okPin.textContent = '✅ Location Pinned';
  clearBookingFieldError(bookingValidationFields[5]);
  say('Location attached. Search again to change it.');
});

function clearMapPin() {
  mapSearch.value = '';
  resetOk();
  gmap.src = satellite(DEFAULT_CENTER, 14);
  gmap.classList.remove('hidden');
  okPin.classList.add('hidden');
  shareLocationButton.textContent = '🔍';
}

mapSearch.addEventListener('focus', () => {
  if (!navigator.geolocation || mapSearch.value.trim()) return;
  navigator.geolocation.getCurrentPosition(pos => {
    if (mapSearch.value.trim()) return;
    gmap.src = satellite(`${pos.coords.latitude},${pos.coords.longitude}`, 15);
  }, () => say('Location access illa. Hall peyar type panni search pannunga.'), { timeout: 10000 });
});
    // Form Submit -> Review Step
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const services = getSelectedBookingServices();
      const service = services.join(', ');
      const hairstyle = document.getElementById('selectedService').value.trim();
      const funcType = document.getElementById('functionType').value;
      const date = document.getElementById('functionDate').value;
      const displayDate = date ? `${date.slice(8, 10)}-${date.slice(5, 7)}-${date.slice(0, 4)}` : '';
      const time = normalizeBookingTime(functionTimeInput.value);
      const address = document.getElementById('custAddress').value.trim();
            const safe = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

      const invalidFields = bookingValidationFields.filter((field) => {
        const invalid = !field.isValid();
        field.error.classList.toggle('hidden', !invalid);
        (field.controls || [field.control]).forEach((control) => {
          if (invalid) control.setAttribute('aria-invalid', 'true');
          else control.removeAttribute('aria-invalid');
        });
        return invalid;
      });
      if (invalidFields.length) {
        invalidFields[0].control.focus();
        return;
      }

            const messageLines = [
        "*👋 Hi, Sister's அழகு நிலையம்!*",
        '         *Bridal Beauty & Care!*',
        '',
                `*Name:* ${name}`,
        `*Service:* ${service}`,
        `*Selected Hairstyle:* ${hairstyle || '-'}`,
        `*Function Type:* ${funcType}`,
        `*Date:* ${displayDate.replace(/-/g, '/')}`,
        `*Time:* ${time}`,
        `*Address:* ${address || '-'}`,
        `*Location Pin:* ${sharedLocationLink || '-'}`
      ];
      const preparedMessage = encodeURIComponent(messageLines.join('\n'));

      document.getElementById('reviewSummary').innerHTML = `
       <p><span class="text-lightGold">Name:</span> ${safe(name)}</p>
        <p><span class="text-lightGold">Services:</span> ${service}</p>
        ${hairstyle ? `<p><span class="text-lightGold">Hairstyle:</span> ${hairstyle}</p>` : ''}
        <p><span class="text-lightGold">Function:</span> ${funcType}</p>
        <p><span class="text-lightGold">Date &amp; Time:</span> ${displayDate} at ${time}</p>
        <p><span class="text-lightGold">Address:</span> ${safe(address)}</p>
        ${sharedLocationLink ? `<p><span class="text-lightGold">Map Pin:</span> Attached</p>` : ''}
      `;

            document.getElementById('waLink1').href = `https://api.whatsapp.com/send?phone=919710631020&text=${preparedMessage}`;
      document.getElementById('waLink2').href = `https://api.whatsapp.com/send?phone=917339279805&text=${preparedMessage}`;

      bookingForm.classList.add('hidden');
      bookingReview.classList.remove('hidden');
    });

    // 8. AI HAIRSTYLE TRY-ON MODAL LOGIC
    const tryOnModal = document.getElementById('tryOnModal');
    const tryOnNotice = document.getElementById('tryOnNotice');
    const cameraArea = document.getElementById('cameraArea');
    const cameraVideo = document.getElementById('cameraVideo');
    const userPreviewImg = document.getElementById('userPreviewImg');
    const userPreviewPlaceholder = document.getElementById('userPreviewPlaceholder');

    function openTryOnModal(item) {
      currentTryOnStyle = item;
      document.getElementById('tryOnStyleName').textContent = item.name;
      document.getElementById('tryOnRefImg').src = item.file;
      tryOnNotice.classList.add('hidden');
      cameraArea.classList.add('hidden');
      tryOnModal.classList.remove('hidden');
    }

    function stopCamera() {
      if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
        cameraStream = null;
      }
      cameraArea.classList.add('hidden');
    }

    function closeTryOnModal() {
      stopCamera();
      tryOnModal.classList.add('hidden');
    }

    document.getElementById('closeTryOnBtn').addEventListener('click', closeTryOnModal);

    document.getElementById('startCameraBtn').addEventListener('click', async () => {
      tryOnNotice.classList.add('hidden');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        tryOnNotice.textContent = 'Camera access is not available in this browser. Please use Upload Photo instead.';
        tryOnNotice.classList.remove('hidden');
        return;
      }
      try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        cameraVideo.srcObject = cameraStream;
        cameraArea.classList.remove('hidden');
      } catch (err) {
        tryOnNotice.textContent = 'Camera permission was denied. You can upload a photo from your gallery or continue with the original hairstyle reference.';
        tryOnNotice.classList.remove('hidden');
      }
    });

    document.getElementById('stopCameraBtn').addEventListener('click', stopCamera);

    document.getElementById('capturePhotoBtn').addEventListener('click', () => {
      const canvas = document.getElementById('captureCanvas');
      canvas.width = cameraVideo.videoWidth;
      canvas.height = cameraVideo.videoHeight;
      canvas.getContext('2d').drawImage(cameraVideo, 0, 0);
      userPreviewImg.src = canvas.toDataURL('image/png');
      userPreviewImg.classList.remove('hidden');
      userPreviewPlaceholder.classList.add('hidden');
      stopCamera();
      tryOnNotice.textContent = 'AI preview service is not connected yet. Your photo and selected hairstyle are shown for reference; continue to booking when ready.';
      tryOnNotice.classList.remove('hidden');
    });

    document.getElementById('photoUploadInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        userPreviewImg.src = reader.result;
        userPreviewImg.classList.remove('hidden');
        userPreviewPlaceholder.classList.add('hidden');
        tryOnNotice.textContent = 'AI preview service is not connected yet. Your photo and selected hairstyle are shown for reference; continue to booking when ready.';
        tryOnNotice.classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('tryOnContinueBtn').addEventListener('click', () => {
      closeTryOnModal();
      if (currentTryOnStyle) openBookingModal(`Hairstyle: ${currentTryOnStyle.name}`);
    });

    // Global Keyboard Escape Support for Modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!timePickerModal.classList.contains('hidden')) closeTimePicker();
        if (!lightboxModal.classList.contains('hidden')) closeLightbox();
        if (!bookingModal.classList.contains('hidden')) closeBookingModal();
        if (!tryOnModal.classList.contains('hidden')) closeTryOnModal();
      }
    });

    // Keep the try-on backdrop dismissible; the hairstyle lightbox closes only with its X button.
    tryOnModal.addEventListener('click', (e) => {
      if (e.target === tryOnModal) closeTryOnModal();
    });

    // INITIALIZE APP
    renderServices();
    renderFilters();
    renderHairstyles();
    applyMotionPreference();
  