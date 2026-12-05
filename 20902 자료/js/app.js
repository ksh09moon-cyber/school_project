(() => {
    if (window.location.protocol === 'file:') document.getElementById('auth-file-warning')?.classList.remove('hidden');
document.getElementById('item-image-file').addEventListener('change', (e) => {
            const display = document.getElementById('file-name-display');
            if (e.target.files && e.target.files.length > 0) {
                display.innerText = e.target.files[0].name;
                display.classList.add('text-indigo-600');
            } else {
                display.innerText = window.closetText?.('선택된 파일 없음') || '선택된 파일 없음';
                display.classList.remove('text-indigo-600');
            }
        });

window.addEventListener('DOMContentLoaded', async () => {
            const loadingScreen = document.getElementById('login-loading-screen');
            const loadingArt = document.getElementById('login-loading-art');
            const closetIllustration = document.querySelector('.closet-art .closet-illustration');
            if (loadingArt && closetIllustration) loadingArt.append(closetIllustration.cloneNode(true));
            const showLoginLoading = () => loadingScreen?.classList.remove('hidden');
            const hideLoginLoading = () => loadingScreen?.classList.add('hidden');
            const exitButton = document.getElementById('btn-exit');
            const userTitle = document.getElementById('user-title');
            const headerTitle = userTitle?.parentElement;
            const headerSubtitle = headerTitle?.querySelector('p');
            if (exitButton && userTitle && headerTitle && headerSubtitle) {
                const titleContent = document.createElement('div');
                titleContent.className = 'min-w-0';
                titleContent.append(userTitle, headerSubtitle);
                headerTitle.className = 'flex min-w-0 items-center gap-2';
                exitButton.className = 'flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-xs text-slate-500 transition hover:bg-slate-100';
                headerTitle.replaceChildren(exitButton, titleContent);
            }
            const tourSteps = [
                { target: '#view-closet h2', activateSelector: '.nav-tab[data-target="view-closet"]', title: '\uC637\uC7A5 \uAD00\uB9AC', description: '\uCD94\uAC00\uD55C \uC637\uC744 \uCE74\uD14C\uACE0\uB9AC\uBCC4\uB85C \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uACE0 \uAD00\uB9AC\uD574\uC694.' },
                { target: '#btn-add', title: '\uC637 \uCD94\uAC00\uD558\uAE30', description: '\uC637 \uC774\uB984\uC774\uB098 \uC0AC\uC9C4\uC744 \uB4F1\uB85D\uD558\uBA74 \uC637\uC7A5\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4.' },
                { target: '.nav-tab[data-target="view-rate"]', activate: true, title: '\uCF54\uB514 \uD3C9\uAC00', description: '\uC0C1\uC758\uC640 \uD558\uC758\uB97C \uACE8\uB77C \uC624\uB298\uC758 \uCF54\uB514\uB97C \uD3C9\uAC00\uD574 \uBCF4\uC138\uC694.' },
                { target: '.nav-tab[data-target="view-rec"]', activate: true, title: '\uCF54\uB514 \uCD94\uCC9C', description: '\uB0A0\uC528\uC640 \uC57D\uC18D\uC744 \uC785\uB825\uD558\uBA74 \uC637\uC7A5\uC5D0 \uC788\uB294 \uC544\uC774\uD15C\uC73C\uB85C \uCF54\uB514\uB97C \uCD94\uCC9C\uD574\uC694.' },
                { target: '#btn-settings', title: '\uC124\uC815', description: '\uD654\uBA74 \uD06C\uAE30\uC640 \uB2E4\uD06C\uBAA8\uB4DC\uB97C \uC870\uC808\uD558\uACE0, \uC5EC\uAE30\uC11C \uB85C\uADF8\uC544\uC6C3\uD560 \uC218 \uC788\uC5B4\uC694.' }
            ];
            const tour = document.getElementById('feature-tour');
            const focus = document.getElementById('tour-focus');
            const card = document.getElementById('tour-card');
            const getTourDoneKey = () => `closet_tour_done_${ClosetState.authUser?.uid || ClosetState.getUserKey()}`;
            let tourIndex = 0;
            let activeTour = false;
            const applyTourText = () => {
                const step = tourSteps[tourIndex];
                if (!step) return;
                document.getElementById('tour-title').textContent = window.closetText?.(step.title) || step.title;
                document.getElementById('tour-description').textContent = window.closetText?.(step.description) || step.description;
            };
            window.applyClosetTourLanguage = applyTourText;
            const finishTour = (completed = false) => {
                activeTour = false;
                tour.classList.add('hidden');
                localStorage.setItem(getTourDoneKey(), 'yes');
                document.querySelector('.nav-tab[data-target="view-closet"]')?.click();
                if (completed) ClosetUI.showMessage('\uADF8\uB7FC \uC2A4\uD0C0\uC77C\uC744 \uC798 \uC9DC\uBCF4\uC138\uC694', 'success');
            };
            const positionTour = () => {
                if (!activeTour) return;
                const target = document.querySelector(tourSteps[tourIndex].target);
                if (!target) return;
                const rect = target.getBoundingClientRect();
                const pad = 6;
                focus.style.left = `${Math.max(4, rect.left - pad)}px`;
                focus.style.top = `${Math.max(4, rect.top - pad)}px`;
                focus.style.width = `${Math.min(window.innerWidth - 8, rect.width + pad * 2)}px`;
                focus.style.height = `${Math.min(window.innerHeight - 8, rect.height + pad * 2)}px`;
                const cardWidth = Math.min(340, window.innerWidth - 32);
                card.style.width = `${cardWidth}px`;
                const cardHeight = card.offsetHeight;
                const left = Math.min(window.innerWidth - cardWidth - 16, Math.max(16, rect.left + rect.width / 2 - cardWidth / 2));
                const below = rect.bottom + cardHeight + 24 < window.innerHeight;
                card.style.left = `${left}px`;
                card.style.top = `${below ? rect.bottom + 18 : Math.max(16, rect.top - cardHeight - 18)}px`;
            };
            const showTourStep = () => {
                const step = tourSteps[tourIndex];
                if (step.activateSelector) document.querySelector(step.activateSelector)?.click();
                if (step.activate) document.querySelector(step.target)?.click();
                applyTourText();
                document.getElementById('tour-step-count').textContent = `${tourIndex + 1} / ${tourSteps.length}`;
                document.getElementById('tour-prev').classList.toggle('hidden', tourIndex === 0);
                document.getElementById('tour-next').textContent = window.closetText?.(tourIndex === tourSteps.length - 1 ? '\uC644\uB8CC' : '\uB2E4\uC74C') || (tourIndex === tourSteps.length - 1 ? '\uC644\uB8CC' : '\uB2E4\uC74C');
                requestAnimationFrame(positionTour);
            };
            const startTour = (force = false) => {
                if (activeTour) return;
                if (!force && localStorage.getItem(getTourDoneKey()) === 'yes') return;
                if (!document.getElementById('main-screen') || document.getElementById('main-screen').classList.contains('hidden')) return;
                tourIndex = 0;
                activeTour = true;
                tour.classList.remove('hidden');
                showTourStep();
            };
            document.getElementById('tour-next').addEventListener('click', () => {
                if (tourIndex >= tourSteps.length - 1) return finishTour(true);
                tourIndex += 1;
                showTourStep();
            });
            document.getElementById('tour-prev').addEventListener('click', () => {
                if (tourIndex <= 0) return;
                tourIndex -= 1;
                showTourStep();
            });
            document.getElementById('tour-skip').addEventListener('click', () => finishTour(false));
            window.addEventListener('resize', positionTour);
            document.querySelector('main')?.addEventListener('scroll', positionTour, { passive: true });
            document.getElementById('btn-replay-tour').addEventListener('click', () => {
                document.getElementById('modal-settings').classList.add('hidden');
                startTour(true);
            });
            const scaleInput = document.getElementById('ui-scale');
            const scaleValue = document.getElementById('ui-scale-value');
            const applyScale = (value) => {
                const scale = Math.min(120, Math.max(80, Number(value) || 100));
                document.documentElement.style.setProperty('--ui-scale', `${scale / 100}`);
                scaleInput.value = scale;
                scaleValue.textContent = `${scale}%`;
                localStorage.setItem('closet_ui_scale', String(scale));
            };
            applyScale(localStorage.getItem('closet_ui_scale') || 100);
            const openSettings = showAccountOptions => {
                document.getElementById('btn-replay-tour').classList.toggle('hidden', !showAccountOptions);
                document.getElementById('btn-logout').classList.toggle('hidden', !showAccountOptions);
                document.getElementById('modal-settings').classList.remove('hidden');
            };
            document.getElementById('btn-settings').addEventListener('click', () => openSettings(true));
            document.getElementById('btn-auth-settings').addEventListener('click', () => openSettings(false));
            document.getElementById('btn-close-settings').addEventListener('click', () => document.getElementById('modal-settings').classList.add('hidden'));
            document.getElementById('modal-settings').addEventListener('click', (event) => {
                if (event.target.id === 'modal-settings') event.currentTarget.classList.add('hidden');
            });
            scaleInput.addEventListener('input', (event) => applyScale(event.target.value));
            const darkToggle = document.getElementById('btn-toggle-dark');
            const applyDarkMode = (enabled) => {
                document.body.classList.toggle('dark-mode', enabled);
                darkToggle.setAttribute('aria-pressed', String(enabled));
                darkToggle.textContent = window.closetText?.(enabled ? '켜짐' : '끔') || (enabled ? '켜짐' : '끔');
                localStorage.setItem('closet_dark_mode', enabled ? 'on' : 'off');
                if (enabled) {
                    const activeView = document.querySelector('.tab-content:not(.hidden)')?.id;
                    if (activeView === 'view-closet') ClosetView.renderCloset();
                    if (activeView === 'view-rate') ClosetView.renderRateList();
                }
            };
            applyDarkMode(false);
            darkToggle.addEventListener('click', () => applyDarkMode(!document.body.classList.contains('dark-mode')));
            ClosetState.authUser = await ClosetState.authReady;
            const onboarding = document.getElementById('onboarding-screen');
            const slides = [...document.querySelectorAll('.onboarding-slide')];
            const dots = [...document.querySelectorAll('.onboarding-dot')];
            const rememberLoginInput = document.getElementById('remember-login');
            rememberLoginInput.checked = localStorage.getItem('closet_auto_login') !== 'off';
            rememberLoginInput.addEventListener('change', () => localStorage.setItem('closet_auto_login', rememberLoginInput.checked ? 'on' : 'off'));
            if (ClosetState.authUser) {
                await ClosetState.loadUserData();
                onboarding.classList.add('hidden');
                ClosetView.showMainScreen();
                setTimeout(startTour, 350);
            }
            let onboardingIndex = 0;
            let onboardingTransitioning = false;
            const renderOnboarding = () => {
                slides.forEach((slide, index) => slide.classList.toggle('active', index === onboardingIndex));
                dots.forEach((dot, index) => dot.classList.toggle('active', index === onboardingIndex));
                document.getElementById('btn-onboarding-next').textContent = window.closetText?.(onboardingIndex === slides.length - 1 ? '시작하기' : '다음') || (onboardingIndex === slides.length - 1 ? '시작하기' : '다음');
            };
            document.getElementById('btn-onboarding-next').addEventListener('click', () => {
                if (onboardingTransitioning) return;
                if (onboardingIndex < slides.length - 1) {
                    onboardingTransitioning = true;
                    const currentSlide = slides[onboardingIndex];
                    const nextSlide = slides[onboardingIndex + 1];
                    currentSlide.classList.add('leaving-left');
                    nextSlide.classList.add('entering-right');
                    requestAnimationFrame(() => {
                        nextSlide.classList.add('active');
                        nextSlide.classList.remove('entering-right');
                    });
                    onboardingIndex += 1;
                    dots.forEach((dot, index) => dot.classList.toggle('active', index === onboardingIndex));
                    document.getElementById('btn-onboarding-next').disabled = true;
                    setTimeout(() => {
                        currentSlide.classList.remove('active', 'leaving-left');
                        onboardingTransitioning = false;
                        document.getElementById('btn-onboarding-next').disabled = false;
                        renderOnboarding();
                    }, 340);
                    return;
                }
                onboarding.classList.add('hidden');
                ClosetView.showAuthScreen();
            });
            renderOnboarding();
            window.applyClosetLanguage?.();

            const showLoginPanel = () => {
                document.getElementById('login-panel').classList.remove('hidden');
                document.getElementById('signup-panel').classList.add('hidden');
            };
            const showSignupPanel = () => {
                document.getElementById('login-panel').classList.add('hidden');
                document.getElementById('signup-panel').classList.remove('hidden');
            };
            document.getElementById('btn-show-signup').addEventListener('click', showSignupPanel);
            document.getElementById('btn-show-login').addEventListener('click', showLoginPanel);

            const authenticate = async (button, action, successMessage, onSuccess = null, errorOverrides = {}) => {
                const showLoading = button.id === 'btn-login' || button.id === 'btn-google-login';
                button.disabled = true;
                try {
                    if (showLoading) {
                        localStorage.setItem('closet_auto_login', rememberLoginInput.checked ? 'on' : 'off');
                        await ClosetState.auth.setPersistence(rememberLoginInput.checked
                            ? firebase.auth.Auth.Persistence.LOCAL
                            : firebase.auth.Auth.Persistence.SESSION);
                    }
                    await action();
                    if (showLoading) showLoginLoading();
                    if (onSuccess) await onSuccess();
                    else {
                        if (showLoading) await new Promise(resolve => setTimeout(resolve, 650));
                        ClosetView.showMainScreen();
                        setTimeout(startTour, 350);
                    }
                    if (showLoading) hideLoginLoading();
                    ClosetUI.showMessage(successMessage, 'success');
                } catch (error) {
                    if (showLoading) hideLoginLoading();
                    console.error('Email authentication error:', error);
                    if (error.code === 'auth/email-already-in-use') showLoginPanel();
                    const messages = {
                        'auth/email-already-in-use': '\uC774\uBBF8 \uAC00\uC785\uB41C \uC774\uBA54\uC77C\uC785\uB2C8\uB2E4. Google\uB85C \uAC00\uC785\uD588\uB2E4\uBA74 Google \uACC4\uC815\uC73C\uB85C \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694.',
                        'auth/invalid-email': '\uC774\uBA54\uC77C \uD615\uC2DD\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694.',
                        'auth/weak-password': '\uBE44\uBC00\uBC88\uD638\uB294 6\uC790 \uC774\uC0C1\uC73C\uB85C \uC124\uC815\uD574 \uC8FC\uC138\uC694.',
                        'auth/invalid-credential': '\uC774\uBA54\uC77C/\uBE44\uBC00\uBC88\uD638\uB97C \uD655\uC778\uD558\uC138\uC694. Google\uB85C \uAC00\uC785\uD588\uB2E4\uBA74 Google \uACC4\uC815 \uB85C\uADF8\uC778\uC744 \uC0AC\uC6A9\uD558\uC138\uC694.',
                        'auth/user-not-found': '\uAC00\uC785\uB41C \uACC4\uC815\uC774 \uC5C6\uC5B4\uC694. \uD68C\uC6D0\uAC00\uC785\uD574 \uC8FC\uC138\uC694.',
                        'auth/wrong-password': '\uBE44\uBC00\uBC88\uD638\uAC00 \uD2C0\uB838\uC5B4\uC694.',
                        'auth/operation-not-allowed': 'Enable Email/Password or Google in Firebase Authentication settings.',
                        'auth/unauthorized-domain': 'Add this website domain to Firebase Authentication authorized domains.',
                        'auth/popup-blocked': 'Allow popups for this website and try again.',
                        'auth/popup-closed-by-user': 'Google sign-in was closed before completion.',
                        'auth/too-many-requests': '\uC2DC\uB3C4\uAC00 \uB108\uBB34 \uB9CE\uC544\uC694. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uC2DC\uB3C4\uD574 \uC8FC\uC138\uC694.'
                    };
                    ClosetUI.showMessage(errorOverrides[error.code] || messages[error.code] || '\uC778\uC99D\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694. \uACC4\uC815 \uC815\uBCF4\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.', 'error');
                } finally {
                    button.disabled = false;
                }
            };

            document.getElementById('login-auth-form').addEventListener('submit', event => {
                event.preventDefault();
                authenticate(document.getElementById('btn-login'), () => ClosetState.signInWithUsername(document.getElementById('login-username').value.trim(), document.getElementById('login-password').value), '\uB85C\uADF8\uC778\uC774 \uC644\uB8CC\uB410\uC5B4\uC694.', null, { 'auth/invalid-credential': '\uC774\uB984 \uB610\uB294 \uBE44\uBC00\uBC88\uD638\uB97C \uD655\uC778\uD574 \uC8FC\uC138\uC694.', 'auth/user-not-found': '\uC544\uC9C1 \uAC00\uC785\uB418\uC9C0 \uC54A\uC740 \uC774\uB984\uC785\uB2C8\uB2E4.' });
            });
            document.getElementById('username-signup-form').addEventListener('submit', event => {
                event.preventDefault();
                authenticate(
                    document.getElementById('btn-username-signup'),
                    () => ClosetState.signUpWithUsername(document.getElementById('signup-username').value.trim(), document.getElementById('signup-password').value),
                    '\uD68C\uC6D0\uAC00\uC785\uC774 \uC644\uB8CC\uB410\uC5B4\uC694. \uB85C\uADF8\uC778\uD574 \uC8FC\uC138\uC694.',
                    async () => { await ClosetState.signOut(); document.getElementById('username-signup-form').reset(); showLoginPanel(); },
                    { 'auth/email-already-in-use': '\uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uC774\uB984\uC785\uB2C8\uB2E4. \uB2E4\uB978 \uC774\uB984\uC744 \uC0AC\uC6A9\uD574 \uC8FC\uC138\uC694.' }
                );
            });
            document.getElementById('btn-google-signup').addEventListener('click', async event => {
                const button = event.currentTarget;
                button.disabled = true;
                try {
                    const result = await ClosetState.signInWithGoogle();
                    const isNewUser = !!(result.additionalUserInfo && result.additionalUserInfo.isNewUser);
                    await ClosetState.signOut();
                    showLoginPanel();
                    ClosetUI.showMessage(isNewUser ? '\uD68C\uC6D0\uAC00\uC785\uC774 \uC644\uB8CC\uB410\uC5B4\uC694. Google \uB85C\uADF8\uC778 \uBC84\uD2BC\uC73C\uB85C \uC811\uC18D\uD574 \uC8FC\uC138\uC694.' : '\uC774\uBBF8 \uAC00\uC785\uB41C Google \uACC4\uC815\uC785\uB2C8\uB2E4. Google \uB85C\uADF8\uC778\uC744 \uC774\uC6A9\uD574 \uC8FC\uC138\uC694.', isNewUser ? 'success' : 'info');
                } catch (error) {
                    console.error('Google signup error:', error);
                    ClosetUI.showMessage('\uAD6C\uAE00 \uAC00\uC785\uC5D0 \uC2E4\uD328\uD588\uC5B4\uC694. Firebase\uC5D0\uC11C Google \uB85C\uADF8\uC778\uC774 \uD65C\uC131\uD654\uB410\uB294\uC9C0 \uD655\uC778\uD574 \uC8FC\uC138\uC694.', 'error');
                } finally {
                    button.disabled = false;
                }
            });
            document.getElementById('btn-google-login').addEventListener('click', () => {
                authenticate(document.getElementById('btn-google-login'), async () => {
                    if (ClosetState.authUser) {
                        await ClosetState.loadUserData();
                        return;
                    }
                    return ClosetState.signInWithGoogle();
                }, '\uAD6C\uAE00 \uB85C\uADF8\uC778\uC774 \uC644\uB8CC\uB410\uC5B4\uC694.');
            });
            document.getElementById('btn-exit').addEventListener('click', () => {

                showLoginPanel();
                ClosetView.showAuthScreen();
            });
            document.getElementById('btn-logout').addEventListener('click', () => {
                document.getElementById('modal-settings').classList.add('hidden');
                ClosetUI.showConfirm('옷장을 닫으시겠습니까?', '로그아웃해도 로컬 데이터는 보관됩니다.', async () => {
                    localStorage.removeItem('closet_nickname');
                    localStorage.removeItem('closet_api_key');
                    applyDarkMode(false);
                    ClosetState.currentUser = null;
                    ClosetState.apiKey = null;
                    if (ClosetState.auth) {
                        await ClosetState.signOut();
                    }
                    ClosetView.showAuthScreen();
                });
            });

            document.getElementById('btn-confirm-cancel').addEventListener('click', () => {
                document.getElementById('modal-confirm').classList.add('hidden');
                ClosetState.confirmAction = null;
            });
            document.getElementById('btn-confirm-ok').addEventListener('click', () => {
                document.getElementById('modal-confirm').classList.add('hidden');
                if (ClosetState.confirmAction) ClosetState.confirmAction();
                ClosetState.confirmAction = null;
            });

            const renderMyPage = () => {
                const items = ClosetState.clothingItems || [];
                const name = ClosetState.currentUser || ClosetState.authUser?.displayName || '사용자';
                const categoryCount = new Set(items.map(item => item.category).filter(Boolean)).size;
                const isGoogleAccount = ClosetState.authUser?.providerData?.some(provider => provider.providerId === 'google.com') || false;
                const profilePhoto = document.getElementById('mypage-avatar-photo');
                const profileHints = { 'ko-KR': '나만의 옷장을 관리해 보세요', en: 'Manage your personal closet', 'ja-JP': '自分のクローゼットを管理しましょう', 'zh-CN': '管理你的专属衣橱' };
                document.getElementById('mypage-name').textContent = name;
                document.getElementById('mypage-avatar-initial').textContent = [...name][0] || '옷';
                profilePhoto.src = isGoogleAccount ? (ClosetState.authUser?.photoURL || '') : '';
                profilePhoto.classList.toggle('hidden', !isGoogleAccount || !ClosetState.authUser?.photoURL);
                document.getElementById('mypage-avatar-initial').classList.toggle('hidden', isGoogleAccount && Boolean(ClosetState.authUser?.photoURL));
                document.getElementById('mypage-email').textContent = isGoogleAccount
                    ? (ClosetState.authUser?.email || '')
                    : (profileHints[document.documentElement.lang] || profileHints['ko-KR']);
                document.getElementById('mypage-total').textContent = items.length;
                document.getElementById('mypage-favorites').textContent = items.filter(item => item.isFavorite).length;
                document.getElementById('mypage-categories').textContent = categoryCount;
            };
            window.renderMyPage = renderMyPage;

            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.addEventListener('click', (e) => {
                    document.querySelectorAll('.nav-tab').forEach(t => {
                        t.classList.remove('text-indigo-600');
                        t.classList.add('text-slate-400', 'hover:text-slate-600');
                        t.querySelector('.nav-indicator').classList.remove('bg-indigo-50');
                    });
                    const currentBtn = e.currentTarget;
                    currentBtn.classList.remove('text-slate-400', 'hover:text-slate-600');
                    currentBtn.classList.add('text-indigo-600');
                    currentBtn.querySelector('.nav-indicator').classList.add('bg-indigo-50');

                    const targetId = currentBtn.getAttribute('data-target');
                    document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
                    document.getElementById(targetId).classList.remove('hidden');

                    if (targetId === 'view-closet') ClosetView.renderCloset();
                    if (targetId === 'view-rate') ClosetView.renderRateList();
                    if (targetId === 'view-my-page') renderMyPage();
                });
            });
            document.querySelectorAll('[data-mypage-action]').forEach(button => {
                button.addEventListener('click', () => {
                    const action = button.dataset.mypageAction;
                    const target = { closet: 'view-closet', rate: 'view-rate', recommendations: 'view-rec' }[action];
                    if (target) document.querySelector(`.nav-tab[data-target="${target}"]`)?.click();
                });
            });
            document.getElementById('mypage-account-button').addEventListener('click', () => {
                const user = ClosetState.authUser;
                const isGoogleAccount = user?.providerData?.some(provider => provider.providerId === 'google.com') || false;
                document.getElementById('account-detail-name').textContent = ClosetState.currentUser || user?.displayName || '사용자';
                const hasGooglePhoto = isGoogleAccount && Boolean(user?.photoURL);
                document.getElementById('account-google-photo-row').classList.toggle('hidden', !hasGooglePhoto);
                document.getElementById('account-google-email-row').classList.toggle('hidden', !isGoogleAccount || !user?.email);
                if (hasGooglePhoto) document.getElementById('account-detail-photo').src = user.photoURL;
                document.getElementById('account-detail-email').textContent = isGoogleAccount ? (user?.email || '') : '';
                document.getElementById('account-password-row').classList.toggle('hidden', isGoogleAccount);
                document.getElementById('account-password-note').classList.toggle('hidden', isGoogleAccount);
                const accountPassword = document.getElementById('account-detail-password');
                accountPassword.dataset.preview = ClosetState.passwordMaskPreview ? `${ClosetState.passwordMaskPreview}*******` : '•••••••••';
                accountPassword.textContent = '•••••••••';
                const passwordToggle = document.getElementById('btn-toggle-account-password');
                passwordToggle.setAttribute('aria-pressed', 'false');
                passwordToggle.setAttribute('aria-label', '비밀번호 보기');
                passwordToggle.querySelector('i').className = 'fa-solid fa-eye';
                document.getElementById('modal-account-details').classList.remove('hidden');
            });
            const closeAccountDetails = () => document.getElementById('modal-account-details').classList.add('hidden');
            document.getElementById('btn-close-account-details').addEventListener('click', closeAccountDetails);
            document.getElementById('modal-account-details').addEventListener('click', event => {
                if (event.target.id === 'modal-account-details') closeAccountDetails();
            });
            document.getElementById('btn-toggle-account-password').addEventListener('click', event => {
                const toggle = event.currentTarget;
                const password = document.getElementById('account-detail-password');
                const visible = toggle.getAttribute('aria-pressed') !== 'true';
                password.textContent = visible
                    ? (ClosetState.passwordValueInMemory || password.dataset.preview)
                    : '•••••••••';
                toggle.setAttribute('aria-pressed', String(visible));
                toggle.querySelector('i').className = `fa-solid ${visible ? 'fa-eye-slash' : 'fa-eye'}`;
            });

            document.getElementById('btn-add').addEventListener('click', () => document.getElementById('modal-add').classList.remove('hidden'));
            document.getElementById('btn-close-add').addEventListener('click', () => {
                document.getElementById('modal-add').classList.add('hidden');
                document.getElementById('add-item-form').reset();
                document.getElementById('file-name-display').innerText = window.closetText?.('선택된 파일 없음') || '선택된 파일 없음';
                document.getElementById('file-name-display').classList.remove('text-indigo-600');
            });
            document.getElementById('btn-close-detail').addEventListener('click', () => document.getElementById('modal-detail').classList.add('hidden'));

            document.getElementById('add-item-form').addEventListener('submit', async (e) => {
                e.preventDefault();
                const manualName = document.getElementById('item-name-input').value.trim();
                const manualCategory = document.getElementById('item-category-select').value;
                const imageFileInput = document.getElementById('item-image-file');
                const hasImage = imageFileInput.files && imageFileInput.files[0];

                if (!manualName && !manualCategory && !hasImage) {
                    return ClosetUI.showMessage("의류 이름, 카테고리 또는 사진 중 하나 이상을 입력해주세요.", 'error');
                }

                const submitBtn = document.getElementById('btn-submit-add');
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-2"></i> ${window.closetText?.('의류 등록 및 분석 중...') || '의류 등록 및 분석 중...'}`;
                submitBtn.disabled = true;

                try {
                    let imageBase64 = null;
                    if (hasImage) {
                        const file = imageFileInput.files[0];
                        imageBase64 = await new Promise((resolve) => {
                            const reader = new FileReader();
                            reader.onload = (e) => resolve(e.target.result);
                            reader.readAsDataURL(file);
                        });
                    }

                    const analysis = await ClosetServices.analyzeAndValidateClothing(manualName, manualCategory, imageBase64);

                    const newItem = {
                        id: Date.now().toString(),
                        name: analysis.name,
                        category: analysis.category,
                        image: imageBase64,
                        laundryGuide: analysis.laundryGuide,
                        isFavorite: false
                    };

                    ClosetState.clothingItems.unshift(newItem);
                    ClosetView.markItemEntering(newItem.id);
                    ClosetState.saveLocalItems();
                    await ClosetState.saveUserData();

                    ClosetUI.showMessage(`[${window.closetText?.(analysis.category) || analysis.category}] ${window.closetItemName?.(analysis.name) || analysis.name} ${window.closetText?.('등록 완료!') || '등록 완료!'}`, 'success');
                    document.getElementById('btn-close-add').click();
                    ClosetView.renderCloset();
                } catch (error) {
                    ClosetUI.showMessage('등록 중 오류가 발생했습니다.', 'error');
                } finally {
                    submitBtn.innerHTML = originalHtml;
                    submitBtn.disabled = false;
                }
            });

            document.getElementById('btn-get-rate').addEventListener('click', () => {
                const checkedRadios = document.querySelectorAll('.rate-item-radio:checked');
                let selectedClothesMap = {};
                let hasTop = false;
                let hasBottom = false;

                checkedRadios.forEach(radio => {
                    const cat = radio.getAttribute('data-category');
                    const itemName = radio.value;
                    if (itemName && itemName.trim() !== '') {
                        selectedClothesMap[cat] = itemName;
                        if (cat === '상의' || cat === '원피스') hasTop = true;
                        if (cat === '하의') hasBottom = true;
                    }
                });

                if (!hasTop || !hasBottom) {
                    return ClosetUI.showMessage("상의와 하의를 모두 1개씩 선택해야 평가가 가능합니다!", "error");
                }

                try {
                    const ratingHtml = ClosetRecommendations.generateFixedRateResult(selectedClothesMap);
                    document.getElementById('rate-result').innerHTML = ratingHtml;
                    document.getElementById('rate-result-container').classList.remove('hidden');

                    document.getElementById('btn-share-coord').onclick = () => {
                        const clothesTextList = Object.entries(selectedClothesMap).map(([c, n]) => `[${c}] ${n}`).join('\n');
                        const shareText = `🖤 나의 느좋 패션 테스트 결과 🖤\n\n[선택한 아이템]\n${clothesTextList}\n\n✨ 완벽한 핏과 톤온톤으로 AI 분석을 통과한 오늘의 코디!`;

                        const textArea = document.createElement("textarea");
                        textArea.value = shareText;
                        textArea.style.position = "fixed";
                        textArea.style.top = "0";
                        textArea.style.left = "0";
                        textArea.style.opacity = "0";
                        document.body.appendChild(textArea);
                        textArea.focus();
                        textArea.select();

                        try {
                            const successful = document.execCommand('copy');
                            if (successful) ClosetUI.showMessage('내 코디 결과가 복사되었습니다! SNS에 자랑해보세요.', 'success');
                            else ClosetUI.showMessage('복사에 실패했습니다.', 'error');
                        } catch (err) {
                            ClosetUI.showMessage('브라우저 복사 기능을 지원하지 않습니다.', 'error');
                        }
                        document.body.removeChild(textArea);
                    };
                } catch (e) {
                    ClosetUI.showMessage("분석 중 오류가 발생했습니다.", "error");
                }
            });

            document.getElementById('btn-get-rec').addEventListener('click', () => {
                const weather = document.getElementById('rec-weather').value.trim();
                const occasion = document.getElementById('rec-occasion').value.trim();

                if (!weather || !occasion) {
                    return ClosetUI.showMessage('날씨와 약속을 모두 입력해주세요!', 'error');
                }

                if (!ClosetServices.isValidWeather(weather)) {
                    return ClosetUI.showMessage('유효하지 않은 날씨입니다. (예: 맑음, 비, 폭염, 쌀쌀 등)', 'error');
                }

                if (ClosetState.clothingItems.length < 2) {
                    return ClosetUI.showMessage('다양한 맞춤 추천을 위해 옷장에 옷을 2개 이상 등록해주세요.', 'error');
                }

                try {
                    const recHtml = ClosetRecommendations.generateDynamicRecResult({ weather, occasion, closet: ClosetState.clothingItems });
                    document.getElementById('rec-result').innerHTML = recHtml;
                    document.getElementById('rec-result-container').classList.remove('hidden');
                } catch (e) {
                    ClosetUI.showMessage("추천 중 오류가 발생했습니다.", "error");
                }
            });
        });
})();
