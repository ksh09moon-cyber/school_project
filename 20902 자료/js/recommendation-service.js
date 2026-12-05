window.ClosetRecommendations = (() => {
// 철저하게 고정된 일관성 있는 느좋 패션 평가 로직 (랜덤 방지)
        function generateFixedRateResult(selectedMap) {
            const t = key => window.closetText?.(key) || key;
            let topName = selectedMap['상의'] || selectedMap['원피스'] || '상의';
            let bottomName = selectedMap['하의'] || '하의';
            const topDisplayName = window.closetItemName?.(topName) || topName;
            const bottomDisplayName = window.closetItemName?.(bottomName) || bottomName;

            // 이름들의 글자 길이와 코드 조합으로 고정된 점수 산출 (항상 동일한 조합은 동일 점수)
            let hash = (topName + bottomName).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
            let fitScore = 88 + (hash % 10); // 88~97점 고정
            let colorScore = 85 + ((hash * 3) % 13); // 85~97점 고정
            let trendScore = 90 + ((hash * 7) % 9); // 90~98점 고정
            let totalScore = Math.floor((fitScore + colorScore + trendScore) / 3);

            return `
                <div class="flex items-center justify-between pb-4 border-b border-pink-100">
                    <div>
                        <span class="font-extrabold text-slate-800 text-lg block">⭐ ${t('느좋 종합 점수')}</span>
                        <span class="text-xs text-slate-400 font-medium">${topDisplayName} & ${bottomDisplayName} ${t('조합 분석')}</span>
                    </div>
                    <span class="text-3xl font-black text-pink-500 bg-pink-50 px-4 py-2 rounded-2xl border border-pink-100">${totalScore}<span class="text-base font-bold text-pink-300">${t('점')}</span></span>
                </div>
                <div class="space-y-3 pt-3">
                    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between items-center">
                            <span><i class="fa-solid fa-ruler-combined text-slate-400 mr-1"></i> ${t('핏')}</span>
                            <span class="text-pink-500 font-extrabold bg-white px-2 py-0.5 rounded-lg border border-slate-200">${fitScore}${t('점')}</span>
                        </p>
                        <p class="text-xs text-slate-600 leading-relaxed font-medium">${t('상의와 하의의 실루엣과 길이 균형이 좋습니다.')}</p>
                    </div>
                    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between items-center">
                            <span><i class="fa-solid fa-palette text-slate-400 mr-1"></i> ${t('색 조합')}</span>
                            <span class="text-pink-500 font-extrabold bg-white px-2 py-0.5 rounded-lg border border-slate-200">${colorScore}${t('점')}</span>
                        </p>
                        <p class="text-xs text-slate-600 leading-relaxed font-medium">${t('자연스러운 색상 조화가 세련된 분위기를 완성합니다.')}</p>
                    </div>
                    <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between items-center">
                            <span><i class="fa-solid fa-fire text-slate-400 mr-1"></i> ${t('트렌드 감도')}</span>
                            <span class="text-pink-500 font-extrabold bg-white px-2 py-0.5 rounded-lg border border-slate-200">${trendScore}${t('점')}</span>
                        </p>
                        <p class="text-xs text-slate-600 leading-relaxed font-medium">${t('현재 데일리 룩 트렌드에 잘 어울리는 스타일입니다.')}</p>
                    </div>
                </div>
            `;
        }

        function generateDynamicRecResultLegacy(payload) {
            const t = key => window.closetText?.(key) || key;
            const closet = [...payload.closet].sort((a, b) => Number(Boolean(b.isFavorite)) - Number(Boolean(a.isFavorite)));
            const top = closet.find(i => i.category === '상의') || closet.find(i => i.category === '원피스') || { name: '베이직 셔츠' };
            const bottom = closet.find(i => i.category === '하의') || { name: '와이드 팬츠' };
            const outer = closet.find(i => i.category === '아우터');
            const shoes = closet.find(i => i.category === '신발');

            let outerHtml = outer ? `<br><span class="text-amber-600 font-extrabold mt-1 inline-block">${t('아우터')}: ${window.closetItemName?.(outer.name) || outer.name}</span>` : '';
            let shoesHtml = shoes ? `<br><span class="text-orange-600 font-extrabold mt-1 inline-block">${t('신발')}: ${window.closetItemName?.(shoes.name) || shoes.name}</span>` : '';

            return `
                <div class="space-y-4">
                    <div class="bg-indigo-50/80 p-4 rounded-2xl border border-indigo-100">
                        <p class="font-extrabold text-indigo-900 text-sm mb-1.5 flex items-center gap-2"><i class="fa-solid fa-location-dot"></i> ${t('분석 상황')}: ${payload.occasion} (${payload.weather})</p>
                    </div>
                    <div class="space-y-3">
                        <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                            <p class="font-extrabold text-slate-800 text-sm mb-2 relative z-10 leading-relaxed">
                                ${t('상의')}: <span class="text-blue-600">${window.closetItemName?.(top.name) || top.name}</span><br>
                                ${t('하의')}: <span class="text-emerald-600">${window.closetItemName?.(bottom.name) || bottom.name}</span>
                                ${outerHtml}
                                ${shoesHtml}
                            </p>
                            <div class="mt-4 pt-3 border-t border-slate-100 space-y-1.5 relative z-10">
                                <p class="text-xs text-slate-600 font-medium">✔️ '${payload.weather}' ${t('보온 및 통기성을 고려한 코디입니다.')}</p>
                                <p class="text-xs text-slate-600 font-medium">✔️ '${payload.occasion}' ${t('장소와 활동에 어울리는 스타일입니다.')}</p>
                            </div>
                        </div>
                        <div class="bg-gradient-to-r from-slate-900 to-slate-800 p-4 rounded-2xl text-white text-xs font-bold shadow-lg mt-2 text-center">
                            <span class="text-pink-300">VIBE:</span> ${payload.occasion} · ${t('센스 만점 스타일링')} 🎧✨
                        </div>
                    </div>
                </div>
            `;
        }

        function generateDynamicRecResult(payload) {
            const t = key => window.closetText?.(key) || key;
            const closet = Array.isArray(payload.closet) ? payload.closet : [];
            const weather = String(payload.weather || '').trim();
            const occasion = String(payload.occasion || '').trim();
            const weatherText = weather.toLocaleLowerCase();
            const occasionText = occasion.toLocaleLowerCase();
            const hasAny = (value, words) => words.some(word => value.includes(word));
            const context = {
                cold: hasAny(weatherText, ['\uCD94\uC6CC', '\uD55C\uD30C', '\uCD94\uC6B4', 'cold', 'chilly', 'winter', '\u5BD2', '\u51B7', '\u96EA']),
                hot: hasAny(weatherText, ['\uB354\uC6CC', '\uB354\uC6B4', '\uD3ED\uC5FC', 'hot', 'heat', 'summer', '\u6691', '\u708E\u70ED']),
                rain: hasAny(weatherText, ['\uBE44', '\uC7A5\uB9C8', 'rain', 'rainy', '\u96E8', '\u6885\u96E8']),
                formal: hasAny(occasionText, ['\uCD9C\uADFC', '\uBA74\uC811', '\uC815\uC7A5', '\uACA9\uC2DD', 'formal', 'office', 'meeting', 'business', '\u901A\u52E4', '\u9762\u63A5']),
                date: hasAny(occasionText, ['\uB370\uC774\uD2B8', '\uC18C\uAC1C\uD305', '\uAE30\uB150\uC77C', 'date', '\u30C7\u30FC\u30C8']),
                sport: hasAny(occasionText, ['\uC6B4\uB3D9', '\uD5EC\uC2A4', '\uB7EC\uB2DD', 'gym', 'workout', 'running', 'exercise', '\u904B\u52D5', '\u8FD0\u52A8']),
                outdoor: hasAny(occasionText, ['\uCEA0\uD551', '\uB4F1\uC0B0', '\uC5EC\uD589', '\uC57C\uC678', 'camping', 'hiking', 'outdoor', 'travel', '\u65C5\u884C', '\u6237\u5916'])
            };
            const category = {
                top: '\uC0C1\uC758', bottom: '\uD558\uC758', outer: '\uC544\uC6B0\uD130', dress: '\uC6D0\uD53C\uC2A4', shoes: '\uC2E0\uBC1C'
            };
            const keywords = {
                warm: ['\uD328\uB529', '\uCF54\uD2B8', '\uB2C8\uD2B8', '\uC6B8', '\uAE30\uBAA8', '\uAE34\uD314', '\uAE34\uBC14\uC9C0', 'puffer', 'fleece', 'wool', 'coat', 'knit', '\u30B3\u30FC\u30C8', '\u30CB\u30C3\u30C8'],
                cool: ['\uBC18\uD314', '\uBC18\uBC14\uC9C0', '\uB9B0\uB128', '\uBBFC\uC18C\uB9E4', 'linen', 'short sleeve', 'shorts', 'tank', '\u9EBB', '\u30EA\u30CD\u30F3'],
                waterproof: ['\uBC29\uC218', '\uB808\uC778', '\uC7A5\uD654', '\uD06C\uB85D\uC2A4', 'waterproof', 'raincoat', 'crocs', '\u9577\u9774', '\u96E8\u9774'],
                formal: ['\uC815\uC7A5', '\uC154\uCE20', '\uC2AC\uB799\uC2A4', '\uAD6C\uB450', '\uBE14\uB808\uC774\uC800', 'suit', 'shirt', 'slacks', 'blazer', 'dress shoes'],
                casual: ['\uCCAD\uBC14\uC9C0', '\uD2F0\uC154\uCE20', '\uC6B4\uB3D9\uD654', '\uB2C8\uD2B8', 'jeans', 't-shirt', 'sneakers', 'casual'],
                date: ['\uC6D0\uD53C\uC2A4', '\uC2A4\uCEE4\uD2B8', '\uBE14\uB77C\uC6B0\uC2A4', '\uC6D0\uD53C\uC2A4', 'dress', 'skirt', 'blouse', '\u30EF\u30F3\u30D4\u30FC\u30B9'],
                sport: ['\uC6B4\uB3D9\uBCF5', '\uB808\uAE45\uC2A4', '\uC6B4\uB3D9\uD654', 'sportswear', 'leggings', 'running', 'sneakers'],
                outdoor: ['\uC544\uC6B0\uD130', '\uBC14\uB78C\uB9C9\uC774', '\uB4F1\uC0B0\uD654', '\uC6B4\uB3D9\uD654', 'jacket', 'windbreaker', 'hiking', 'boots']
            };
            const hash = text => [...text].reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 7);
            const scoreItem = item => {
                const name = String(item.name || '').toLocaleLowerCase();
                const type = item.category;
                let score = item.isFavorite ? 2 : 0;
                if (context.cold) {
                    if (type === category.outer) score += 4;
                    if (hasAny(name, keywords.warm)) score += 5;
                    if (hasAny(name, keywords.cool)) score -= 4;
                }
                if (context.hot) {
                    if (type === category.outer) score -= 6;
                    if (hasAny(name, keywords.cool)) score += 5;
                    if (hasAny(name, keywords.warm)) score -= 4;
                }
                if (context.rain) {
                    if (hasAny(name, keywords.waterproof)) score += 6;
                    if (type === category.outer) score += 1;
                }
                if (context.formal) {
                    if (hasAny(name, keywords.formal)) score += 6;
                    if (hasAny(name, keywords.sport)) score -= 3;
                }
                if (context.date && hasAny(name, keywords.date)) score += 7;
                if (context.sport && hasAny(name, keywords.sport)) score += 8;
                if (context.outdoor) {
                    if (hasAny(name, keywords.outdoor)) score += 5;
                    if (type === category.outer) score += 3;
                }
                return score + (hash(`${weather}|${occasion}|${item.id || item.name}`) % 100) / 100;
            };
            const best = type => closet.filter(item => item.category === type).sort((a, b) => scoreItem(b) - scoreItem(a))[0] || null;
            const top = best(category.top);
            const bottom = best(category.bottom);
            const dress = best(category.dress);
            const outerCandidate = best(category.outer);
            const shoes = best(category.shoes);
            const useDress = !!dress && (context.date || context.formal) && (!top || scoreItem(dress) >= scoreItem(top) + 2);
            const outer = outerCandidate && (context.cold || context.rain || context.outdoor || context.formal) ? outerCandidate : null;
            const topName = item => item ? (window.closetItemName?.(item.name) || item.name) : t('\uC0C1\uC758');
            const bottomName = item => item ? (window.closetItemName?.(item.name) || item.name) : t('\uD558\uC758');
            const lang = document.documentElement.lang.startsWith('ja') ? 'ja' : document.documentElement.lang.startsWith('zh') ? 'zh' : document.documentElement.lang.startsWith('en') ? 'en' : 'ko';
            const weatherReason = context.cold
                ? { ko: '\uCD94\uC6B4 \uB0A0\uC528\uC5D0 \uB300\uBE44\uD574 \uBCF4\uC628\uC131\uC744 \uC6B0\uC120\uD588\uC5B4\uC694.', en: 'Prioritized warmth for the cold weather.', ja: '\u5BD2\u3055\u306B\u5099\u3048\u3066\u4FDD\u6E29\u6027\u3092\u512A\u5148\u3057\u307E\u3057\u305F\u3002', zh: '\u9488\u5BF9\u5BD2\u51B7\u5929\u6C14\u4F18\u5148\u8003\u8651\u4E86\u4FDD\u6696\u6027\u3002' }[lang]
                : context.hot
                    ? { ko: '\uB354\uC6B4 \uB0A0\uC528\uC5D0 \uB9DE\uCDB0 \uAC00\uBC85\uACE0 \uC2DC\uC6D0\uD55C \uC544\uC774\uD15C\uC744 \uC6B0\uC120\uD588\uC5B4\uC694.', en: 'Prioritized light, breathable pieces for the heat.', ja: '\u6691\u3055\u306B\u5408\u308F\u305B\u3066\u8EFD\u304F\u6DBC\u3057\u3044\u670D\u3092\u512A\u5148\u3057\u307E\u3057\u305F\u3002', zh: '\u6839\u636E\u708E\u70ED\u5929\u6C14\u4F18\u5148\u9009\u62E9\u4E86\u8F7B\u8584\u900F\u6C14\u7684\u8863\u7269\u3002' }[lang]
                    : context.rain
                        ? { ko: '\uBE44\uC5D0 \uB300\uBE44\uD574 \uC2E0\uBC1C\uACFC \uC544\uC6B0\uD130\uB97C \uACE0\uB974\uACE0 \uC788\uC5B4\uC694.', en: 'Considered rain-friendly shoes and outerwear.', ja: '\u96E8\u306B\u5099\u3048\u3066\u9774\u3068\u30A2\u30A6\u30BF\u30FC\u3092\u9078\u3073\u307E\u3057\u305F\u3002', zh: '\u8003\u8651\u5230\u964D\u96E8\uFF0C\u4F18\u5148\u642D\u914D\u4E86\u5408\u9002\u7684\u978B\u5B50\u548C\u5916\u5957\u3002' }[lang]
                        : { ko: '\uC785\uB825\uD55C \uB0A0\uC528\uC5D0 \uC5B4\uC6B8\uB9AC\uB294 \uC544\uC774\uD15C\uC744 \uACE8\uB790\uC5B4\uC694.', en: 'Selected pieces to suit the weather you entered.', ja: '\u5165\u529B\u3055\u308C\u305F\u5929\u6C17\u306B\u5408\u3046\u670D\u3092\u9078\u3073\u307E\u3057\u305F\u3002', zh: '\u6839\u636E\u8F93\u5165\u7684\u5929\u6C14\u9009\u62E9\u4E86\u5408\u9002\u7684\u8863\u7269\u3002' }[lang];
            const occasionReason = context.sport
                ? { ko: '\uC6B4\uB3D9\uD558\uAE30 \uD3B8\uD558\uB3C4\uB85D \uC2A4\uD3EC\uCE20\uC6E8\uC5B4\uC640 \uC6B4\uB3D9\uD654\uB97C \uC6B0\uC120\uD588\uC5B4\uC694.', en: 'Prioritized flexible sportswear and sneakers for your activity.', ja: '\u904B\u52D5\u3057\u3084\u3059\u3044\u30B9\u30DD\u30FC\u30C4\u30A6\u30A7\u30A2\u3068\u30B9\u30CB\u30FC\u30AB\u30FC\u3092\u512A\u5148\u3057\u307E\u3057\u305F\u3002', zh: '\u4E3A\u4E86\u65B9\u4FBF\u6D3B\u52A8\uFF0C\u4F18\u5148\u9009\u62E9\u4E86\u8FD0\u52A8\u670D\u548C\u8FD0\u52A8\u978B\u3002' }[lang]
                : context.formal
                    ? { ko: '\uACA9\uC2DD \uC788\uB294 \uC57D\uC18D\uC5D0 \uB9DE\uAC8C \uB2E8\uC815\uD55C \uC544\uC774\uD15C\uC744 \uC6B0\uC120\uD588\uC5B4\uC694.', en: 'Prioritized polished pieces for your formal plans.', ja: '\u304D\u3061\u3093\u3068\u3057\u305F\u4E88\u5B9A\u306B\u5408\u308F\u305B\u3066\u3001\u4E0A\u54C1\u306A\u670D\u3092\u512A\u5148\u3057\u307E\u3057\u305F\u3002', zh: '\u6839\u636E\u6B63\u5F0F\u573A\u5408\u4F18\u5148\u9009\u62E9\u4E86\u6574\u6D01\u7684\u642D\u914D\u3002' }[lang]
                    : context.date
                        ? { ko: '\uB370\uC774\uD2B8\uC5D0 \uC5B4\uC6B8\uB9AC\uB294 \uC2A4\uD0C0\uC77C\uC744 \uC6B0\uC120\uD588\uC5B4\uC694.', en: 'Prioritized a date-ready look from your closet.', ja: '\u30C7\u30FC\u30C8\u306B\u5408\u3046\u30B9\u30BF\u30A4\u30EB\u3092\u512A\u5148\u3057\u307E\u3057\u305F\u3002', zh: '\u4F18\u5148\u9009\u62E9\u4E86\u9002\u5408\u7EA6\u4F1A\u7684\u642D\u914D\u3002' }[lang]
                        : { ko: '\uC785\uB825\uD55C \uC57D\uC18D\uC5D0 \uB9DE\uB294 \uC2A4\uD0C0\uC77C\uC744 \uACE8\uB790\uC5B4\uC694.', en: 'Selected a look for the occasion you entered.', ja: '\u5165\u529B\u3055\u308C\u305F\u4E88\u5B9A\u306B\u5408\u3046\u30B9\u30BF\u30A4\u30EB\u3092\u9078\u3073\u307E\u3057\u305F\u3002', zh: '\u6839\u636E\u8F93\u5165\u7684\u7EA6\u4F1A\u9009\u62E9\u4E86\u5408\u9002\u7684\u98CE\u683C\u3002' }[lang];
            const outerHtml = outerCandidate ? `<br><span class="text-amber-600 font-extrabold mt-1 inline-block">${t(category.outer)}: ${window.closetItemName?.(outerCandidate.name) || outerCandidate.name}</span>` : '';
            const shoesHtml = shoes ? `<br><span class="text-orange-600 font-extrabold mt-1 inline-block">${t(category.shoes)}: ${window.closetItemName?.(shoes.name) || shoes.name}</span>` : '';
            const outfit = useDress
                ? `${t(category.dress)}: <span class="text-fuchsia-600">${window.closetItemName?.(dress.name) || dress.name}</span>`
                : `${t(category.top)}: <span class="text-blue-600">${topName(top)}</span><br>${t(category.bottom)}: <span class="text-emerald-600">${bottomName(bottom)}</span>`;
            return `
                <div class="space-y-4">
                    <div class="bg-indigo-50/80 p-4 rounded-2xl border border-indigo-100">
                        <p class="font-extrabold text-indigo-900 text-sm mb-1.5 flex items-center gap-2"><i class="fa-solid fa-location-dot"></i> ${t('\uBD84\uC11D \uC0C1\uD669')}: ${occasion} (${weather})</p>
                    </div>
                    <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                        <p class="font-extrabold text-slate-800 text-sm mb-2 leading-relaxed">${outfit}${outerHtml}${shoesHtml}</p>
                        <div class="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                            <p class="text-xs text-slate-600 font-medium">${weatherReason}</p>
                            <p class="text-xs text-slate-600 font-medium">${occasionReason}</p>
                        </div>
                    </div>
                </div>
            `;
        }
    return { generateFixedRateResult, generateDynamicRecResult };
})();
