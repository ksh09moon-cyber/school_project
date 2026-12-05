window.ClosetView = (() => {
function showAuthScreen() {
            document.getElementById('auth-screen').classList.remove('hidden');
            document.getElementById('main-screen').classList.add('hidden');
            document.getElementById('main-screen').classList.remove('flex');
        }

        function showMainScreen() {
            document.getElementById('auth-screen').classList.add('hidden');
            document.getElementById('main-screen').classList.remove('hidden');
            document.getElementById('main-screen').classList.add('flex');
            document.getElementById('user-title').innerText = `${ClosetState.currentUser}${window.closetText?.('님의 옷장') || '님의 옷장'}`;
            renderCloset();
            window.applyClosetLanguage?.();
        }

        function getCategoryDetails(category) {
            const map = {
                '\uC0C1\uC758': { emoji: '\u{1F455}', label: '\uC0C1\uC758', color: 'text-sky-600 bg-sky-50', bg: 'bg-sky-100' },
                '\uD558\uC758': { emoji: '\u{1F456}', label: '\uD558\uC758', color: 'text-blue-600 bg-blue-50', bg: 'bg-blue-100' },
                '\uC544\uC6B0\uD130': { emoji: '\u{1F9E5}', label: '\uC544\uC6B0\uD130', color: 'text-amber-600 bg-amber-50', bg: 'bg-amber-100' },
                '\uC6D0\uD53C\uC2A4': { emoji: '\u{1F457}', label: '\uC6D0\uD53C\uC2A4', color: 'text-fuchsia-600 bg-fuchsia-50', bg: 'bg-fuchsia-100' },
                '\uC2E0\uBC1C': { emoji: '\u{1F45F}', label: '\uC2E0\uBC1C', color: 'text-orange-600 bg-orange-50', bg: 'bg-orange-100' }
            };
            const details = map[category] || map['\uC0C1\uC758'];
            return { ...details, label: window.closetText?.(category) || details.label };
        }
        function getFallbackImage(item) {
            const name = (item.name || "").toLowerCase().replace(/\s/g, "");
            const has = value => name.includes(value);
            const asset = file => {
                const ext = file.slice(file.lastIndexOf("."));
                const base = file.slice(0, file.lastIndexOf("."));
                const keepWhiteBackground = base === "\uAE34\uD314" || base === "\uBC18\uD314" || base === "\uC6B4\uB3D9\uD654" || base === "\uC6B4\uB3D9\uBCF5" || base === "\uC6D0\uD53C\uC2A4";
                return "./images/" + encodeURIComponent(base + (/\.(jpg|jfif)$/i.test(file) && !keepWhiteBackground ? ".png" : ext));
            };
            if (has("\uAC00\uB514\uAC74")) return asset("\uAC00\uB514\uAC74.webp");
            if (has("\uC6B4\uB3D9\uBCF5") || has("\uD2B8\uB808\uC774\uB2DD\uBCF5")) return asset("\uC6B4\uB3D9\uBCF5.jpg");
            if (has("\uB2C8\uD2B8")) return asset("\uB2C8\uD2B8.jfif");
            if (has("\uCCAD\uBC14\uC9C0")) return asset("\uCCAD\uBC14\uC9C0.jpg");
            if (has("\uAE34\uBC14\uC9C0")) return asset("\uAE34\uBC14\uC9C0.jpg");
            if (has("\uB3CC\uD540\uD32C\uCE20")) return asset("\uB3CC\uD540\uD32C\uCE20.jpg");
            if (has("\uBC18\uBC14\uC9C0")) return asset("\uBC18\uBC14\uC9C0.jfif");
            if (has("\uBC8C\uB8EC\uD32C\uCE20")) return asset("\uBC8C\uB8EC\uD32C\uCE20.jfif");
            if (has("\uCE74\uACE0\uBC14\uC9C0")) return asset("\uCE74\uACE0\uBC14\uC9C0.jfif");
            if (has("\uAE34\uD314")) return asset("\uAE34\uD314.jpg");
            if (has("\uBC18\uD314")) return asset("\uBC18\uD314.jfif");
            if (has("\uC6D0\uD53C\uC2A4")) return asset("\uC6D0\uD53C\uC2A4.jpg");
            if (has("\uAD6C\uB450")) return asset("\uAD6C\uB450.jpg");
            if (has("\uC2AC\uB9AC\uD37C")) return asset("\uC2AC\uB9AC\uD37C.jpg");
            if (has("\uD06C\uB85D\uC2A4")) return asset("\uD06C\uB85D\uC2A4.jfif");
            if (has("\uD558\uC774\uD790")) return asset("\uD558\uC774\uD790.jpg");
            if (has("\uC815\uC7A5")) return asset("\uC815\uC7A5.webp");
            if (has("\uCCAD\uC790\uCF13")) return asset("\uCCAD\uC790\uCF13.webp");
            if (has("\uAC00\uC8FD\uC790\uCF13")) return asset("\uAC00\uC8FD\uC790\uCF13.jfif");
            if (has("\uC20F\uD328\uB529")) return asset("\uC20F\uD328\uB529.jfif");
            if (has("\uB871\uD328\uB529")) return asset("\uB871\uD328\uB529.jpg");
            if (has("\uCF54\uD2B8")) return asset("\uCF54\uD2B8.jfif");
            if (has("\uC2A4\uB2C8\uCEE4\uC988")) return asset("\uC2A4\uB2C8\uCEE4\uC988,\uB048\uC2E0\uBC1C.jpg");
            if (has("\uC6B4\uB3D9\uD654")) return asset("\uC6B4\uB3D9\uD654.jpg");
            if (has("\uBD80\uCE20")) return asset("\uBD80\uCE20.jpg");
            if (has("\uD32C\uCE20") || has("\uBC14\uC9C0")) return asset("\uAE34\uBC14\uC9C0.jpg");
            if (has("\uC2E0\uBC1C")) return asset("\uC6B4\uB3D9\uD654.jpg");
            if (has("\uD328\uB529")) return asset("\uC20F\uD328\uB529.jfif");
            if (has("\uC790\uCF13") || has("\uC7AC\uD0B7")) return asset("\uCCAD\uC790\uCF13.webp");
            if (has("\uC717\uC637") || name === "\uC0C1\uC758") return asset("\uAE34\uD314.jpg");
            return null;
        }

        function getItemImage(item) {
            return getFallbackImage(item) || item.image || null;
        }

        function normalizeCardImage(img) {
            if (!img || img.dataset.normalized === 'true' || !img.naturalWidth || !img.naturalHeight) return;
            try {
                const sourceCanvas = document.createElement('canvas');
                sourceCanvas.width = img.naturalWidth;
                sourceCanvas.height = img.naturalHeight;
                const sourceContext = sourceCanvas.getContext('2d', { willReadFrequently: true });
                sourceContext.drawImage(img, 0, 0);
                const imageData = sourceContext.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
                const pixels = imageData.data;
                const width = sourceCanvas.width;
                const height = sourceCanvas.height;
                const corner = (x, y) => {
                    const i = (y * width + x) * 4;
                    return [pixels[i], pixels[i + 1], pixels[i + 2], pixels[i + 3]];
                };
                const samples = [corner(0, 0), corner(width - 1, 0), corner(0, height - 1), corner(width - 1, height - 1)];
                const background = [0, 1, 2].map(channel => samples.reduce((sum, sample) => sum + sample[channel], 0) / samples.length);
                let minX = width, minY = height, maxX = -1, maxY = -1;
                for (let y = 0; y < height; y++) {
                    for (let x = 0; x < width; x++) {
                        const i = (y * width + x) * 4;
                        if (pixels[i + 3] < 20) continue;
                        const difference = Math.max(Math.abs(pixels[i] - background[0]), Math.abs(pixels[i + 1] - background[1]), Math.abs(pixels[i + 2] - background[2]));
                        if (difference < 18) continue;
                        minX = Math.min(minX, x); minY = Math.min(minY, y);
                        maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
                    }
                }
                if (maxX < minX || maxY < minY) return;
                const padX = Math.round((maxX - minX + 1) * 0.04);
                const padY = Math.round((maxY - minY + 1) * 0.04);
                minX = Math.max(0, minX - padX); minY = Math.max(0, minY - padY);
                maxX = Math.min(width - 1, maxX + padX); maxY = Math.min(height - 1, maxY + padY);
                const cropWidth = maxX - minX + 1, cropHeight = maxY - minY + 1;
                const output = document.createElement('canvas');
                output.width = 400; output.height = 500;
                const scale = Math.min(output.width * 0.86 / cropWidth, output.height * 0.86 / cropHeight);
                const drawWidth = cropWidth * scale, drawHeight = cropHeight * scale;
                output.getContext('2d').drawImage(sourceCanvas, minX, minY, cropWidth, cropHeight, (output.width - drawWidth) / 2, (output.height - drawHeight) / 2, drawWidth, drawHeight);
                img.dataset.normalized = 'true';
                img.src = output.toDataURL('image/png');
            } catch (error) {
                // Keep the original image centered if the browser cannot read its pixels.
            }
        }
        let selectedClosetCategory = 'all';
        const pendingEntranceIds = new Set();
        function markItemEntering(id) { pendingEntranceIds.add(String(id)); }

        function renderCloset() {
            const container = document.getElementById('closet-category-sections');
            const filters = document.getElementById('closet-category-filters');
            const filterScrollLeft = filters.scrollLeft;
            const gridScrollLeft = new Map([...container.querySelectorAll('[id^="cat-grid-"]')].map(grid => [grid.id, grid.scrollLeft]));
            const categories = ['\uC0C1\uC758', '\uD558\uC758', '\uC544\uC6B0\uD130', '\uC6D0\uD53C\uC2A4', '\uC2E0\uBC1C'];
            const totalCount = ClosetState.clothingItems.length;
            document.getElementById('item-count').innerText = totalCount;
            filters.innerHTML = '';
            [['all', window.closetText?.('\uC804\uCCB4') || '\uC804\uCCB4'], ...categories.map(category => [category, getCategoryDetails(category).label])].forEach(([value, label]) => {
                const count = value === 'all' ? totalCount : ClosetState.clothingItems.filter(item => item.category === value).length;
                const button = document.createElement('button');
                const active = selectedClosetCategory === value;
                button.type = 'button';
                button.className = `shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition ${active ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-200 hover:text-indigo-600'}`;
                button.setAttribute('aria-pressed', String(active));
                button.textContent = `${label} ${count}`;
                button.addEventListener('click', () => { selectedClosetCategory = value; renderCloset(); });
                filters.appendChild(button);
            });
            filters.scrollLeft = filterScrollLeft;
            container.innerHTML = '';

            if (ClosetState.clothingItems.length === 0) {
                container.innerHTML = `
                    <div class="flex flex-col items-center justify-center py-24 text-slate-400 bg-white rounded-[2rem] border border-slate-100 shadow-sm mt-4">
                        <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-5 text-6xl shadow-inner"><svg class="w-14 h-14 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Clothes hanger" role="img"><path d="M12 11V8a2.5 2.5 0 1 0-2.5-2.5"/><path d="m12 11 8.8 5.9a1.2 1.2 0 0 1-.7 2.2H3.9a1.2 1.2 0 0 1-.7-2.2L12 11Z"/></svg></div>
                        <p class="font-extrabold text-slate-600 text-lg">${window.closetText?.('옷장이 텅 비었어요.') || '옷장이 텅 비었어요.'}</p>
                        <p class="text-xs mt-2 font-medium text-slate-400">${window.closetText?.('+ 버튼을 눌러 내 옷을 등록해보세요!') || '+ 버튼을 눌러 내 옷을 등록해보세요!'}</p>
                    </div>
                `;
                return;
            }


            if (selectedClosetCategory !== 'all' && !ClosetState.clothingItems.some(item => item.category === selectedClosetCategory)) {
                container.innerHTML = `<div class="rounded-2xl bg-white py-12 text-center text-sm font-bold text-slate-400">${window.closetText?.('선택한 카테고리에 옷이 없어요.') || '선택한 카테고리에 옷이 없어요.'}</div>`;
                return;
            }
            categories.forEach(cat => {
                if (selectedClosetCategory !== 'all' && selectedClosetCategory !== cat) return;
                const itemsInCat = ClosetState.clothingItems.filter(i => i.category === cat).sort((a, b) => Number(Boolean(b.isFavorite)) - Number(Boolean(a.isFavorite)));
                if (itemsInCat.length > 0) {
                    const details = getCategoryDetails(cat);
                    const section = document.createElement('div');
                    section.className = 'space-y-4';

                    section.innerHTML = `
                        <div class="flex items-center justify-between pb-2 border-b border-slate-200/60">
                            <div class="flex items-center gap-2.5">
                                <h3 class="font-extrabold text-slate-800 text-lg">${details.label}</h3>
                            </div>
                            <span class="text-[11px] font-extrabold ${details.color} px-2.5 py-1 rounded-lg">${itemsInCat.length} ${window.closetText?.('Items') || 'Items'}</span>
                        </div>
                        <div class="flex gap-4 overflow-x-auto closet-rack-scroll pb-3 items-stretch" id="cat-grid-${cat}"></div>
                    `;

                    const grid = section.querySelector(`#cat-grid-${cat}`);
                    grid.style.setProperty('--hanger-track-width', `calc(${itemsInCat.length} * 9rem + ${Math.max(0, itemsInCat.length - 1)} * 1rem)`);
                    let rackDrag = null;
                    let rackScrollFrame = 0;
                    let rackScrollTarget = grid.scrollLeft;
                    const clampRackScroll = value => Math.max(0, Math.min(value, grid.scrollWidth - grid.clientWidth));
                    const animateRackScroll = () => {
                        const remaining = rackScrollTarget - grid.scrollLeft;
                        if (Math.abs(remaining) < 0.5) {
                            grid.scrollLeft = rackScrollTarget;
                            rackScrollFrame = 0;
                            return;
                        }
                        grid.scrollLeft += remaining * 0.32;
                        rackScrollFrame = requestAnimationFrame(animateRackScroll);
                    };
                    let suppressRackClick = false;
                    grid.addEventListener('pointerdown', event => {
                        if (event.pointerType === 'mouse' && event.button !== 0) return;
                        if (rackScrollFrame) cancelAnimationFrame(rackScrollFrame);
                        rackScrollFrame = 0;
                        rackScrollTarget = grid.scrollLeft;
                        rackDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: grid.scrollLeft, axis: null, moved: false, lastX: event.clientX, lastTime: performance.now(), velocity: 0 };
                    });
                    grid.addEventListener('pointermove', event => {
                        if (!rackDrag || rackDrag.id !== event.pointerId) return;
                        const dx = event.clientX - rackDrag.x;
                        const dy = event.clientY - rackDrag.y;
                        if (!rackDrag.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 6) rackDrag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
                        if (rackDrag.axis !== 'x') return;
                        if (!rackDrag.moved) {
                            rackDrag.moved = true;
                            try { grid.setPointerCapture(event.pointerId); } catch (_) {}
                        }
                        if (event.cancelable) event.preventDefault();
                        const now = performance.now();
                        const elapsed = Math.max(1, now - rackDrag.lastTime);
                        const velocity = (event.clientX - rackDrag.lastX) / elapsed;
                        rackDrag.velocity = rackDrag.velocity * 0.65 + velocity * 0.35;
                        rackDrag.lastX = event.clientX;
                        rackDrag.lastTime = now;
                        const tilt = Math.max(-16, Math.min(16, -velocity * 12));
                        grid.classList.add('is-rack-dragging');
                        grid.querySelectorAll('.closet-hanging-item').forEach((card, index) => {
                            const multiplier = index % 2 === 0 ? 1 : 0.82;
                            card.style.setProperty('--drag-tilt', `${tilt * multiplier}deg`);
                            card.style.setProperty('--drag-lift', `${Math.min(Math.abs(velocity) * 1.8, 4)}px`);
                        });
                        rackScrollTarget = clampRackScroll(rackDrag.left - dx);
                        if (!rackScrollFrame) rackScrollFrame = requestAnimationFrame(animateRackScroll);
                    }, { passive: false });
                    const endRackDrag = event => {
                        if (!rackDrag || (event && rackDrag.id !== event.pointerId)) return;
                        if (rackDrag.moved) {
                            if (rackDrag.axis === 'x') {
                                rackScrollTarget = clampRackScroll(rackScrollTarget - rackDrag.velocity * 90);
                                if (!rackScrollFrame) rackScrollFrame = requestAnimationFrame(animateRackScroll);
                            }
                            grid.classList.remove('is-rack-dragging');
                            grid.querySelectorAll('.closet-hanging-item').forEach(card => {
                                card.style.setProperty('--drag-tilt', '0deg');
                                card.style.setProperty('--drag-lift', '0px');
                            });
                            suppressRackClick = true;
                            setTimeout(() => { suppressRackClick = false; }, 500);
                        }
                        rackDrag = null;
                    };
                    grid.addEventListener('pointerup', endRackDrag);
                    grid.addEventListener('pointercancel', endRackDrag);
                    grid.addEventListener('click', event => {
                        if (!suppressRackClick) return;
                        suppressRackClick = false;
                        event.preventDefault();
                        event.stopPropagation();
                    }, true);
                    let enteringCard = null;
                    itemsInCat.forEach(item => {
                        const isFav = item.isFavorite;
                        const card = document.createElement('div');
                        card.className = 'bg-white rounded-[1.5rem] shadow-sm border border-slate-100 relative group cursor-pointer transition-shadow duration-150 flex flex-col flex-none w-36 closet-hanging-item';
                        card.dataset.itemId = String(item.id);
                        if (pendingEntranceIds.has(String(item.id))) {
                            card.classList.add('closet-item-entering');
                            card.addEventListener('animationend', () => card.classList.remove('closet-item-entering'), { once: true });
                            pendingEntranceIds.delete(String(item.id));
                            enteringCard = card;
                        }
                        card.onclick = () => showDetail(item.id);

                        let visualHtml = `<div class="absolute inset-0 flex flex-col items-center justify-center drop-shadow-sm bg-slate-50"><span class="text-[6.5rem] mb-2 leading-none">${details.emoji}</span></div>`;
                        if (getItemImage(item)) {
                            visualHtml = `<img src="${getItemImage(item)}" class="closet-card-image" alt="${window.closetItemName?.(item.name) || item.name}">`;
                        }

                        card.innerHTML = `
                            <div class="closet-hanger" aria-hidden="true"><svg viewBox="0 0 144 90" focusable="false"><path d="M72 47L28 84q-3 6 3 6h82q6 0 3-6L72 47"/></svg></div><div class="closet-image-stage w-full pt-[125%] relative border-b border-slate-50 overflow-hidden bg-slate-50">
                                <button type="button" aria-label="${window.closetText?.(isFav ? '즐겨찾기 해제' : '즐겨찾기 추가') || (isFav ? '즐겨찾기 해제' : '즐겨찾기 추가')}" aria-pressed="${isFav}" class="absolute top-3 right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-rose-100 bg-rose-50 shadow-sm text-lg transition-transform duration-150 active:scale-90 hover:scale-110 ${isFav ? 'text-rose-600' : 'text-slate-500'}" 
                                        onclick="event.stopPropagation(); toggleFavorite('${item.id}')">
                                    <i class="fa-solid fa-heart"></i>
                                </button>
                                ${visualHtml}
                            </div>
                            <div class="p-4 bg-white flex flex-col gap-1 flex-1 justify-center relative">
                                <h4 class="font-extrabold text-sm text-slate-800 line-clamp-2 leading-relaxed break-keep">${window.closetItemName?.(item.name) || item.name}</h4>
                            </div>
                        `;
                        const cardImage = card.querySelector('.closet-card-image');
                        if (cardImage) {
                            cardImage.addEventListener('load', () => normalizeCardImage(cardImage), { once: true });
                            if (cardImage.complete) normalizeCardImage(cardImage);
                        }
                        grid.appendChild(card);
                    });
                    container.appendChild(section);
                    if (enteringCard) grid.scrollTo({ left: enteringCard.offsetLeft, behavior: 'smooth' });
                    else grid.scrollLeft = gridScrollLeft.get(grid.id) || 0;
                }
            });
        }

        window.toggleFavorite = function (id) {
            const item = ClosetState.clothingItems.find(i => i.id === id);
            if (item) {
                item.isFavorite = !item.isFavorite;
                ClosetState.saveLocalItems();
                const card = [...document.querySelectorAll('#closet-category-sections [data-item-id]')].find(node => node.dataset.itemId === String(id));
                if (card) {
                    const grid = card.parentElement;
                    const scrollLeft = grid.scrollLeft;
                    const favoriteButton = card.querySelector('button[aria-pressed]');
                    favoriteButton?.setAttribute('aria-pressed', String(item.isFavorite));
                    favoriteButton?.setAttribute('aria-label', window.closetText?.(item.isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가') || (item.isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'));
                    favoriteButton?.classList.toggle('text-rose-600', item.isFavorite);
                    favoriteButton?.classList.toggle('text-slate-500', !item.isFavorite);
                    const beforePositions = new Map([...grid.children].map(node => [node.dataset.itemId, node.getBoundingClientRect()]));
                    const sortedCards = [...grid.children].sort((a, b) => {
                        const aItem = ClosetState.clothingItems.find(clothing => String(clothing.id) === a.dataset.itemId);
                        const bItem = ClosetState.clothingItems.find(clothing => String(clothing.id) === b.dataset.itemId);
                        return Number(Boolean(bItem?.isFavorite)) - Number(Boolean(aItem?.isFavorite));
                    });
                    sortedCards.forEach(node => grid.appendChild(node));
                    grid.scrollLeft = scrollLeft;
                    sortedCards.forEach(node => {
                        const before = beforePositions.get(node.dataset.itemId);
                        const after = node.getBoundingClientRect();
                        if (!before) return;
                        const dx = before.left - after.left;
                        const dy = before.top - after.top;
                        if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
                        const baseTransform = getComputedStyle(node).transform;
                        const motion = node.animate([
                            { transform: `translate(${dx}px, ${dy}px) ${baseTransform}` },
                            { transform: baseTransform }
                        ], {
                            duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 180 : 520,
                            easing: 'cubic-bezier(.22,.75,.25,1)',
                            fill: 'both'
                        });
                        motion.onfinish = () => motion.cancel();
                    });
                }
                // Let the UI respond immediately; cloud sync runs in the background.
                ClosetState.saveUserData();
            }
        }

        window.showDetail = function (id) {
            const item = ClosetState.clothingItems.find(i => i.id === id);
            if (!item) return;
            const details = getCategoryDetails(item.category);
            const laundryGuide = window.closetLaundryGuide?.(item.category, item.name, item.laundryGuide) || item.laundryGuide || window.closetText?.('관리 정보가 없습니다.') || '관리 정보가 없습니다.';

            let visualHtml = `<div class="w-28 h-28 rounded-[1.2rem] flex items-center justify-center text-7xl shadow-inner border-2 border-white ${details.bg}">${details.emoji}</div>`;
            if (getItemImage(item)) {
                visualHtml = `<div class="closet-image-stage w-28 h-28 rounded-[1.2rem] overflow-hidden shadow-inner border-2 border-white bg-slate-100 flex-shrink-0"><img src="${getItemImage(item)}" class="w-full h-full object-contain bg-transparent"></div>`;
            }

            document.getElementById('detail-content').dataset.itemId = String(item.id);
            document.getElementById('detail-content').innerHTML = `
                <div class="flex items-center gap-5 mb-6 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                    ${visualHtml}
                    <div class="flex-1">
                        <span class="text-xs font-extrabold px-3 py-1 rounded-md inline-block mb-2 shadow-sm ${details.color}">${details.label}</span>
                        <h3 class="text-lg font-black text-slate-800 leading-tight break-keep">${window.closetItemName?.(item.name) || item.name}</h3>
                    </div>
                </div>
                
                <div class="bg-blue-50/50 rounded-3xl border border-blue-100 mb-6 shadow-sm overflow-hidden">
                    <h4 class="font-black text-blue-900 flex items-center gap-2 text-sm bg-blue-50 px-5 py-4 border-b border-blue-100">
                        <div class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm shadow-sm"><i class="fa-solid fa-hands-bubbles"></i></div>
                        ${window.closetText?.('전문가 세탁 및 보관 가이드') || '전문가 세탁 및 보관 가이드'}
                    </h4>
                    <div class="max-h-60 overflow-y-auto hide-scrollbar px-5 py-4"><div class="text-[13px] text-blue-900/80 font-bold whitespace-pre-wrap leading-loose">${laundryGuide}</div></div>
                </div>
                
                <button onclick="deleteItem('${item.id}')" class="w-full bg-white text-red-500 font-bold py-4 rounded-2xl hover:bg-red-50 transition border border-red-100 flex items-center justify-center gap-2 shadow-sm text-base">
                    <i class="fa-solid fa-trash-can"></i> ${window.closetText?.('이 의류 삭제하기') || '이 의류 삭제하기'}
                </button>
            `;
            document.getElementById('modal-detail').classList.remove('hidden');
        }

        window.deleteItem = async function (id) {
            ClosetUI.showConfirm(window.closetText?.("이 의류를 삭제하시겠습니까?") || "이 의류를 삭제하시겠습니까?", window.closetText?.("옷장에서 완전히 제거됩니다.") || "옷장에서 완전히 제거됩니다.", async () => {
                document.getElementById('modal-detail').classList.add('hidden');
                const leavingCard = [...document.querySelectorAll('#closet-category-sections [data-item-id]')].find(card => card.dataset.itemId === String(id));
                if (leavingCard) {
                    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    const currentTransform = getComputedStyle(leavingCard).transform;
                    const exitAnimation = leavingCard.animate([
                        { opacity: 1, transform: currentTransform },
                        { opacity: 0, transform: reducedMotion ? currentTransform : 'translateY(10px) scale(.94)' }
                    ], {
                        duration: reducedMotion ? 220 : 620,
                        easing: 'cubic-bezier(.16,.72,.22,1)',
                        fill: 'forwards'
                    });
                    try { await exitAnimation.finished; } catch (_) {}
                }
                ClosetState.clothingItems = ClosetState.clothingItems.filter(i => i.id !== id);
                ClosetState.saveLocalItems();
                await ClosetState.saveUserData();
                ClosetUI.showMessage(window.closetText?.('의류가 정상적으로 삭제되었습니다.') || '의류가 정상적으로 삭제되었습니다.', 'success');
                renderCloset();
            });
        }

        function renderRateList() {
            const container = document.getElementById('rate-item-list');
            container.innerHTML = '';

            if (ClosetState.clothingItems.length === 0) {
                container.innerHTML = `
                    <div class="text-slate-400 text-sm py-12 text-center bg-white rounded-3xl border border-slate-100 shadow-sm font-medium">
                        <i class="fa-solid fa-shirt text-4xl mb-4 text-slate-200"></i><br>
                        ${window.closetText?.('코디 평가를 위해 옷장에 옷을 먼저 등록해주세요.') || '코디 평가를 위해<br>옷장에 옷을 먼저 등록해주세요.'}
                    </div>`;
                return;
            }

            const categories = ['\uC0C1\uC758', '\uD558\uC758', '\uC544\uC6B0\uD130', '\uC6D0\uD53C\uC2A4', '\uC2E0\uBC1C'];

            categories.forEach(cat => {
                const itemsInCat = ClosetState.clothingItems.filter(i => i.category === cat).sort((a, b) => Number(Boolean(b.isFavorite)) - Number(Boolean(a.isFavorite)));
                if (itemsInCat.length > 0) {
                    const section = document.createElement('div');
                    section.className = 'space-y-3 mb-6';

                    const details = getCategoryDetails(cat);
                    const isRequired = (cat === '상의' || cat === '하의') ? `<span class="text-[10px] bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded font-bold ml-1">${window.closetText?.('필수') || '필수'}</span>` : '';

                    section.innerHTML = `<h4 class="text-sm font-black text-slate-800 px-1 flex items-center gap-1.5">${details.label} ${isRequired} <span class="text-[10px] text-slate-400 font-medium ml-auto">(${window.closetText?.('최대 1개') || '최대 1개'})</span></h4>`;

                    const listWrapper = document.createElement('div');
                    listWrapper.className = 'space-y-2.5';

                    const noneLabel = document.createElement('label');
                    noneLabel.className = 'flex items-center gap-3 p-3.5 border border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition bg-white text-xs text-slate-400 font-bold';
                    noneLabel.innerHTML = `
                        <input type="radio" name="rate-cat-${cat}" class="rate-item-radio text-indigo-600 focus:ring-indigo-500 w-5 h-5" data-category="${cat}" value="" checked>
                        <span>${window.closetText?.('선택 안 함') || '선택 안 함'}</span>
                    `;
                    listWrapper.appendChild(noneLabel);

                    itemsInCat.forEach(item => {
                        let thumbHtml = `<div class="w-12 h-12 rounded-xl flex items-center justify-center text-3xl shadow-inner border border-white flex-shrink-0 ${details.bg}">${details.emoji}</div>`;
                        if (getItemImage(item)) {
                            thumbHtml = `<div class="closet-image-stage w-12 h-12 rounded-xl overflow-hidden shadow-inner border border-white flex-shrink-0"><img src="${getItemImage(item)}" class="w-full h-full object-contain bg-transparent"></div>`;
                        }

                        const label = document.createElement('label');
                        label.className = 'flex items-center gap-3 p-3.5 border border-slate-100 rounded-2xl cursor-pointer hover:bg-slate-50 hover:border-indigo-200 transition bg-white shadow-sm font-bold group';
                        label.innerHTML = `
                            <input type="radio" name="rate-cat-${cat}" class="rate-item-radio w-5 h-5 text-indigo-600 focus:ring-indigo-500" data-category="${item.category}" value="${item.name}">
                            ${thumbHtml}
                            <div class="flex flex-col overflow-hidden">
                                <span class="text-[13px] text-slate-700 truncate group-hover:text-indigo-700 transition-colors">${window.closetItemName?.(item.name) || item.name}</span>
                            </div>
                        `;
                        listWrapper.appendChild(label);
                    });

                    section.appendChild(listWrapper);
                    container.appendChild(section);
                }
            });

            document.getElementById('rate-result-container').classList.add('hidden');
            document.getElementById('rate-result').innerHTML = '';
        }
    return { showAuthScreen, showMainScreen, renderCloset, renderRateList, markItemEntering };
})();

