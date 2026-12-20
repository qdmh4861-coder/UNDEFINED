
const pages = document.querySelectorAll('.page');
const pageButtons = document.querySelectorAll('[data-page]');
const navButtons = document.querySelectorAll('.gnb button');

const menuBtn = document.querySelector('.menu-btn');
const menuPanel = document.querySelector('.menu-panel');
const closeBtn = document.querySelector('.close-btn');

function closeMenu() {
    menuPanel.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
}

function showPage(pageId) {
    if (!document.getElementById(pageId)) {
        pageId = 'home';
    }

    pages.forEach(page => {
        page.classList.toggle('active', page.id === pageId);
    });

    navButtons.forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.page === pageId
        );
    });

    closeMenu();

    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });
}

pageButtons.forEach(button => {
    button.addEventListener('click', () => {
        const pageId = button.dataset.page;
        window.location.hash = pageId;
        showPage(pageId);
    });
});

menuBtn.addEventListener('click', () => {
    menuPanel.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
});

closeBtn.addEventListener('click', closeMenu);

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeMenu();
    }
});

window.addEventListener('hashchange', () => {
    showPage(window.location.hash.slice(1) || 'home');
});

showPage(window.location.hash.slice(1) || 'home');

// 전시 영상 재생 기능
const videoModal = document.querySelector('#videoModal');
const exhibitionVideo = document.querySelector('#exhibitionVideo');
const videoPlayBtn = document.querySelector('.video-play-btn');
const videoClose = document.querySelector('.video-close');

// 영상 팝업 열기
videoPlayBtn.addEventListener('click', () => {
    videoModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    exhibitionVideo.currentTime = 0;
    exhibitionVideo.play().catch(() => {});
});

// 영상 팝업 닫기
function closeVideo() {
    exhibitionVideo.pause();
    videoModal.classList.remove('open');
    document.body.style.overflow = '';
}

videoClose.addEventListener('click', closeVideo);

// 팝업 바깥쪽 클릭 시 닫기
videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideo();
    }
});

// ESC 키로 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeVideo();
    }
});
