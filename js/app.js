(() => {
document.getElementById('item-image-file').addEventListener('change', (e) => {
            const display = document.getElementById('file-name-display');
            if (e.target.files && e.target.files.length > 0) {
                display.innerText = e.target.files[0].name;
                display.classList.add('text-indigo-600');
            } else {
                display.innerText = '?좏깮???뚯씪 ?놁쓬';
                display.classList.remove('text-indigo-600');
            }
        });

window.addEventListener('DOMContentLoaded', async () => {
            const tourSteps = [
                { target: '#view-closet h2', activateSelector: '.nav-tab[data-target="view-closet"]', title: '\uC637\uC7A5 \uAD00\uB9AC', description: '\uCD94\uAC00\uD55C \uC637\uC744 \uCE74\uD14C\uACE0\uB9AC\uBCC4\uB85C \uD55C\uB208\uC5D0 \uD655\uC778\uD558\uACE0 \uAD00\uB9AC\uD574\uC694.' },
                { target: '#btn-add', title: '\uC637 \uCD94\uAC00\uD558\uAE30', description: '\uC637 \uC774\uB984\uC774\uB098 \uC0AC\uC9C4\uC744 \uB4F1\uB85D\uD558\uBA74 \uC637\uC7A5\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4.' },
                { target: '.nav-tab[data-target="view-rate"]', activate: true, title: '\uCF54\uB514 \uD3C9\uAC00', description: '\uC0C1\uC758\uC640 \uD558\uC758\uB97C \uACE8\uB77C \uC624\uB298\uC758 \uCF54\uB514\uB97C \uD3C9\uAC00\uD574\uBCF4\uC138\uC694.' },
                { target: '.nav-tab[data-target="view-rec"]', activate: true, title: '\uCF54\uB514 \uCD94\uCC9C', description: '\uB0A0\uC528\uC640 \uC57D\uC18D\uC744 \uC785\uB825\uD558\uBA74 \uC637\uC7A5\uC5D0 \uC788\uB294 \uC544\uC774\uD15C\uC73C\uB85C \uCF54\uB514\uB97C \uCD94\uCC9C\uD574\uC694.' },
                { target: '#btn-settings', title: '\uC124\uC815', description: '\uD654\uBA74 \uD06C\uAE30\uC640 \uB2E4\uD06C\uBAA8\uB4DC\uB97C \uC870\uC808\uD558\uACE0, \uC5EC\uAE30\uC11C \uB85C\uADF8\uC544\uC6C3\uD560 \uC218 \uC788\uC5B4\uC694.' }
            ];
            const tour = document.getElementById('feature-tour');
            const focus = document.getElementById('tour-focus');
            const card = document.getElementById('tour-card');
            let tourIndex = 0;
            let activeTour = false;
            const finishTour = () => {
                activeTour = false;
                tour.classList.add('hidden');
                localStorage.setItem('closet_tour_done', 'yes');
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
                document.getElementById('tour-title').textContent = step.title;
                document.getElementById('tour-description').textContent = step.description;
                document.getElementById('tour-step-count').textContent = `${tourIndex + 1} / ${tourSteps.length}`;
                document.getElementById('tour-prev').classList.toggle('hidden', tourIndex === 0);
                document.getElementById('tour-next').textContent = tourIndex === tourSteps.length - 1 ? '\uC644\uB8CC' : '\uB2E4\uC74C';
                requestAnimationFrame(positionTour);
            };
            const startTour = (force = false) => {
                if (activeTour) return;
                if (!force && localStorage.getItem('closet_tour_done') === 'yes') return;
                if (!document.getElementById('main-screen') || document.getElementById('main-screen').classList.contains('hidden')) return;
                tourIndex = 0;
                activeTour = true;
                tour.classList.remove('hidden');
                showTourStep();
            };
            document.getElementById('tour-next').addEventListener('click', () => {
                if (tourIndex >= tourSteps.length - 1) return finishTour();
                tourIndex += 1;
                showTourStep();
            });
            document.getElementById('tour-prev').addEventListener('click', () => {
                if (tourIndex <= 0) return;
                tourIndex -= 1;
                showTourStep();
            });
            document.getElementById('tour-skip').addEventListener('click', finishTour);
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
            document.getElementById('btn-settings').addEventListener('click', () => document.getElementById('modal-settings').classList.remove('hidden'));
            document.getElementById('btn-close-settings').addEventListener('click', () => document.getElementById('modal-settings').classList.add('hidden'));
            document.getElementById('modal-settings').addEventListener('click', (event) => {
                if (event.target.id === 'modal-settings') event.currentTarget.classList.add('hidden');
            });
            scaleInput.addEventListener('input', (event) => applyScale(event.target.value));
            const darkToggle = document.getElementById('btn-toggle-dark');
            const applyDarkMode = (enabled) => {
                document.documentElement.classList.toggle('dark', enabled);
                darkToggle.setAttribute('aria-pressed', String(enabled));
                darkToggle.innerHTML = enabled ? '&#44200;&#51664;' : '&#45140;';
                localStorage.setItem('closet_dark_mode', enabled ? 'on' : 'off');
            };
            applyDarkMode(localStorage.getItem('closet_dark_mode') === 'on');
            darkToggle.addEventListener('click', () => applyDarkMode(!document.documentElement.classList.contains('dark')));
            ClosetView.showAuthScreen();

            document.getElementById('btn-google-login').addEventListener('click', async () => {
                try {
                    const user = await ClosetState.signInWithGoogle();
                    ClosetView.showMainScreen();
                    setTimeout(startTour, 350);
                    ClosetState.loadUserData().then(() => ClosetView.renderCloset());
                    ClosetUI.showMessage(`${user.displayName || 'Google ?ъ슜??}?? ?섏쁺?⑸땲??`, 'success');
                } catch (error) {
                    console.error('Google login error:', error);
                    document.getElementById('nickname-form').classList.remove('hidden');
                    const code = error.code || 'unknown';
                    const hints = {
                        'auth/unauthorized-domain': 'Firebase ?뱀씤 ?꾨찓?몄뿉 ?꾩옱 二쇱냼瑜?異붽??섏꽭??',
                        'auth/operation-not-allowed': 'Firebase?먯꽌 Google 濡쒓렇???쒓났?낆껜瑜?耳쒖꽭??',
                        'auth/popup-blocked': '釉뚮씪?곗??먯꽌 ?앹뾽???덉슜?섏꽭??',
                        'auth/popup-closed-by-user': '濡쒓렇??李쎌뿉??怨꾩젙 ?좏깮???꾨즺?섏꽭??',
                        'auth/network-request-failed': '?명꽣???곌껐???뺤씤?섏꽭??'
                    };
                    ClosetUI.showMessage(`濡쒓렇???ㅽ뙣 (${code}): ${hints[code] || 'F12 Console?먯꽌 ?먯꽭???ㅻ쪟瑜??뺤씤?섏꽭??'}`, 'error');
                }
            });

            document.getElementById('btn-local-login').addEventListener('click', () => {
                document.getElementById('nickname-form').classList.toggle('hidden');
                if (!document.getElementById('nickname-form').classList.contains('hidden')) {
                    document.getElementById('nickname-input').focus();
                }
            });

            document.getElementById('nickname-form').addEventListener('submit', async (e) => {
                e.preventDefault();
                const input = document.getElementById('nickname-input');
                const keyInput = document.getElementById('api-key-input');
                if (input.value.trim()) {
                    ClosetState.currentUser = input.value.trim();
                    ClosetState.apiKey = keyInput.value.trim();
                    localStorage.setItem('closet_nickname', ClosetState.currentUser);
                    if (ClosetState.apiKey) localStorage.setItem('closet_api_key', ClosetState.apiKey);

                    await ClosetState.loadUserData();
                    ClosetView.showMainScreen();
                    setTimeout(startTour, 350);
                    ClosetState.loadUserData().then(() => ClosetView.renderCloset());
                    ClosetUI.showMessage(`諛섍컩?듬땲?? ${ClosetState.currentUser}?? ?ㅻ쭏???룹옣???대졇?듬땲??`, 'success');
                }
            });

            document.getElementById('btn-logout').addEventListener('click', () => {
                document.getElementById('modal-settings').classList.add('hidden');
                ClosetUI.showConfirm('?룹옣???レ쑝?쒓쿋?듬땲源?', '濡쒓렇?꾩썐?대룄 濡쒖뺄 ?곗씠?곕뒗 蹂닿??⑸땲??', async () => {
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
                });
            });

            document.getElementById('btn-add').addEventListener('click', () => document.getElementById('modal-add').classList.remove('hidden'));
            document.getElementById('btn-close-add').addEventListener('click', () => {
                document.getElementById('modal-add').classList.add('hidden');
                document.getElementById('add-item-form').reset();
                document.getElementById('file-name-display').innerText = '?좏깮???뚯씪 ?놁쓬';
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
                    return ClosetUI.showMessage("?섎쪟 ?대쫫, 移댄뀒怨좊━ ?먮뒗 ?ъ쭊 以??섎굹 ?댁긽???낅젰?댁＜?몄슂.", 'error');
                }

                const submitBtn = document.getElementById('btn-submit-add');
                const originalHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> ?섎쪟 ?깅줉 諛?遺꾩꽍 以?..';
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
                    ClosetState.saveLocalItems();
                    await ClosetState.saveUserData();

                    ClosetUI.showMessage(`[${analysis.category}] ${analysis.name} ?깅줉 ?꾨즺!`, 'success');
                    ClosetView.renderCloset();
                    document.getElementById('btn-close-add').click();
                } catch (error) {
                    ClosetUI.showMessage('?깅줉 以??ㅻ쪟媛 諛쒖깮?덉뒿?덈떎.', 'error');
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
                        if (cat === '?곸쓽' || cat === '?먰뵾??) hasTop = true;
                        if (cat === '?섏쓽') hasBottom = true;
                    }
                });

                if (!hasTop || !hasBottom) {
                    return ClosetUI.showMessage("?곸쓽? ?섏쓽瑜?紐⑤몢 1媛쒖뵫 ?좏깮?댁빞 ?됯?媛 媛?ν빀?덈떎!", "error");
                }

                try {
                    const ratingHtml = ClosetRecommendations.generateFixedRateResult(selectedClothesMap);
                    document.getElementById('rate-result').innerHTML = ratingHtml;
                    document.getElementById('rate-result-container').classList.remove('hidden');

                    document.getElementById('btn-share-coord').onclick = () => {
                        const clothesTextList = Object.entries(selectedClothesMap).map(([c, n]) => `[${c}] ${n}`).join('\n');
                        const shareText = `?뼡 ?섏쓽 ?먯쥕 ?⑥뀡 ?뚯뒪??寃곌낵 ?뼡\n\n[?좏깮???꾩씠??\n${clothesTextList}\n\n???꾨꼍???뤾낵 ?ㅼ삩?ㅼ쑝濡?AI 遺꾩꽍???듦낵???ㅻ뒛??肄붾뵒!`;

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
                            if (successful) ClosetUI.showMessage('??肄붾뵒 寃곌낵媛 蹂듭궗?섏뿀?듬땲?? SNS???먮옉?대낫?몄슂.', 'success');
                            else ClosetUI.showMessage('蹂듭궗???ㅽ뙣?덉뒿?덈떎.', 'error');
                        } catch (err) {
                            ClosetUI.showMessage('釉뚮씪?곗? 蹂듭궗 湲곕뒫??吏?먰븯吏 ?딆뒿?덈떎.', 'error');
                        }
                        document.body.removeChild(textArea);
                    };
                } catch (e) {
                    ClosetUI.showMessage("遺꾩꽍 以??ㅻ쪟媛 諛쒖깮?덉뒿?덈떎.", "error");
                }
            });

            document.getElementById('btn-get-rec').addEventListener('click', () => {
                const weather = document.getElementById('rec-weather').value.trim();
                const occasion = document.getElementById('rec-occasion').value.trim();

                if (!weather || !occasion) {
                    return ClosetUI.showMessage('?좎뵪? ?쎌냽??紐⑤몢 ?낅젰?댁＜?몄슂!', 'error');
                }

                if (!ClosetServices.isValidWeather(weather)) {
                    return ClosetUI.showMessage('?좏슚?섏? ?딆? ?좎뵪?낅땲?? (?? 留묒쓬, 鍮? ??뿼, ?? ??', 'error');
                }

                if (ClosetState.clothingItems.length < 2) {
                    return ClosetUI.showMessage('?ㅼ뼇??留욎땄 異붿쿇???꾪빐 ?룹옣???룹쓣 2媛??댁긽 ?깅줉?댁＜?몄슂.', 'error');
                }

                try {
                    const recHtml = ClosetRecommendations.generateDynamicRecResult({ weather, occasion, closet: ClosetState.clothingItems });
                    document.getElementById('rec-result').innerHTML = recHtml;
                    document.getElementById('rec-result-container').classList.remove('hidden');
                } catch (e) {
                    ClosetUI.showMessage("異붿쿇 以??ㅻ쪟媛 諛쒖깮?덉뒿?덈떎.", "error");
                }
            });
        });
})();




