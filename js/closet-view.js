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
            document.getElementById('user-title').innerText = `${ClosetState.currentUser}님의 옷장`;
            renderCloset();
        }

        function getCategoryDetails(category) {
            const map = {
                '상의': { emoji: '👕', label: '상의', color: 'text-sky-600 bg-sky-50', bg: 'bg-sky-100' },
                '하의': { emoji: '👖', label: '하의', color: 'text-blue-600 bg-blue-50', bg: 'bg-blue-100' },
                '아우터': { emoji: '🧥', label: '아우터', color: 'text-amber-600 bg-amber-50', bg: 'bg-amber-100' },
                '원피스': { emoji: '👗', label: '원피스/기타', color: 'text-fuchsia-600 bg-fuchsia-50', bg: 'bg-fuchsia-100' },
                '신발': { emoji: '👟', label: '신발', color: 'text-orange-600 bg-orange-50', bg: 'bg-orange-100' }
            };
            return map[category] || map['상의'];
        }

        function getFallbackImage(item) {
            const name = (item.name || "").toLowerCase().replace(/\s/g, "");
            const has = value => name.includes(value);
            const asset = file => {
                const ext = file.slice(file.lastIndexOf("."));
                const base = file.slice(0, file.lastIndexOf("."));
                const keepWhiteBackground = base === "\uAE34\uD314" || base === "\uBC18\uD314" || base === "\uC6B4\uB3D9\uD654";
                return "./images/" + encodeURIComponent(base + (/\.(jpg|jfif)$/i.test(file) && !keepWhiteBackground ? ".png" : ext));
            };
            if (has("\uAC00\uB514\uAC74")) return asset("\uAC00\uB514\uAC74.webp");
            if (has("\uB2C8\uD2B8")) return asset("\uB2C8\uD2B8.jfif");
            if (has("\uCCAD\uBC14\uC9C0")) return asset("\uCCAD\uBC14\uC9C0.jpg");
            if (has("\uAE34\uBC14\uC9C0")) return asset("\uAE34\uBC14\uC9C0.jpg");
            if (has("\uB3CC\uD540\uD32C\uCE20")) return asset("\uB3CC\uD540\uD32C\uCE20.jpg");
            if (has("\uBC18\uBC14\uC9C0")) return asset("\uBC18\uBC14\uC9C0.jfif");
            if (has("\uBC8C\uB8EC\uD32C\uCE20")) return asset("\uBC8C\uB8EC\uD32C\uCE20.jfif");
            if (has("\uCE74\uACE0\uBC14\uC9C0")) return asset("\uCE74\uACE0\uBC14\uC9C0.jfif");
            if (has("\uAE34\uD314")) return asset("\uAE34\uD314.jpg");
            if (has("\uBC18\uD314")) return asset("\uBC18\uD314.jfif");
            if (has("\uC6D0\uD53C\uC2A4")) return asset("\uC6D0\uD53C\uC2A4.webp");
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

        function removeLocalWebpBackground(image) {
            if (!image || !/\.webp(?:$|[?#])/i.test(image.src) || /\uC6D0\uD53C\uC2A4\.webp/i.test(decodeURIComponent(image.src))) return;
            if (image.dataset.bgCut) return;
            image.dataset.bgCut = '1';
            const process = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = image.naturalWidth;
                    canvas.height = image.naturalHeight;
                    const ctx = canvas.getContext('2d', { willReadFrequently: true });
                    ctx.drawImage(image, 0, 0);
                    const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const px = frame.data, w = canvas.width, h = canvas.height, count = w * h;
                    const edge = [0, (w - 1) * 4, (h * w - w) * 4, (count - 1) * 4];
                    const bg = [0, 1, 2].map(ch => Math.round(edge.reduce((sum, i) => sum + px[i + ch], 0) / edge.length));
                    const spread = Math.max(...edge.map(i => (Math.abs(px[i] - bg[0]) + Math.abs(px[i + 1] - bg[1]) + Math.abs(px[i + 2] - bg[2])) / 3));
                    if (spread > 28) return;
                    const seen = new Uint8Array(count), queue = new Int32Array(count);
                    let head = 0, tail = 0;
                    const add = i => { if (!seen[i]) { seen[i] = 1; queue[tail++] = i; } };
                    for (let x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
                    for (let y = 1; y < h - 1; y++) { add(y * w); add(y * w + w - 1); }
                    while (head < tail) {
                        const i = queue[head++], o = i * 4;
                        const d = (Math.abs(px[o] - bg[0]) + Math.abs(px[o + 1] - bg[1]) + Math.abs(px[o + 2] - bg[2])) / 3;
                        if (d > 32) continue;
                        px[o + 3] = 0;
                        const x = i % w, y = (i / w) | 0;
                        if (x) add(i - 1); if (x + 1 < w) add(i + 1); if (y) add(i - w); if (y + 1 < h) add(i + w);
                    }
                    ctx.putImageData(frame, 0, 0);
                    image.src = canvas.toDataURL('image/png');
                } catch (_) { /* Keep the original image if the browser cannot decode it. */ }
            };
            if (image.complete && image.naturalWidth) process();
            else image.addEventListener('load', process, { once: true });
        }

        let activeClosetCategory = '\uC804\uCCB4';

        function renderCloset() {
            const container = document.getElementById('closet-category-sections');
            container.innerHTML = '';
            const filterContainer = document.getElementById('closet-category-filters');
            const allItems = ClosetState.clothingItems;
            const categoryNames = ['\uC0C1\uC758', '\uD558\uC758', '\uC544\uC6B0\uD130', '\uC6D0\uD53C\uC2A4', '\uC2E0\uBC1C'];
            allItems.forEach(item => { if (item.category && !categoryNames.includes(item.category)) categoryNames.push(item.category); });
            const allLabel = '\uC804\uCCB4';
            if (!categoryNames.includes(activeClosetCategory) && activeClosetCategory !== allLabel) activeClosetCategory = allLabel;
            filterContainer.innerHTML = '';
            [allLabel, ...categoryNames].forEach(category => {
                const count = category === allLabel ? allItems.length : allItems.filter(item => item.category === category).length;
                const button = document.createElement('button');
                button.type = 'button';
                button.className = `shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${activeClosetCategory === category ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`;
                button.setAttribute('aria-pressed', String(activeClosetCategory === category));
                button.textContent = `${category} ${count}`;
                button.onclick = () => { activeClosetCategory = category; renderCloset(); };
                filterContainer.appendChild(button);
            });
            const visibleItems = activeClosetCategory === allLabel ? allItems : allItems.filter(item => item.category === activeClosetCategory);
            document.getElementById('item-count').innerText = visibleItems.length;

            if (allItems.length === 0) {
                container.innerHTML = `
                    <div class="flex flex-col items-center justify-center py-24 text-slate-400 bg-white rounded-[2rem] border border-slate-100 shadow-sm mt-4">
                        <div class="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-5 text-6xl shadow-inner"><svg class="w-14 h-14 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Clothes hanger" role="img"><path d="M12 11V8a2.5 2.5 0 1 0-2.5-2.5"/><path d="m12 11 8.8 5.9a1.2 1.2 0 0 1-.7 2.2H3.9a1.2 1.2 0 0 1-.7-2.2L12 11Z"/></svg></div>
                        <p class="font-extrabold text-slate-600 text-lg">옷장이 텅 비었어요.</p>
                        <p class="text-xs mt-2 font-medium text-slate-400">+ 버튼을 눌러 내 옷을 등록해보세요!</p>
                    </div>
                `;
                return;
            }

            const categories = [...new Set(visibleItems.map(item => item.category))];

            categories.forEach(cat => {
                const itemsInCat = visibleItems.filter(i => i.category === cat);
                if (itemsInCat.length > 0) {
                    const details = getCategoryDetails(cat);
                    const section = document.createElement('div');
                    section.className = 'space-y-4';

                    section.innerHTML = `
                        <div class="flex items-center justify-between pb-2 border-b border-slate-200/60">
                            <div class="flex items-center gap-2.5">
                                <span class="text-2xl">${details.emoji}</span>
                                <h3 class="font-extrabold text-slate-800 text-lg">${cat}</h3>
                            </div>
                            <span class="text-[11px] font-extrabold ${details.color} px-2.5 py-1 rounded-lg">${itemsInCat.length} Items</span>
                        </div>
                        <div class="grid grid-cols-2 gap-4" id="cat-grid-${cat}"></div>
                    `;
                    container.appendChild(section);

                    const grid = section.querySelector(`#cat-grid-${cat}`);
                    itemsInCat.forEach(item => {
                        const isFav = item.isFavorite;
                        const card = document.createElement('div');
                        card.className = 'bg-white rounded-[1.5rem] shadow-sm border border-slate-100 overflow-hidden relative group cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1';
                        card.onclick = () => showDetail(item.id);

                        let visualHtml = `<div class="absolute inset-0 flex flex-col items-center justify-center drop-shadow-sm transform group-hover:scale-105 transition duration-500 bg-slate-50"><span class="text-[6.5rem] mb-2 leading-none">${details.emoji}</span></div>`;
                        if (getItemImage(item)) {
                            visualHtml = `<img src="${getItemImage(item)}" class="absolute inset-0 w-full h-full object-contain bg-transparent transform group-hover:scale-105 transition duration-500" alt="${item.name}">`;
                        }

                        card.innerHTML = `
                            <div class="w-full pt-[100%] relative border-b border-slate-50 overflow-hidden bg-slate-50">
                                <button class="absolute top-3 right-3 text-2xl z-10 transition transform active:scale-90 hover:scale-110 drop-shadow-lg ${isFav ? 'text-pink-500' : 'text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] hover:text-pink-300'}" 
                                        onclick="event.stopPropagation(); toggleFavorite('${item.id}')">
                                    <i class="fa-solid fa-heart"></i>
                                </button>
                                ${visualHtml}
                            </div>
                            <div class="p-4 bg-white flex flex-col gap-1 flex-1 justify-center relative">
                                <h4 class="font-extrabold text-sm text-slate-800 line-clamp-2 leading-relaxed break-keep">${item.name}</h4>
                            </div>
                        `;
                        grid.appendChild(card);
                        removeLocalWebpBackground(card.querySelector('img'));
                    });
                }
            });
        }

        window.toggleFavorite = async function (id) {
            const item = ClosetState.clothingItems.find(i => i.id === id);
            if (item) {
                item.isFavorite = !item.isFavorite;
                ClosetState.saveLocalItems();
                await ClosetState.saveUserData();
                renderCloset();
            }
        }

        window.showDetail = function (id) {
            const item = ClosetState.clothingItems.find(i => i.id === id);
            if (!item) return;
            const details = getCategoryDetails(item.category);

            let visualHtml = `<div class="w-28 h-28 rounded-[1.2rem] flex items-center justify-center text-7xl shadow-inner border-2 border-white ${details.bg}">${details.emoji}</div>`;
            if (getItemImage(item)) {
                visualHtml = `<div class="w-28 h-28 rounded-[1.2rem] overflow-hidden shadow-inner border-2 border-white bg-slate-100 flex-shrink-0"><img src="${getItemImage(item)}" class="w-full h-full object-contain bg-transparent"></div>`;
            }

            document.getElementById('detail-content').innerHTML = `
                <div class="flex items-center gap-5 mb-6 bg-slate-50 p-4 rounded-3xl border border-slate-100">
                    ${visualHtml}
                    <div class="flex-1">
                        <span class="text-xs font-extrabold px-3 py-1 rounded-md inline-block mb-2 shadow-sm ${details.color}">${item.category}</span>
                        <h3 class="text-lg font-black text-slate-800 leading-tight break-keep">${item.name}</h3>
                    </div>
                </div>
                
                <div class="bg-blue-50/50 p-5 rounded-3xl border border-blue-100 mb-6 shadow-sm max-h-60 overflow-y-auto hide-scrollbar">
                    <h4 class="font-black text-blue-900 mb-3 flex items-center gap-2 text-sm sticky top-0 bg-blue-50/90 py-2 backdrop-blur-sm">
                        <div class="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm shadow-sm"><i class="fa-solid fa-hands-bubbles"></i></div>
                        전문가 세탁 및 보관 가이드
                    </h4>
                    <div class="text-[13px] text-blue-900/80 font-bold whitespace-pre-wrap leading-loose">${item.laundryGuide || "관리 정보가 없습니다."}</div>
                </div>
                
                <button onclick="deleteItem('${item.id}')" class="w-full bg-white text-red-500 font-bold py-4 rounded-2xl hover:bg-red-50 transition border border-red-100 flex items-center justify-center gap-2 shadow-sm text-base">
                    <i class="fa-solid fa-trash-can"></i> 이 의류 삭제하기
                </button>
            `;
            removeLocalWebpBackground(document.querySelector('#detail-content img'));
            document.getElementById('modal-detail').classList.remove('hidden');
        }

        window.deleteItem = async function (id) {
            ClosetUI.showConfirm("이 의류를 삭제하시겠습니까?", "옷장에서 완전히 제거됩니다.", async () => {
                ClosetState.clothingItems = ClosetState.clothingItems.filter(i => i.id !== id);
                ClosetState.saveLocalItems();
                await ClosetState.saveUserData();
                document.getElementById('modal-detail').classList.add('hidden');
                ClosetUI.showMessage('의류가 정상적으로 삭제되었습니다.', 'success');
                renderCloset();
            });
        }

        function renderRateList() {
            const container = document.getElementById('rate-item-list');
            container.innerHTML = '';
            const filterContainer = document.getElementById('closet-category-filters');
            const allItems = ClosetState.clothingItems;
            const categoryNames = ['\uC0C1\uC758', '\uD558\uC758', '\uC544\uC6B0\uD130', '\uC6D0\uD53C\uC2A4', '\uC2E0\uBC1C'];
            allItems.forEach(item => { if (item.category && !categoryNames.includes(item.category)) categoryNames.push(item.category); });
            const allLabel = '\uC804\uCCB4';
            if (!categoryNames.includes(activeClosetCategory) && activeClosetCategory !== allLabel) activeClosetCategory = allLabel;
            filterContainer.innerHTML = '';
            [allLabel, ...categoryNames].forEach(category => {
                const count = category === allLabel ? allItems.length : allItems.filter(item => item.category === category).length;
                const button = document.createElement('button');
                button.type = 'button';
                button.className = `shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${activeClosetCategory === category ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'}`;
                button.setAttribute('aria-pressed', String(activeClosetCategory === category));
                button.textContent = `${category} ${count}`;
                button.onclick = () => { activeClosetCategory = category; renderCloset(); };
                filterContainer.appendChild(button);
            });
            const visibleItems = activeClosetCategory === allLabel ? allItems : allItems.filter(item => item.category === activeClosetCategory);
            document.getElementById('item-count').innerText = visibleItems.length;

            if (allItems.length === 0) {
                container.innerHTML = `
                    <div class="text-slate-400 text-sm py-12 text-center bg-white rounded-3xl border border-slate-100 shadow-sm font-medium">
                        <i class="fa-solid fa-shirt text-4xl mb-4 text-slate-200"></i><br>
                        코디 평가를 위해<br>옷장에 옷을 먼저 등록해주세요.
                    </div>`;
                return;
            }

            const categories = [...new Set(visibleItems.map(item => item.category))];

            categories.forEach(cat => {
                const itemsInCat = visibleItems.filter(i => i.category === cat);
                if (itemsInCat.length > 0) {
                    const section = document.createElement('div');
                    section.className = 'space-y-3 mb-6';

                    const details = getCategoryDetails(cat);
                    const isRequired = (cat === '상의' || cat === '하의') ? '<span class="text-[10px] bg-pink-100 text-pink-600 px-1.5 py-0.5 rounded font-bold ml-1">필수</span>' : '';

                    section.innerHTML = `<h4 class="text-sm font-black text-slate-800 px-1 flex items-center gap-1.5"><span class="text-xl">${details.emoji}</span> ${cat} ${isRequired} <span class="text-[10px] text-slate-400 font-medium ml-auto">(최대 1개)</span></h4>`;

                    const listWrapper = document.createElement('div');
                    listWrapper.className = 'space-y-2.5';

                    const noneLabel = document.createElement('label');
                    noneLabel.className = 'flex items-center gap-3 p-3.5 border border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition bg-white text-xs text-slate-400 font-bold';
                    noneLabel.innerHTML = `
                        <input type="radio" name="rate-cat-${cat}" class="rate-item-radio text-indigo-600 focus:ring-indigo-500 w-5 h-5" data-category="${cat}" value="" checked>
                        <span>선택 안 함</span>
                    `;
                    listWrapper.appendChild(noneLabel);

                    itemsInCat.forEach(item => {
                        let thumbHtml = `<div class="w-12 h-12 rounded-xl flex items-center justify-center text-3xl shadow-inner border border-white flex-shrink-0 ${details.bg}">${details.emoji}</div>`;
                        if (getItemImage(item)) {
                            thumbHtml = `<div class="w-12 h-12 rounded-xl overflow-hidden shadow-inner border border-white flex-shrink-0"><img src="${getItemImage(item)}" class="w-full h-full object-contain bg-transparent"></div>`;
                        }

                        const label = document.createElement('label');
                        label.className = 'flex items-center gap-3 p-3.5 border border-slate-100 rounded-2xl cursor-pointer hover:bg-slate-50 hover:border-indigo-200 transition bg-white shadow-sm font-bold group';
                        label.innerHTML = `
                            <input type="radio" name="rate-cat-${cat}" class="rate-item-radio w-5 h-5 text-indigo-600 focus:ring-indigo-500" data-category="${item.category}" value="${item.name}">
                            ${thumbHtml}
                            <div class="flex flex-col overflow-hidden">
                                <span class="text-[13px] text-slate-700 truncate group-hover:text-indigo-700 transition-colors">${item.name}</span>
                            </div>
                        `;
                        listWrapper.appendChild(label);
                        removeLocalWebpBackground(label.querySelector('img'));
                    });

                    section.appendChild(listWrapper);
                    container.appendChild(section);
                }
            });

            document.getElementById('rate-result-container').classList.add('hidden');
            document.getElementById('rate-result').innerHTML = '';
        }
    return { showAuthScreen, showMainScreen, renderCloset, renderRateList };
})();

