window.ClosetServices = (() => {
function isValidWeather(text) {
            if (!text || text.trim().length < 1) return false;
            const validKeywords = [
                '맑음', '맑은', '구름', '흐림', '흐린', '해', '햇빛',
                '비', '눈', '안개', '우박', '소나기', '호우', '강수',
                '바람', '강풍', '폭염', '한파', '태풍', '더운', '추운',
                '쌀쌀', '선선', '따뜻', '습', '축축', '서늘', '영하', '영상',
                '도', '기온', '체감', '날씨', '건조', '추워', '더워'
            ];
            const invalidKeywords = ['우주', '멸망', '폭발', '외계', '마법', '귀신', '괴물', '좀비', '핵'];
            validKeywords.push('sunny', 'clear', 'cloudy', 'overcast', 'rain', 'rainy', 'shower', 'storm', 'hot', 'heat', 'humid', 'cold', 'chilly', 'snow', 'windy', '\u6674\u308C', '\u66C7\u308A', '\u96E8', '\u96EA', '\u6691\u3044', '\u5BD2\u3044', '\u6674\u5929', '\u9634\u5929', '\u4E0B\u96E8', '\u4E0B\u96EA', '\u708E\u70ED', '\u5BD2\u51B7');
            if (invalidKeywords.some(kw => text.includes(kw))) return false;
            return validKeywords.some(kw => text.includes(kw));
        }

        function getDetailedLaundryGuide(category, itemName) {
            const name = String(itemName || '').toLowerCase();
            const has = (...terms) => terms.some(term => name.includes(term.toLowerCase()));
            const guide = (temperature, detergent, preparation, washing, drying, storage) =>
                `[온도] ${temperature}\n[세제] ${detergent}\n[특징 및 팁]\n세탁 전: ${preparation}\n세탁·탈수: ${washing}\n건조·보관: ${drying} ${storage}`;
            const label = '케어 라벨에서 물세탁·온도·표백·건조 표시를 먼저 확인하세요.';

            if (has('가죽', '인조가죽', '스웨이드', 'leather', 'suede')) {
                return guide('물세탁하지 않음', '가죽 전용 클리너 (라벨 우선)', `${label} 물에 담그지 말고 작은 부분에 먼저 시험하세요.`, '부드러운 천으로 오염 부위만 가볍게 닦으세요. 얼룩이 깊거나 곰팡이가 있으면 전문 세탁소에 맡기세요.', '히터와 직사광선을 피해 통풍되는 그늘에서 말리세요.', '완전히 마른 뒤 통풍되는 커버에 걸어 습기 없이 보관하세요.');
            }
            if (has('실크', '실크 블라우스', 'silk')) {
                return guide('찬물~30℃ (물세탁 표시가 있을 때만)', '실크용 또는 중성세제 소량', `${label} 색상과 오염을 확인하고 장식·단추를 보호하세요.`, '물세탁 가능할 때만 짧게 손세탁하거나 망에 넣어 섬세 코스로 세탁하세요. 비비거나 비틀지 말고 탈수는 생략하거나 아주 약하게 하세요.', '수건으로 눌러 물기를 빼고 그늘에서 말리세요.', '완전히 마른 뒤 눌리지 않게 걸거나 접어 서늘하고 건조한 곳에 보관하세요.');
            }
            if (has('레이온', '비스코스', '쉬폰', 'rayon', 'viscose', 'chiffon')) {
                return guide('찬물~30℃ (라벨 우선)', '중성세제 소량', `${label} 젖으면 약해지는 소재이므로 세탁망을 준비하고 색상을 분리하세요.`, '손세탁 또는 아주 약한 섬세 코스로 짧게 세탁하세요. 문지르거나 비틀지 말고 탈수는 짧고 약하게 하세요.', '수건으로 눌러 물기를 제거한 뒤 모양을 잡아 평평하게 그늘 건조하세요.', '완전히 마른 뒤 접어 보관하고 무거운 옷 아래에 두지 마세요.');
            }
            if (has('린넨', '마 소재', 'linen', 'flax')) {
                return guide('찬물~40℃ (라벨 우선)', '중성세제', `${label} 색상과 오염도를 나누고 단추·지퍼를 잠그세요.`, '세탁망과 섬세 코스를 사용하고 강한 탈수는 피하세요.', '젖은 상태에서 솔기를 펴 형태를 잡고 자연 건조하세요. 건조기와 뜨거운 다림질은 라벨을 확인하세요.', '완전히 마른 뒤 통풍되는 곳에 접거나 걸어 보관하세요.');
            }
            if (has('폴리에스터', '폴리에스테르', '나일론', 'polyester', 'nylon') && !has('수영복', '속옷', '브라', '팬티', '운동복', '레깅스', '기능성', '애슬레저', '아웃도어', '패딩', '다운', '구스')) {
                return guide('찬물~40℃ (기능성은 라벨 우선)', '중성세제, 약한 코스', `${label} 색상·오염도를 나누고 지퍼와 벨크로를 정리하세요.`, '세탁망에 넣어 약한 코스로 세탁하고 탈수는 짧게 하세요.', '자연 건조를 우선하고, 건조기는 라벨이 허용할 때만 저온으로 사용하세요.', '완전히 말린 뒤 통풍되는 곳에 보관하세요.');
            }
            if (has('울', '캐시미어', '니트', '가디건', '스웨터', 'wool', 'cashmere', 'knit') && !has('아크릴', '혼방 니트', 'acrylic', '정장 바지', '정장팬츠', '슬랙스')) {
                return guide('30℃ 이하의 찬물 또는 미지근한 물', '울 전용 중성세제', `${label} 색상과 오염을 확인하고 크기에 맞는 세탁망을 준비하세요.`, '손세탁 표시가 있으면 손세탁하세요. 세탁기 사용이 허용될 때만 울 코스로 짧게 세탁하고, 비비거나 비틀지 말고 탈수도 약하게 하세요.', '마른 수건으로 눌러 물기를 빼고 모양을 잡아 평평하게 그늘 건조하세요. 옷걸이 건조와 건조기는 피하세요.', '완전히 마른 뒤 늘어남을 막도록 접어 습기 없는 곳에 보관하세요.');
            }
            if (has('아크릴', '혼방 니트', 'acrylic')) {
                return guide('찬물~30℃의 미지근한 물 (라벨 우선)', '중성세제', `${label} 색상별로 나누고 세탁망에 넣으세요.`, '울·섬세 코스로 짧게 세탁하고 강한 마찰과 탈수를 피하세요.', '형태를 바로잡아 평평하게 자연 건조하세요. 고온 건조는 피하세요.', '완전히 마른 뒤 접어 보관해 늘어짐을 줄이세요.');
            }
            if (has('수영복', 'swimwear', 'swimsuit')) {
                return guide('찬물', '중성세제 소량', `${label} 다른 색 옷과 분리하고 착용 후 바로 헹굴 준비를 하세요.`, '염소·소금기를 찬물로 헹군 뒤 부드럽게 손세탁하세요. 비비거나 비틀어 짜지 마세요.', '수건으로 눌러 물기를 빼고 그늘에서 평평하게 자연 건조하세요. 건조기와 직사광선은 피하세요.', '완전히 마른 뒤 접어 보관하세요.');
            }
            if (has('속옷', '브라', '팬티', '언더웨어', 'underwear', 'lingerie')) {
                return guide('30℃ 이하의 찬물 또는 미온수', '중성세제', `${label} 속옷은 겉옷과 분리하고 레이스·와이어 제품은 망에 넣으세요.`, '손세탁 또는 세탁망을 사용한 약한 코스로 세탁하고 탈수는 짧게 하세요.', '형태를 잡아 그늘에서 자연 건조하세요. 고온 건조는 피하세요.', '완전히 말린 뒤 컵이나 장식이 눌리지 않게 보관하세요.');
            }
            if (has('운동복', '레깅스', '기능성', '애슬레저', '아웃도어', 'activewear', 'sportswear')) {
                return guide('찬물 또는 30℃ 이하', '중성세제 (섬유유연제는 피하기)', `${label} 땀에 젖은 옷은 오래 두지 말고 색상별로 분리하세요.`, '세탁망에 넣고 약한 코스로 세탁하세요. 방수·발수 가공은 제조사 지침을 따르세요.', '약하게 탈수하고 바로 꺼내 통풍되는 그늘에서 말리세요.', '완전히 말린 뒤 통풍되는 곳에 보관하세요.');
            }
            if (has('패딩', '다운', '구스', 'puffer', 'down jacket')) {
                return guide('물세탁 가능 라벨일 때만 찬물~30℃', '중성세제 또는 다운 전용 세제 (정량)', `${label} 지퍼·단추를 잠그고 세탁망에 넣으세요. 드라이 전용이면 세탁소에 맡기세요.`, '약한 코스로 세탁하고 세제가 남지 않게 충분히 헹구세요. 탈수는 약하게 하세요.', '건조기 허용 라벨이면 저온으로 완전히 말리며 중간에 충전재를 풀어주세요. 금지 표시라면 통풍되는 그늘에서 속까지 말리세요.', '완전히 마른 뒤 장기간 압축하지 말고 통풍되는 곳에 보관하세요.');
            }
            if (has('청바지', '데님', 'jeans', 'denim')) {
                return guide('찬물', '일반 또는 중성세제', `${label} 진한 색과 새 데님은 처음 몇 번 단독 세탁하세요. 지퍼를 잠그고 뒤집으세요.`, '세탁망과 울·섬세 코스를 사용해 짧게 세탁하세요. 오래 담가두지 말고 탈수는 약하게 하세요.', '뒤집은 채 그늘에서 자연 건조하세요.', '완전히 말린 뒤 접거나 허리 부분을 걸어 통풍되게 보관하세요.');
            }
            if (has('정장 바지', '정장팬츠', '슬랙스', 'suit pants', 'dress pants')) {
                return guide('물세탁 가능 라벨일 때만 30℃ 이하', '중성세제 소량', `${label} 울·안감 정장이나 드라이클리닝 표시는 전문 세탁을 권장합니다.`, '물세탁 가능할 때만 3~5분 이내로 가볍게 흔들어 세탁하세요. 비비지 말고 탈수는 짧게 하세요.', '주름과 솔기를 손으로 정리해 그늘에서 옷걸이 건조하세요.', '완전히 마른 뒤 바지걸이에 걸어 통풍되는 곳에 보관하세요.');
            }
            if (has('면', '코튼', 'cotton', '티셔츠', '후드티', '셔츠', 't-shirt', 'tee')) {
                return guide('라벨 기준 찬물~40℃ (유색은 낮은 온도 권장)', '일반 세제, 약한 코스', `${label} 흰색·밝은색·진한색과 새 옷은 분리하세요. 지퍼·단추를 잠그고 프린트 옷은 뒤집어 망에 넣으세요.`, '목둘레·소매 얼룩은 중성세제를 소량 묻혀 가볍게 선처리하고 표준 또는 약한 코스로 세탁하세요. 프린트에는 섬유유연제를 피하세요.', '수축이 걱정되면 건조기 대신 그늘에서 통풍 건조하세요. 삶기는 삶기 표시가 있는 흰 면에만 하세요.', '완전히 말린 뒤 접거나 옷걸이에 걸어 보관하세요.');
            }
            if (category === '신발') {
                return guide('찬물 또는 미지근한 물 (소재 라벨 우선)', '중성세제 소량과 부드러운 솔', `${label} 끈과 깔창을 분리하고 색상·소재별로 확인하세요.`, '오염 부위만 부드럽게 닦고 세탁기·강한 탈수는 피하세요.', '직사광선과 뜨거운 열을 피해 속까지 완전히 말리세요.', '완전히 건조한 뒤 습기 없는 곳에 보관하세요.');
            }
            return guide('라벨에 표시된 온도 (불확실하면 찬물)', '일반 세제 또는 중성세제, 약한 코스', `${label} 흰색·밝은색·진한색, 새 옷, 오염이 심한 옷을 분리하세요. 지퍼·단추를 잠그고 장식·프린트는 뒤집어 세탁망에 넣으세요.`, '얼룩은 중성세제 소량으로 가볍게 선처리하고, 소재에 맞는 코스로 세탁하세요. 섬세한 옷은 탈수를 짧고 약하게 하세요.', '세탁 직후 꺼내 라벨에 맞춰 그늘에서 완전히 말리세요.', '완전히 건조한 뒤 통풍되는 곳에 보관하세요.');
        }

        async function analyzeAndValidateClothing(rawName, manualCat, imageBase64) {
            let category = manualCat;
            let itemName = rawName ? rawName.trim() : "";
            let image = imageBase64;

            if (ClosetState.apiKey && imageBase64) {
                try {
                    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${ClosetState.apiKey}`;
                    let contents = [{
                        role: "user", parts: [{
                            text: `너는 10년 차 패션 전문가야. 제공된 이미지를 분석해.
                    1. 카테고리는 반드시 ['상의', '하의', '아우터', '원피스', '신발'] 중 하나로 분류해.
                    2. 옷 이름(name)을 정밀하게 분석해 적어.
                    순수 JSON으로만 응답해:
                    { "valid": true, "category": "...", "name": "..." }` }]
                    }];

                    const base64Data = imageBase64.split(',')[1];
                    const mimeType = imageBase64.split(';')[0].split(':')[1];
                    contents[0].parts.unshift({ inline_data: { mime_type: mimeType, data: base64Data } });

                    const response = await fetch(url, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contents: contents })
                    });

                    if (response.ok) {
                        const data = await response.json();
                        const text = data.candidates[0].content.parts[0].text;
                        const jsonMatch = text.match(/\{[\s\S]*\}/);
                        if (jsonMatch) {
                            const parsed = JSON.parse(jsonMatch[0]);
                            if (!category) category = parsed.category || "상의";
                            if (!itemName) itemName = parsed.name || "스마트 분석 의류";
                        }
                    }
                } catch (e) {
                    console.warn("API fallback triggered.");
                }
            }

            if (!manualCat) {
                const detectedName = `${rawName || ''} ${itemName}`.toLowerCase();
                const footwearTerms = [
                    '\uC2AC\uB9AC\uD37C', '\uC2E0\uBC1C', '\uC6B4\uB3D9\uD654', '\uC2A4\uB2C8\uCEE4\uC988', '\uAD6C\uB450', '\uBD80\uCE20', '\uC0CC\uB4E4', '\uD06C\uB85D\uC2A4',
                    'slipper', 'slides', 'sandal', 'flip-flop', 'flip flop', 'shoe', 'sneaker', 'boot', 'crocs'
                ];
                if (footwearTerms.some(term => detectedName.includes(term))) {
                    category = String.fromCharCode(0xC2E0, 0xBC1C);
                }
            }

            if (!category) {
                const lower = itemName.toLowerCase();
                if (lower.includes('바지') || lower.includes('팬츠') || lower.includes('청바지') || lower.includes('슬랙스') || lower.includes('스커트') || lower.includes('치마')) {
                    category = "하의";
                } else if (lower.includes('자켓') || lower.includes('코트') || lower.includes('패딩') || lower.includes('점퍼') || lower.includes('가디건') || lower.includes('조끼')) {
                    category = "아우터";
                } else if (lower.includes('신발') || lower.includes('운동화') || lower.includes('스니커즈') || lower.includes('구두') || lower.includes('부츠')) {
                    category = "신발";
                } else if (lower.includes('원피스') || lower.includes('드레스') || lower.includes('정장')) {
                    category = "원피스";
                } else {
                    category = "상의";
                }
            }

            if (!itemName) {
                itemName = image ? "스마트 업로드 패션" : "데일리 베이직 아이템";
            }

            return {
                valid: true,
                category: category,
                name: itemName,
                laundryGuide: getDetailedLaundryGuide(category, itemName)
            };
        }
    return { isValidWeather, getDetailedLaundryGuide, analyzeAndValidateClothing };
})();
