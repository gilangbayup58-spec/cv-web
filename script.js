// ============================================
// PORTFOLIO SCRIPT - Abay Fullstack Developer
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavigation();
    initProfileUpload();
    initGallery();
    initExperienceSystem();
    initScrollAnimations();
    initStatCounter();
    initCursorGlow();
    initContactForm();
    initSkillBars();
});

// ============================================
// PARTICLE SYSTEM
// ============================================
function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${8 + Math.random() * 12}s`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.width = `${2 + Math.random() * 3}px`;
        particle.style.height = particle.style.width;

        // Randomize particle colors
        const colors = ['var(--accent-primary)', 'var(--accent-secondary)', '#74b9ff', '#fd79a8'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);
    }
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveLink();
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                links.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }
}

// ============================================
// PROFILE PHOTO UPLOAD
// ============================================
function initProfileUpload() {
    const profileImage = document.getElementById('profileImage');
    const profileUpload = document.getElementById('profileUpload');
    const profileImg = document.getElementById('profileImg');
    const profilePlaceholder = document.getElementById('profilePlaceholder');

    // Load saved profile
    const savedProfile = localStorage.getItem('portfolioProfilePhoto');
    if (savedProfile) {
        profileImg.src = savedProfile;
        profileImg.style.display = 'block';
        profilePlaceholder.style.display = 'none';
    }

    profileImage.addEventListener('click', () => {
        profileUpload.click();
    });

    profileUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                showToast('Ukuran file terlalu besar! Maksimal 5MB.');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                profileImg.src = event.target.result;
                profileImg.style.display = 'block';
                profilePlaceholder.style.display = 'none';

                // Save to localStorage
                localStorage.setItem('portfolioProfilePhoto', event.target.result);
                showToast('Foto profil berhasil diupload! ✨');
            };
            reader.readAsDataURL(file);
        }
    });
}

// ============================================
// GALLERY SYSTEM
// ============================================
function initGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    const galleryInput = document.getElementById('galleryInput');
    const uploadBtn = document.getElementById('uploadGalleryBtn');
    const uploadArea = document.getElementById('galleryUploadArea');

    let defaultPhotos = [
        { id: 1, src: 'img/kerja 1.jpg', caption: 'Maintenance Mesin Dipping Solder', date: 'Proses perawatan dan pengecekan mesin produksi' },
        { id: 2, src: 'img/kerja 3.jpg', caption: 'Troubleshooting & QC', date: 'Memastikan kualitas hasil operasional dan soldering' }
    ];
    let galleryPhotos = JSON.parse(localStorage.getItem('portfolioGallery'));
    if (!galleryPhotos || galleryPhotos.length === 0) {
        galleryPhotos = defaultPhotos;
    }
    let currentLightboxIndex = 0;

    renderGallery();

    uploadBtn.addEventListener('click', () => {
        galleryInput.click();
    });

    // Drag & drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--accent-primary)';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = '';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = '';
        const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
        handleGalleryFiles(files);
    });

    galleryInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        handleGalleryFiles(files);
        galleryInput.value = '';
    });

    function handleGalleryFiles(files) {
        const remaining = 5 - galleryPhotos.length;
        if (remaining <= 0) {
            showToast('Maksimal 5 foto! Hapus foto lama untuk menambah yang baru.');
            return;
        }

        const filesToProcess = files.slice(0, remaining);
        let processed = 0;

        filesToProcess.forEach((file, index) => {
            if (file.size > 5 * 1024 * 1024) {
                showToast(`File ${file.name} terlalu besar! Maksimal 5MB.`);
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                galleryPhotos.push({
                    id: Date.now() + index,
                    src: event.target.result,
                    caption: `Pengalaman Kerja ${galleryPhotos.length + 1}`,
                    date: new Date().toLocaleDateString('id-ID')
                });

                processed++;
                if (processed === filesToProcess.length) {
                    saveGallery();
                    renderGallery();
                    showToast(`${processed} foto berhasil diupload! 📸`);
                }
            };
            reader.readAsDataURL(file);
        });
    }

    function renderGallery() {
        galleryGrid.innerHTML = '';

        galleryPhotos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.classList.add('gallery-item');
            item.innerHTML = `
                <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
                <div class="gallery-overlay">
                    <span class="gallery-label">${photo.caption}</span>
                    <span class="gallery-sublabel">${photo.date}</span>
                </div>
                <button class="gallery-delete" data-id="${photo.id}" title="Hapus foto">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            `;

            // Click to open lightbox
            item.querySelector('img').addEventListener('click', () => {
                openLightbox(index);
            });

            // Delete button
            item.querySelector('.gallery-delete').addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(e.currentTarget.dataset.id);
                galleryPhotos = galleryPhotos.filter(p => p.id !== id);
                saveGallery();
                renderGallery();
                showToast('Foto berhasil dihapus!');
            });

            galleryGrid.appendChild(item);
        });

        // Update upload button visibility
        if (galleryPhotos.length >= 5) {
            uploadArea.style.display = 'none';
        } else {
            uploadArea.style.display = 'block';
            uploadBtn.querySelector('span').textContent = `Upload Foto Pengalaman Kerja (${galleryPhotos.length}/5)`;
        }
    }

    function saveGallery() {
        try {
            localStorage.setItem('portfolioGallery', JSON.stringify(galleryPhotos));
        } catch (e) {
            showToast('Penyimpanan penuh! Coba hapus beberapa foto.');
        }
    }

    // Lightbox
    function openLightbox(index) {
        currentLightboxIndex = index;
        const lightbox = document.getElementById('lightbox');
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        const photo = galleryPhotos[currentLightboxIndex];
        document.getElementById('lightboxImg').src = photo.src;
        document.getElementById('lightboxCaption').textContent = photo.caption;
        document.getElementById('lightboxCounter').textContent = `${currentLightboxIndex + 1} / ${galleryPhotos.length}`;
    }

    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeLightbox();
    });

    document.getElementById('lightboxPrev').addEventListener('click', () => {
        currentLightboxIndex = (currentLightboxIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
        updateLightbox();
    });

    document.getElementById('lightboxNext').addEventListener('click', () => {
        currentLightboxIndex = (currentLightboxIndex + 1) % galleryPhotos.length;
        updateLightbox();
    });

    function closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
        document.body.style.overflow = '';
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') {
            currentLightboxIndex = (currentLightboxIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
            updateLightbox();
        }
        if (e.key === 'ArrowRight') {
            currentLightboxIndex = (currentLightboxIndex + 1) % galleryPhotos.length;
            updateLightbox();
        }
    });
}

// ============================================
// EXPERIENCE SYSTEM (ADD/EDIT/DELETE)
// ============================================
function initExperienceSystem() {
    const addBtn = document.getElementById('addExperienceBtn');
    const modal = document.getElementById('experienceModal');
    const modalClose = document.getElementById('modalClose');
    const form = document.getElementById('experienceForm');
    const timeline = document.getElementById('timeline');

    // Load saved experiences
    let savedExperiences = JSON.parse(localStorage.getItem('portfolioExperiences') || '[]');

    // Render saved experiences
    savedExperiences.forEach(exp => addExperienceToTimeline(exp));

    addBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        form.reset();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const experience = {
            id: Date.now(),
            period: document.getElementById('expPeriod').value,
            title: document.getElementById('expTitle').value,
            company: document.getElementById('expCompany').value,
            description: document.getElementById('expDesc').value,
            tags: document.getElementById('expTags').value.split(',').map(t => t.trim()).filter(t => t)
        };

        // Save to localStorage
        savedExperiences.push(experience);
        localStorage.setItem('portfolioExperiences', JSON.stringify(savedExperiences));

        // Add to timeline
        addExperienceToTimeline(experience, true);

        closeModal();
        showToast('Pengalaman kerja berhasil ditambahkan! 🎉');
    });

    function addExperienceToTimeline(exp, animate = false) {
        const item = document.createElement('div');
        item.classList.add('timeline-item');
        if (!animate) item.classList.add('visible');
        item.dataset.id = exp.id;

        const tagsHTML = exp.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        item.innerHTML = `
            <div class="timeline-marker">
                <div class="marker-dot"></div>
            </div>
            <div class="timeline-content">
                <div class="timeline-badge">${exp.period}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <h4 class="timeline-company">🏢 ${exp.company}</h4>
                <p class="timeline-desc">${exp.description}</p>
                <div class="timeline-tags">${tagsHTML}</div>
                <button class="timeline-delete" data-id="${exp.id}" title="Hapus pengalaman" style="
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    width: 28px;
                    height: 28px;
                    border-radius: 50%;
                    background: rgba(255,118,117,0.15);
                    color: var(--danger);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    opacity: 0;
                    transition: all 0.3s;
                    border: none;
                    cursor: pointer;
                ">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                </button>
            </div>
        `;

        // Make delete button visible on hover
        const content = item.querySelector('.timeline-content');
        const deleteBtn = item.querySelector('.timeline-delete');
        content.style.position = 'relative';

        content.addEventListener('mouseenter', () => {
            deleteBtn.style.opacity = '1';
        });
        content.addEventListener('mouseleave', () => {
            deleteBtn.style.opacity = '0';
        });

        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(e.currentTarget.dataset.id);
            savedExperiences = savedExperiences.filter(exp => exp.id !== id);
            localStorage.setItem('portfolioExperiences', JSON.stringify(savedExperiences));
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            setTimeout(() => item.remove(), 400);
            showToast('Pengalaman kerja berhasil dihapus!');
        });

        // Add to timeline
        timeline.appendChild(item);

        if (animate) {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    item.classList.add('visible');
                });
            });
        }
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.section-header, .about-text, .about-visual, .skill-category, .timeline-item, .contact-info, .contact-form-wrapper'
    );

    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// STAT COUNTER ANIMATION
// ============================================
function initStatCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.dataset.count);
                    animateCounter(stat, target);
                });
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));

    function animateCounter(element, target) {
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// ============================================
// SKILL BARS ANIMATION
// ============================================
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.dataset.level;
                const progress = entry.target.querySelector('.skill-progress');
                progress.style.width = `${level}%`;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillItems.forEach(item => observer.observe(item));
}

// ============================================
// CURSOR GLOW
// ============================================
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');

    // Only on desktop
    if (window.matchMedia('(max-width: 768px)').matches) {
        glow.style.display = 'none';
        return;
    }

    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            glow.style.left = `${e.clientX}px`;
            glow.style.top = `${e.clientY}px`;
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;

        // Simulate sending
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span>Mengirim...</span>';
        btn.disabled = true;

        setTimeout(() => {
            showToast(`Pesan dari ${name} berhasil dikirim! 📨`);
            form.reset();
            btn.innerHTML = originalHTML;
            btn.disabled = false;
        }, 1500);
    });
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
