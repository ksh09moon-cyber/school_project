window.ClosetRecommendations = (() => {
    function generateFixedRateResult(selectedMap) {
        const topName = selectedMap['상의'] || selectedMap['원피스'] || '상의';
        const bottomName = selectedMap['하의'] || '하의';
        const hash = (topName + bottomName).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const fitScore = 88 + (hash % 10);
        const colorScore = 85 + ((hash * 3) % 13);
        const trendScore = 90 + ((hash * 7) % 9);
        const totalScore = Math.floor((fitScore + colorScore + trendScore) / 3);
        return `
            <div class="flex items-center justify-between pb-4 border-b border-pink-100">
                <div><span class="font-extrabold text-slate-800 text-lg block">코디 종합 점수</span><span class="text-xs text-slate-400 font-medium">${topName} & ${bottomName} 조합 분석</span></div>
                <span class="text-3xl font-black text-pink-500 bg-pink-50 px-4 py-2 rounded-2xl border border-pink-100">${totalScore}<span class="text-base font-bold text-pink-300">점</span></span>
            </div>
            <div class="space-y-3 pt-3">
                <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100"><p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between">핏 <span class="text-pink-500">${fitScore}점</span></p></div>
                <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100"><p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between">색 조합 <span class="text-pink-500">${colorScore}점</span></p></div>
                <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100"><p class="font-bold text-slate-800 text-sm mb-1.5 flex justify-between">트렌드 감도 <span class="text-pink-500">${trendScore}점</span></p></div>
            </div>`;
    }

    function generateDynamicRecResult(payload) {
        const closet = payload.closet || [];
        const top = closet.find(i => i.category === '상의') || closet.find(i => i.category === '원피스') || { name: '베이직 셔츠' };
        const bottom = closet.find(i => i.category === '하의') || { name: '와이드 팬츠' };
        const outer = closet.find(i => i.category === '아우터');
        const shoes = closet.find(i => i.category === '신발');
        const outerHtml = outer ? `<br><span class="text-amber-600 font-extrabold mt-1 inline-block">아우터: ${outer.name}</span>` : '';
        const shoesHtml = shoes ? `<br><span class="text-orange-600 font-extrabold mt-1 inline-block">신발: ${shoes.name}</span>` : '';
        return `
            <div class="space-y-4">
                <div class="bg-indigo-50/80 p-4 rounded-2xl border border-indigo-100"><p class="font-extrabold text-indigo-900 text-sm mb-1.5">분석 상황: ${payload.occasion} (${payload.weather})</p></div>
                <div class="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <p class="font-extrabold text-slate-800 text-sm mb-2">상의: <span class="text-blue-600">${top.name}</span><br>하의: <span class="text-emerald-600">${bottom.name}</span>${outerHtml}${shoesHtml}</p>
                    <div class="mt-4 pt-3 border-t border-slate-100 space-y-1.5"><p class="text-xs text-slate-600">✔️ '${payload.weather}' 날씨 변화를 고려한 보온 및 통기성 매칭</p><p class="text-xs text-slate-600">✔️ '${payload.occasion}' 장소의 분위기와 활동성에 맞춘 룩</p></div>
                </div>
                <div class="bg-slate-900 p-4 rounded-2xl text-white text-xs font-bold text-center"><span class="text-pink-300">VIBE:</span> ${payload.occasion}에 어울리는 스타일링</div>
            </div>`;
    }
    return { generateFixedRateResult, generateDynamicRecResult };
})();
