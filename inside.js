// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Subject Data Map for icons and titles
    const subjectMap = {
        'prog-meth': { icon: 'fas fa-laptop-code', title: 'Programming Methodology' },
        'oops': { icon: 'fas fa-cube', title: 'OOPS' },
        'dsa': { icon: 'fas fa-code', title: 'DSA' },
        'java': { icon: 'fab fa-java', title: 'JAVA' },
        'dbms': { icon: 'fas fa-database', title: 'DBMS' },
        'data-mining': { icon: 'fas fa-microchip', title: 'Data Mining' },
        'analytics': { icon: 'fas fa-chart-line', title: 'Analytics' },
        'python': { icon: 'fab fa-python', title: 'Python' },
        'web-dev': { icon: 'fas fa-globe', title: 'Web Development' }
    };

    // --- User-specific LocalStorage Keys ---
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'welcome.html';
        return;
    }
    const avatarKey = `${currentUser}_userAvatar`;
    const pointsKey = `${currentUser}_userTotalPoints`;
    const activitiesKey = `${currentUser}_recentActivities`;
    const favoritesKey = `${currentUser}_userFavorites`;

    // --- Dark Mode Logic ---
    const darkModeSwitch = document.getElementById('dark-mode-switch');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
        if (currentTheme === 'dark' && darkModeSwitch) {
            darkModeSwitch.checked = true;
        }
    }

    // --- Avatar Selection Logic ---
    const avatarOptions = document.querySelectorAll('.avatar-option');
    const avatarElements = document.querySelectorAll('.avatar');

    function updateAvatarDisplay(url) {
        avatarElements.forEach(el => {
            el.style.backgroundImage = `url('${url}')`;
            el.style.backgroundColor = 'transparent';
        });
    }

    // Load saved avatar on startup
    const savedAvatar = localStorage.getItem(avatarKey);
    if (savedAvatar) {
        updateAvatarDisplay(savedAvatar);
        avatarOptions.forEach(opt => {
            if (opt.src === savedAvatar) opt.classList.add('selected');
        });
    }

    avatarOptions.forEach(option => {
        option.addEventListener('click', () => {
            avatarOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            const avatarUrl = option.src;
            localStorage.setItem(avatarKey, avatarUrl);
            updateAvatarDisplay(avatarUrl);
        });
    });

    // --- User Profile & Logout Logic ---
    const userProfile = document.getElementById('user-profile');
    const userNameSpan = userProfile.querySelector('span');

    // Display current user ID from Login
    if (currentUser) {
        userNameSpan.textContent = currentUser;
    }

    // Show Create Quiz button for Teachers
    const userRole = localStorage.getItem('userRole');
    const createQuizBtn = document.querySelector('.create-quiz-btn');
    if (userRole === 'teacher' && createQuizBtn) {
        createQuizBtn.style.display = 'inline-block';

        createQuizBtn.addEventListener('click', () => {
            alert('Create Quiz feature coming soon!');
        });
    }

    // --- Update Points Badge ---
    const pointsBadge = document.querySelector('.points-badge');
    if (pointsBadge) {
        const totalPoints = parseInt(localStorage.getItem(pointsKey)) || 0;
        pointsBadge.innerHTML = `<i class="fas fa-gem"></i> ${totalPoints}`;
    }

    // --- Profile Modal & Logout Logic ---
    const profileModal = document.getElementById('profile-modal');
    const closeProfileModal = document.querySelector('.close-profile-modal');
    const modalLogoutBtn = document.getElementById('modal-logout-btn');
    const bottomNavUser = document.querySelector('.bottom-nav .fa-user');

    function openProfile() {
        const activities = JSON.parse(localStorage.getItem(activitiesKey)) || [];
        const totalQuizzes = activities.length;
        let totalScorePercent = 0;

        // Generate Chart
        const chartContainer = document.getElementById('chart-container');
        chartContainer.innerHTML = '';

        if (activities.length === 0) {
            chartContainer.innerHTML = '<p style="width:100%; text-align:center; color:var(--text-light); font-size:0.8rem;">No data available</p>';
        } else {
            // Show last 7 activities reversed (oldest to newest for chart)
            const chartData = activities.slice(0, 7).reverse();
            chartData.forEach(act => {
                const percent = (act.score / act.total) * 100;
                const bar = document.createElement('div');
                bar.className = 'chart-bar';
                bar.style.height = `${Math.max(percent, 5)}%`; // Min height 5% for visibility
                bar.title = `${act.subject}: ${Math.round(percent)}%`;
                chartContainer.appendChild(bar);
            });

            // Calculate Average
            activities.forEach(act => {
                totalScorePercent += (act.score / act.total) * 100;
            });
        }

        const avgScore = totalQuizzes > 0 ? Math.round(totalScorePercent / totalQuizzes) : 0;

        document.getElementById('total-quizzes').textContent = totalQuizzes;
        document.getElementById('average-score').textContent = `${avgScore}%`;

        // Subject-wise Performance Logic
        const subjectStatsContainer = document.getElementById('subject-stats-container');
        if (subjectStatsContainer) {
            subjectStatsContainer.innerHTML = '';
            const subjectStats = {};

            activities.forEach(act => {
                if (!subjectStats[act.subject]) {
                    subjectStats[act.subject] = { score: 0, total: 0 };
                }
                subjectStats[act.subject].score += act.score;
                subjectStats[act.subject].total += act.total;
            });

            if (Object.keys(subjectStats).length === 0) {
                subjectStatsContainer.innerHTML = '<p style="text-align:center; color:var(--text-light); font-size:0.8rem;">No data available</p>';
            } else {
                for (const [subject, data] of Object.entries(subjectStats)) {
                    const percent = Math.round((data.score / data.total) * 100);
                    const formattedSubject = subject.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

                    const div = document.createElement('div');
                    div.className = 'subject-stat-item';
                    div.innerHTML = `
                        <span style="text-transform: capitalize; color: var(--text-dark);">${formattedSubject}</span>
                        <span style="font-weight: bold; color: var(--primary-blue);">${percent}%</span>
                    `;
                    subjectStatsContainer.appendChild(div);
                }
            }
        }

        if (profileModal) profileModal.style.display = 'flex';
    }

    // Attach Open Profile to Header Icon
    userProfile.addEventListener('click', openProfile);

    // Attach Open Profile to Bottom Nav User Icon
    if (bottomNavUser) {
        bottomNavUser.addEventListener('click', openProfile);
    }

    // Close Profile Modal
    if (closeProfileModal && profileModal) {
        closeProfileModal.addEventListener('click', () => {
            profileModal.style.display = 'none';
        });
    }

    // Logout Action inside Modal
    if (modalLogoutBtn) {
        modalLogoutBtn.addEventListener('click', () => {
            if (confirm('Do you want to logout?')) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('currentUserId');
                localStorage.removeItem('userRole');
                window.location.href = 'index.html';
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target == profileModal) {
            profileModal.style.display = "none";
        }
    });

    // --- Sidebar Logic ---
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const closeSidebar = document.getElementById('close-sidebar');
    const sidebarUserName = document.getElementById('sidebar-user-name');
    const sidebarLogout = document.getElementById('sidebar-logout');

    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            if (sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            } else {
                setTimeout(() => {
                    sidebar.classList.add('active');
                }, 350);
            }
        });

        // Close sidebar when clicking outside
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        });
    }

    if (closeSidebar && sidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });

        // Close sidebar when clicking a link (Mobile UX)
        const sidebarLinks = sidebar.querySelectorAll('.sidebar-list a');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                sidebar.classList.remove('active');
            });
        });
    }

    if (currentUser && sidebarUserName) {
        sidebarUserName.textContent = currentUser;
    }

    if (sidebarLogout) {
        sidebarLogout.addEventListener('click', () => {
            if (confirm('Do you want to logout?')) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('currentUserId');
                localStorage.removeItem('userRole');
                window.location.href = 'index.html';
            }
        });
    }

    if (darkModeSwitch) {
        darkModeSwitch.addEventListener('change', function (e) {
            if (e.target.checked) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // --- Search Functionality ---
    const searchInput = document.querySelector('.search-bar input');
    const categoryItems = document.querySelectorAll('.cat-item');

    if (searchInput) {
        // Add event listener for input changes in the search bar
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();

            // Loop through all category items and hide/show based on search term
            categoryItems.forEach(item => {
                const text = item.querySelector('span').textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }

    // --- Bottom Navigation Active State ---
    const navItems = document.querySelectorAll('.bottom-nav i');
    const bottomNavHome = document.querySelector('.bottom-nav .fa-home');

    function setActiveNav(target) {
        navItems.forEach(nav => nav.classList.remove('active'));
        if (target) target.classList.add('active');
    }

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            setActiveNav(item);
        });
    });

    if (bottomNavHome) {
        bottomNavHome.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Render Recent Activity from LocalStorage ---
    const activityList = document.querySelector('.activity-list');
    const recentActivities = JSON.parse(localStorage.getItem(activitiesKey)) || [];

    if (recentActivities.length > 0) {
        activityList.innerHTML = ''; // Clear placeholder

        recentActivities.forEach(act => {
            const info = subjectMap[act.subject] || { icon: 'fas fa-question', title: act.subject };
            const rawPercent = Math.round((act.score / act.total) * 100);
            const clampedPercent = Math.max(0, Math.min(100, rawPercent));

            const card = document.createElement('div');
            card.className = 'activity-card';
            card.innerHTML = `
                <div class="subject-icon"><i class="${info.icon}"></i></div>
                <div class="subject-info">
                    <h4>${info.title}</h4>
                    <p>Score: ${act.score}/${act.total}</p>
                </div>
                <div class="progress-circle" style="background: conic-gradient(var(--primary-blue) ${clampedPercent}%, #eee 0%); border: none;">
                    <div style="background: var(--card-bg); color: var(--text-dark); width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                        <span style="font-size: 0.6rem;">${rawPercent}%</span>
                    </div>
                </div>
            `;
            activityList.appendChild(card);
        });
    } else {
        activityList.innerHTML = '<p style="color: var(--text-light); text-align: center; width: 100%;">No quizzes taken yet.</p>';
    }

    // --- Play Now Modal Logic ---
    const playBtn = document.querySelector('.play-btn');
    const modal = document.getElementById('subject-modal');
    const closeModal = document.querySelector('.close-modal');

    if (playBtn && modal) {
        playBtn.addEventListener('click', () => {
            modal.style.display = "flex";
        });
    }

    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = "none";
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });

    // --- Time Selection Logic ---
    const timeModal = document.getElementById('time-modal');
    const closeTimeModal = document.querySelector('.close-time-modal');
    const timeBtns = document.querySelectorAll('.time-btn');
    const subjectItems = document.querySelectorAll('.modal-item');
    let selectedSubject = '';

    // Handle Subject Selection from Modal
    subjectItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default if it's an anchor (though we changed to div)
            selectedSubject = item.dataset.subject;
            if (modal) modal.style.display = "none"; // Close subject modal
            if (timeModal) timeModal.style.display = "flex"; // Open time modal
        });
    });

    // Handle Subject Selection from Sidebar & Categories (Intercept Links)
    const allSubjectLinks = document.querySelectorAll('a[href^="quiz.html"]');
    allSubjectLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            const urlParams = new URLSearchParams(href.split('?')[1]);
            selectedSubject = urlParams.get('subject');

            // Close sidebar if open
            const sidebar = document.getElementById('sidebar');
            if (sidebar) sidebar.classList.remove('active');

            if (timeModal) timeModal.style.display = "flex";
        });
    });

    // Handle Time Selection
    timeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const time = btn.getAttribute('data-time');
            if (selectedSubject && time) {
                window.location.href = `quiz.html?subject=${selectedSubject}&time=${time}`;
            }
        });
    });

    // Close Time Modal
    if (closeTimeModal && timeModal) {
        closeTimeModal.addEventListener('click', () => {
            timeModal.style.display = "none";
        });
        window.addEventListener('click', (e) => {
            if (e.target == timeModal) {
                timeModal.style.display = "none";
            }
        });
    }

    // --- Favorites Logic ---
    const favBtn = document.getElementById('fav-btn');
    const favModal = document.getElementById('favorites-modal');
    const closeFavModal = document.querySelector('.close-fav-modal');
    const addFavBtn = document.getElementById('add-fav-btn');
    const favSelectionView = document.getElementById('fav-selection-view');
    const favSelectionGrid = document.getElementById('fav-selection-grid');
    const doneFavBtn = document.getElementById('done-fav-btn');
    const favoritesList = document.getElementById('favorites-list');

    function renderFavorites() {
        const favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];
        favoritesList.innerHTML = '';

        if (favorites.length === 0) {
            favoritesList.innerHTML = '<p style="text-align:center; color:var(--text-light);">No favorites added yet.</p>';
        } else {
            favorites.forEach(subjectKey => {
                const info = subjectMap[subjectKey];
                if (info) {
                    const div = document.createElement('div');
                    div.className = 'fav-item';
                    div.innerHTML = `
                        <div class="fav-item-info">
                            <i class="${info.icon}" style="color: var(--primary-blue);"></i>
                            <span>${info.title}</span>
                        </div>
                        <a href="quiz.html?subject=${subjectKey}" class="fav-play-link" data-subject="${subjectKey}" style="color: var(--primary-blue); text-decoration: none; font-size: 0.9rem; font-weight: 600;">Play</a>
                    `;
                    div.querySelector('.fav-play-link').addEventListener('click', (e) => {
                        e.preventDefault();
                        selectedSubject = subjectKey;
                        if (favModal) favModal.style.display = 'none';
                        if (timeModal) timeModal.style.display = 'flex';
                    });
                    favoritesList.appendChild(div);
                }
            });
        }
    }

    function renderSelectionGrid() {
        const favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];
        favSelectionGrid.innerHTML = '';

        for (const [key, info] of Object.entries(subjectMap)) {
            const div = document.createElement('div');
            div.className = `fav-select-item ${favorites.includes(key) ? 'selected' : ''}`;
            div.innerHTML = `<i class="${info.icon}"></i><span>${info.title}</span>`;

            div.addEventListener('click', () => {
                let currentFavs = JSON.parse(localStorage.getItem(favoritesKey)) || [];
                if (currentFavs.includes(key)) {
                    currentFavs = currentFavs.filter(k => k !== key);
                    div.classList.remove('selected');
                } else {
                    currentFavs.push(key);
                    div.classList.add('selected');
                }
                localStorage.setItem(favoritesKey, JSON.stringify(currentFavs));
            });
            favSelectionGrid.appendChild(div);
        }
    }

    if (favBtn && favModal) {
        favBtn.addEventListener('click', () => {
            renderFavorites();
            favSelectionView.style.display = 'none';
            addFavBtn.style.display = 'flex';
            favModal.style.display = 'flex';
        });

        addFavBtn.addEventListener('click', () => {
            renderSelectionGrid();
            addFavBtn.style.display = 'none';
            favSelectionView.style.display = 'block';
        });

        doneFavBtn.addEventListener('click', () => {
            renderFavorites();
            favSelectionView.style.display = 'none';
            addFavBtn.style.display = 'flex';
        });

        if (closeFavModal) {
            closeFavModal.addEventListener('click', () => {
                favModal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target == favModal) {
                favModal.style.display = "none";
            }
        });
    }
});