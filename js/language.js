(() => {
    const copy = {
        ko: {
            '.onboarding-slide h1': ['스마트 옷장', '스타일 스코어', 'AI 데일리 코디'],
            '.onboarding-slide p': ['나만의 옷장을 만들고<br>가지고 있는 옷을 한눈에 살펴보세요.', '오늘의 코디를 평가하고<br>나만의 스타일을 찾아보세요.', '날씨와 일정에 맞춰<br>내 옷으로 코디를 추천받아 보세요.'],
            '#btn-onboarding-next': ['다음'], '#auth-screen h1': ['스마트 옷장'], '#auth-screen .text-center p': ['이메일로 회원가입하고 로그인하세요.'], '#auth-file-warning': ['이 파일을 바로 열면 Firebase 로그인/회원가입이 작동하지 않아요. 폴더의 run-app.bat을 실행하세요.'],
            '#login-panel h2': ['로그인'], '#login-panel p': ['이름과 비밀번호로 로그인하세요.'], '#btn-login': ['로그인'], '#btn-google-login': ['Google 계정으로 로그인'], '#btn-show-signup': ['회원가입'],
            '#login-username': ['이름 (로그인 ID)'], '#login-password': ['비밀번호'], '#remember-login-label': ['자동 로그인'],
            '#signup-panel h2': ['회원가입'], '#signup-panel p': ['이름과 비밀번호 또는 Google 계정으로 가입하세요.'], '#btn-username-signup': ['이름과 비밀번호로 회원가입'], '#btn-google-signup': ['Google 계정으로 회원가입'], '#btn-show-login': ['로그인하러 가기'],
            '#signup-username': ['이름 (고유한 로그인 ID)'], '#signup-password': ['비밀번호 (6자 이상)'],
            '#view-closet h2': ['카테고리별 컬렉션'], '#view-rate h2': ['느좋 패션 테스트'], '#view-rate > p': ['카테고리별로 아이템을 최대 1개씩 선택해주세요. 상의와 하의는 필수입니다.'], '#btn-get-rate': ['심층 스타일 분석받기'], '#rate-result-container h3': ['패션 분석 리포트'], '#btn-share-coord': ['내 코디 자랑하기 (복사)'], '#view-rec h2': ['룩핏 맞춤 추천'], '#view-rec > p': ['현재 날씨와 약속을 입력하면 옷장 속 아이템을 활용해 최적의 코디를 제안합니다.'], '#rec-weather': ['날씨 (예: 맑음, 비, 폭염, 한파)'], '#rec-occasion': ['약속 (예: 데이트, 출근, 캠핑)'], '#btn-get-rec': ['룩핏 스타일 추천받기'], '#rec-result-container h3': ['오늘의 추천 조합'],
            '#modal-add h3': ['의류 등록'], '#modal-add label': ['1. 의류 이름 직접 입력 (선택)', '2. 카테고리 직접 선택 (선택)'], '#item-name-input': ['예: 블루 워싱 데님 팬츠, 아가일 니트 조끼'], '#item-category-select option': ['🤖 AI 자동 판단 (지정 안 함)', '상의 (티셔츠, 셔츠, 니트, 가디건 등)', '하의 (청바지, 팬츠, 슬랙스, 스커트 등)', '아우터 (코트, 자켓, 패딩, 점퍼 등)', '원피스 및 기타 (원피스, 정장, 운동복 등)', '신발 (운동화, 구두, 스니커즈, 부츠 등)'], '#modal-add .my-2 span': ['또는 사진 업로드 (스마트 비전)'], '#modal-add .relative p': ['사진 선택 또는 촬영', '선택된 파일 없음'], '#btn-submit-add': ['의류 등록 완료하기'],
            '#btn-add': ['옷 추가하기'], '#btn-exit': ['나가기'], '#btn-settings': ['설정'], '#btn-auth-settings': ['설정'], '#btn-close-settings': ['닫기'], '#modal-settings h3': ['화면 설정'], '#modal-settings label': ['UI 크기'], '#modal-settings p': ['설정은 이 브라우저에 저장됩니다.'], '#btn-toggle-dark': ['끔'], '#btn-replay-tour': ['기능 둘러보기'], '#btn-logout': ['로그아웃'], '#btn-confirm-cancel': ['취소'], '#btn-confirm-ok': ['삭제하기'],
            '.nav-tab span': ['내 옷장', '코디 평가', '맞춤 추천', '마이페이지'], '.language-toggle': ['언어 설정'], '#closet-category-filters': ['옷 종류 필터'], '#tour-skip': ['건너뛰기'], '#tour-prev': ['이전']
        },
        en: {
            '.onboarding-slide h1': ['Smart Closet', 'Style Score', 'Daily AI Outfit'],
            '.onboarding-slide p': ['Build your own closet<br>and browse everything you own.', 'Rate today’s outfit<br>and discover your personal style.', 'Get outfit ideas from your closet<br>based on weather and plans.'],
            '#btn-onboarding-next': ['Next'], '#auth-screen h1': ['Smart Closet'], '#auth-screen .text-center p': ['Create an account and log in with your email.'], '#auth-file-warning': ['Firebase sign-in and registration do not work when this file is opened directly. Run run-app.bat in the project folder.'],
            '#login-panel h2': ['Log in'], '#login-panel p': ['Log in with your username and password.'], '#btn-login': ['Log in'], '#btn-google-login': ['Continue with Google'], '#btn-show-signup': ['Create account'],
            '#login-username': ['Username (login ID)'], '#login-password': ['Password'], '#remember-login-label': ['Stay logged in'],
            '#signup-panel h2': ['Create account'], '#signup-panel p': ['Sign up with a username and password or Google.'], '#btn-username-signup': ['Sign up with username and password'], '#btn-google-signup': ['Sign up with Google'], '#btn-show-login': ['Back to log in'],
            '#signup-username': ['Username (unique login ID)'], '#signup-password': ['Password (at least 6 characters)'],
            '#view-closet h2': ['Closet collections'], '#view-rate h2': ['Outfit rating'], '#view-rate > p': ['Choose up to one item from each category. Tops and bottoms are required.'], '#btn-get-rate': ['Analyze outfit'], '#rate-result-container h3': ['Outfit analysis report'], '#btn-share-coord': ['Share my outfit (copy)'], '#view-rec h2': ['Outfit recommendations'], '#view-rec > p': ['Enter the weather and your plans to get an outfit suggestion from your closet.'], '#rec-weather': ['Weather (e.g. sunny, rainy, cold)'], '#rec-occasion': ['Plans (e.g. date, work, camping)'], '#btn-get-rec': ['Get outfit suggestion'], '#rec-result-container h3': ['Today’s outfit suggestion'],
            '#modal-add h3': ['Add clothing'], '#modal-add label': ['1. Enter clothing name (optional)', '2. Choose a category (optional)'], '#item-name-input': ['e.g. blue jeans, argyle knit vest'], '#item-category-select option': ['🤖 Let AI decide', 'Tops (T-shirts, shirts, knitwear)', 'Bottoms (jeans, trousers, skirts)', 'Outerwear (coats, jackets, padding)', 'Dresses & other (dresses, suits, activewear)', 'Shoes (sneakers, dress shoes, boots)'], '#modal-add .my-2 span': ['Or upload a photo (Smart Vision)'], '#modal-add .relative p': ['Choose a photo or take one', 'No file selected'], '#btn-submit-add': ['Add clothing'],
            '#btn-add': ['Add clothing'], '#btn-exit': ['Exit'], '#btn-settings': ['Settings'], '#btn-auth-settings': ['Settings'], '#btn-close-settings': ['Close'], '#modal-settings h3': ['Display settings'], '#modal-settings label': ['UI size'], '#modal-settings p': ['Settings are saved in this browser.'], '#btn-toggle-dark': ['Off'], '#btn-replay-tour': ['Take the tour'], '#btn-logout': ['Log out'], '#btn-confirm-cancel': ['Cancel'], '#btn-confirm-ok': ['Confirm'],
            '.nav-tab span': ['My Closet', 'Outfit Rating', 'Recommendations', 'My Page'], '.language-toggle': ['Language settings'], '#closet-category-filters': ['Filter by clothing type'], '#tour-skip': ['Skip'], '#tour-prev': ['Back']
        },
        ja: {
            '.onboarding-slide h1': ['スマートクローゼット', 'スタイルスコア', 'AIデイリーコーデ'],
            '.onboarding-slide p': ['自分だけのクローゼットを作って<br>持っている服を一覧で確認しましょう。', '今日のコーデを評価して<br>自分らしいスタイルを見つけましょう。', '天気や予定に合わせて<br>手持ちの服からコーデを提案します。'],
            '#btn-onboarding-next': ['次へ'], '#auth-screen h1': ['スマートクローゼット'], '#auth-screen .text-center p': ['メールで登録してログインしてください。'], '#auth-file-warning': ['このファイルを直接開くとFirebaseログイン・登録は動作しません。フォルダー内のrun-app.batを実行してください。'],
            '#login-panel h2': ['ログイン'], '#login-panel p': ['ユーザー名とパスワードでログインしてください。'], '#btn-login': ['ログイン'], '#btn-google-login': ['Googleでログイン'], '#btn-show-signup': ['新規登録'],
            '#login-username': ['ユーザー名（ログインID）'], '#login-password': ['パスワード'], '#remember-login-label': ['自動ログイン'],
            '#signup-panel h2': ['新規登録'], '#signup-panel p': ['ユーザー名とパスワード、またはGoogleで登録できます。'], '#btn-username-signup': ['ユーザー名とパスワードで登録'], '#btn-google-signup': ['Googleで登録'], '#btn-show-login': ['ログインに戻る'],
            '#signup-username': ['ユーザー名（固有のログインID）'], '#signup-password': ['パスワード（6文字以上）'],
            '#view-closet h2': ['クローゼット一覧'], '#view-rate h2': ['コーデ評価'], '#view-rate > p': ['各カテゴリから最大1点選んでください。トップスとボトムスは必須です。'], '#btn-get-rate': ['スタイルを詳しく分析'], '#rate-result-container h3': ['コーデ分析レポート'], '#btn-share-coord': ['コーデをシェア（コピー）'], '#view-rec h2': ['天気に合わせたコーデ'], '#view-rec > p': ['天気と予定を入力すると、クローゼットの服からコーデを提案します。'], '#rec-weather': ['天気（例：晴れ、雨、寒い）'], '#rec-occasion': ['予定（例：デート、仕事、キャンプ）'], '#btn-get-rec': ['コーデを提案'], '#rec-result-container h3': ['今日のおすすめコーデ'],
            '#modal-add h3': ['服を登録'], '#modal-add label': ['1. 服の名前を入力（任意）', '2. カテゴリを選択（任意）'], '#item-name-input': ['例：ブルーデニム、アーガイルニットベスト'], '#item-category-select option': ['🤖 AIにおまかせ', 'トップス（Tシャツ、シャツ、ニット）', 'ボトムス（ジーンズ、パンツ、スカート）', 'アウター（コート、ジャケット、ダウン）', 'ワンピース・その他（スーツ、スポーツウェア）', '靴（スニーカー、革靴、ブーツ）'], '#modal-add .my-2 span': ['または写真をアップロード（スマートビジョン）'], '#modal-add .relative p': ['写真を選択または撮影', 'ファイルが選択されていません'], '#btn-submit-add': ['服を登録する'],
            '#btn-add': ['服を追加'], '#btn-exit': ['終了'], '#btn-settings': ['設定'], '#btn-auth-settings': ['設定'], '#btn-close-settings': ['閉じる'], '#modal-settings h3': ['画面設定'], '#modal-settings label': ['画面サイズ'], '#modal-settings p': ['設定はこのブラウザーに保存されます。'], '#btn-toggle-dark': ['オフ'], '#btn-replay-tour': ['使い方を見る'], '#btn-logout': ['ログアウト'], '#btn-confirm-cancel': ['キャンセル'], '#btn-confirm-ok': ['確認'],
            '.nav-tab span': ['クローゼット', 'コーデ評価', 'おすすめ', 'マイページ'], '.language-toggle': ['言語設定'], '#closet-category-filters': ['服の種類で絞り込む'], '#tour-skip': ['スキップ'], '#tour-prev': ['戻る']
        },
        zh: {
            '.onboarding-slide h1': ['智能衣橱', '穿搭评分', 'AI每日穿搭'],
            '.onboarding-slide p': ['创建专属衣橱，<br>轻松查看拥有的所有衣物。', '为今日穿搭评分，<br>找到自己的风格。', '根据天气和日程，<br>用衣橱中的衣物推荐穿搭。'],
            '#btn-onboarding-next': ['下一步'], '#auth-screen h1': ['智能衣橱'], '#auth-screen .text-center p': ['使用邮箱注册并登录。'], '#auth-file-warning': ['直接打开此文件时，Firebase 登录和注册无法使用。请运行文件夹中的 run-app.bat。'],
            '#login-panel h2': ['登录'], '#login-panel p': ['使用用户名和密码登录。'], '#btn-login': ['登录'], '#btn-google-login': ['使用 Google 登录'], '#btn-show-signup': ['注册'],
            '#login-username': ['用户名（登录 ID）'], '#login-password': ['密码'], '#remember-login-label': ['保持登录'],
            '#signup-panel h2': ['注册'], '#signup-panel p': ['使用用户名和密码或 Google 注册。'], '#btn-username-signup': ['使用用户名和密码注册'], '#btn-google-signup': ['使用 Google 注册'], '#btn-show-login': ['返回登录'],
            '#signup-username': ['用户名（唯一登录 ID）'], '#signup-password': ['密码（至少 6 位）'],
            '#view-closet h2': ['衣橱分类'], '#view-rate h2': ['穿搭评分'], '#view-rate > p': ['每个类别最多选择一件。上衣和下装为必选项。'], '#btn-get-rate': ['详细分析穿搭'], '#rate-result-container h3': ['穿搭分析报告'], '#btn-share-coord': ['分享我的穿搭（复制）'], '#view-rec h2': ['天气穿搭推荐'], '#view-rec > p': ['输入天气和日程，即可根据衣橱中的衣物获取穿搭建议。'], '#rec-weather': ['天气（例如：晴天、下雨、寒冷）'], '#rec-occasion': ['日程（例如：约会、上班、露营）'], '#btn-get-rec': ['获取穿搭推荐'], '#rec-result-container h3': ['今日推荐搭配'],
            '#modal-add h3': ['添加衣物'], '#modal-add label': ['1. 输入衣物名称（选填）', '2. 选择类别（选填）'], '#item-name-input': ['例如：蓝色牛仔裤、菱格针织背心'], '#item-category-select option': ['🤖 由 AI 自动判断', '上装（T恤、衬衫、针织衫）', '下装（牛仔裤、长裤、裙子）', '外套（大衣、夹克、羽绒服）', '连衣裙及其他（正装、运动服）', '鞋类（运动鞋、皮鞋、靴子）'], '#modal-add .my-2 span': ['或上传照片（智能识别）'], '#modal-add .relative p': ['选择照片或拍摄', '未选择文件'], '#btn-submit-add': ['完成衣物添加'],
            '#btn-add': ['添加衣物'], '#btn-exit': ['退出'], '#btn-settings': ['设置'], '#btn-auth-settings': ['设置'], '#btn-close-settings': ['关闭'], '#modal-settings h3': ['界面设置'], '#modal-settings label': ['界面大小'], '#modal-settings p': ['设置将保存在此浏览器中。'], '#btn-toggle-dark': ['关'], '#btn-replay-tour': ['功能介绍'], '#btn-logout': ['退出登录'], '#btn-confirm-cancel': ['取消'], '#btn-confirm-ok': ['确认'],
            '.nav-tab span': ['我的衣橱', '穿搭评分', '穿搭推荐', '我的页面'], '.language-toggle': ['语言设置'], '#closet-category-filters': ['按衣物类型筛选'], '#tour-skip': ['跳过'], '#tour-prev': ['上一步']
        }
    };
    const locales = { ko: 'ko-KR', en: 'en', ja: 'ja-JP', zh: 'zh-CN' };
    const languageNames = { ko: '한국어', en: 'English', ja: '日本語', zh: '中文' };
    const categories = {
        '상의': { ko: '상의', en: 'Tops', ja: 'トップス', zh: '上装' },
        '하의': { ko: '하의', en: 'Bottoms', ja: 'ボトムス', zh: '下装' },
        '아우터': { ko: '아우터', en: 'Outerwear', ja: 'アウター', zh: '外套' },
        '원피스': { ko: '원피스', en: 'Dresses', ja: 'ワンピース', zh: '连衣裙' },
        '신발': { ko: '신발', en: 'Shoes', ja: '靴', zh: '鞋类' }
    };
    const dynamicText = {
        '전체': { ko: '전체', en: 'All', ja: 'すべて', zh: '全部' },
        '필수': { ko: '필수', en: 'Required', ja: '必須', zh: '必选' },
        '최대 1개': { ko: '최대 1개', en: 'Max 1', ja: '最大1点', zh: '最多1件' },
        '선택 안 함': { ko: '선택 안 함', en: 'None', ja: '選択なし', zh: '不选择' },
        'Items': { ko: '개', en: 'Items', ja: '点', zh: '件' },
        '선택된 파일 없음': { ko: '선택된 파일 없음', en: 'No file selected', ja: 'ファイルが選択されていません', zh: '未选择文件' },
        '님의 옷장': { ko: '님의 옷장', en: "'s Closet", ja: 'さんのクローゼット', zh: '的衣橱' },
        '다음': { ko: '다음', en: 'Next', ja: '次へ', zh: '下一步' },
        '시작하기': { ko: '시작하기', en: 'Get started', ja: 'はじめる', zh: '开始使用' },
        '완료': { ko: '완료', en: 'Done', ja: '完了', zh: '完成' },
        '설정': { ko: '설정', en: 'Settings', ja: '設定', zh: '设置' },
        '그럼 스타일을 잘 짜보세요': { ko: '그럼 스타일을 잘 짜보세요', en: 'Enjoy putting together your style!', ja: 'コーデを楽しんでください！', zh: '尽情搭配你的风格吧！' },
        '켜짐': { ko: '켜짐', en: 'On', ja: 'オン', zh: '开' },
        '끔': { ko: '끔', en: 'Off', ja: 'オフ', zh: '关' },
        '즐겨찾기 추가': { ko: '즐겨찾기 추가', en: 'Add to favorites', ja: 'お気に入りに追加', zh: '添加到收藏' },
        '즐겨찾기 해제': { ko: '즐겨찾기 해제', en: 'Remove from favorites', ja: 'お気に入りから削除', zh: '取消收藏' },
        '전문가 세탁 및 보관 가이드': { ko: '전문가 세탁 및 보관 가이드', en: 'Care and storage guide', ja: '洗濯・保管ガイド', zh: '洗护与收纳指南' },
        '관리 정보가 없습니다.': { ko: '관리 정보가 없습니다.', en: 'No care information available.', ja: 'お手入れ情報はありません。', zh: '暂无护理信息。' },
        '이 의류 삭제하기': { ko: '이 의류 삭제하기', en: 'Delete this item', ja: 'この服を削除', zh: '删除此衣物' },
        '이 의류를 삭제하시겠습니까?': { ko: '이 의류를 삭제하시겠습니까?', en: 'Delete this clothing item?', ja: 'この服を削除しますか？', zh: '确定删除这件衣物吗？' },
        '옷장에서 완전히 제거됩니다.': { ko: '옷장에서 완전히 제거됩니다.', en: 'This item will be permanently removed from your closet.', ja: 'クローゼットから完全に削除されます。', zh: '此衣物将从衣橱中永久删除。' },
        '의류가 정상적으로 삭제되었습니다.': { ko: '의류가 정상적으로 삭제되었습니다.', en: 'Clothing item deleted.', ja: '服を削除しました。', zh: '衣物已删除。' },
        '느좋 종합 점수': { ko: '느좋 종합 점수', en: 'Overall outfit score', ja: 'コーデ総合スコア', zh: '穿搭综合评分' },
        '조합 분석': { ko: '조합 분석', en: 'Outfit combination analysis', ja: 'コーデの組み合わせ分析', zh: '搭配组合分析' },
        '점': { ko: '점', en: 'pts', ja: '点', zh: '分' },
        '핏': { ko: '핏', en: 'Fit', ja: 'シルエット', zh: '版型' },
        '색 조합': { ko: '색 조합', en: 'Color', ja: 'カラー', zh: '配色' },
        '트렌드 감도': { ko: '트렌드 감도', en: 'Trend', ja: 'トレンド', zh: '潮流感' },
        '상의와 하의의 실루엣과 길이 균형이 좋습니다.': { ko: '상의와 하의의 실루엣과 길이 균형이 좋습니다.', en: 'The top and bottom create a balanced silhouette and length.', ja: 'トップスとボトムスのシルエットと丈のバランスが良好です。', zh: '上装与下装的版型和长度搭配均衡。' },
        '자연스러운 색상 조화가 세련된 분위기를 완성합니다.': { ko: '자연스러운 색상 조화가 세련된 분위기를 완성합니다.', en: 'The natural color harmony creates a polished look.', ja: '自然な色の調和が洗練された印象を作ります。', zh: '自然协调的配色营造出精致感。' },
        '현재 데일리 룩 트렌드에 잘 어울리는 스타일입니다.': { ko: '현재 데일리 룩 트렌드에 잘 어울리는 스타일입니다.', en: 'This style fits current everyday fashion trends.', ja: '今のデイリーファッショントレンドに合うスタイルです。', zh: '这套穿搭符合当下日常潮流。' },
        '분석 상황': { ko: '분석 상황', en: 'Weather and plans', ja: 'シーン', zh: '搭配场景' },
        '보온 및 통기성을 고려한 코디입니다.': { ko: '보온 및 통기성을 고려한 코디입니다.', en: 'This outfit balances warmth and breathability.', ja: '保温性と通気性を考慮したコーデです。', zh: '这套搭配兼顾保暖与透气。' },
        '장소와 활동에 어울리는 스타일입니다.': { ko: '장소와 활동에 어울리는 스타일입니다.', en: 'This look suits the setting and planned activities.', ja: '場所や活動に合ったスタイルです。', zh: '这套穿搭适合场合与活动。' },
        '센스 만점 스타일링': { ko: '센스 만점 스타일링', en: 'A stylish look made for your plans', ja: '予定にぴったりのおしゃれなコーデ', zh: '贴合日程的时尚搭配' },
        '옷장 관리': { ko: '옷장 관리', en: 'Manage your closet', ja: 'クローゼット管理', zh: '管理衣橱' },
        '추가한 옷을 카테고리별로 한눈에 확인하고 관리해요.': { ko: '추가한 옷을 카테고리별로 한눈에 확인하고 관리해요.', en: 'View and manage your clothes by category.', ja: '追加した服をカテゴリ別に確認・管理できます。', zh: '按类别查看和管理已添加的衣物。' },
        '옷 추가하기': { ko: '옷 추가하기', en: 'Add clothing', ja: '服を追加', zh: '添加衣物' },
        '옷 이름이나 사진을 등록하면 옷장에 저장됩니다.': { ko: '옷 이름이나 사진을 등록하면 옷장에 저장됩니다.', en: 'Add a clothing name or photo to save it in your closet.', ja: '服の名前や写真を登録するとクローゼットに保存されます。', zh: '输入衣物名称或照片，即可保存到衣橱。' },
        '코디 평가': { ko: '코디 평가', en: 'Rate an outfit', ja: 'コーデを評価', zh: '评价穿搭' },
        '상의와 하의를 골라 오늘의 코디를 평가해 보세요.': { ko: '상의와 하의를 골라 오늘의 코디를 평가해 보세요.', en: 'Choose a top and bottom to rate today’s outfit.', ja: 'トップスとボトムスを選んで今日のコーデを評価しましょう。', zh: '选择上装和下装，为今日穿搭评分。' },
        '코디 추천': { ko: '코디 추천', en: 'Get outfit ideas', ja: 'コーデを提案', zh: '获取穿搭推荐' },
        '날씨와 약속을 입력하면 옷장에 있는 아이템으로 코디를 추천해요.': { ko: '날씨와 약속을 입력하면 옷장에 있는 아이템으로 코디를 추천해요.', en: 'Enter the weather and your plans for outfit ideas from your closet.', ja: '天気と予定を入力すると、クローゼットの服からコーデを提案します。', zh: '输入天气和日程，获取衣橱衣物的穿搭建议。' },
        '화면 크기와 다크모드를 조절하고, 여기서 로그아웃할 수 있어요.': { ko: '화면 크기와 다크모드를 조절하고, 여기서 로그아웃할 수 있어요.', en: 'Adjust display size and dark mode, or log out here.', ja: '画面サイズとダークモードを調整し、ログアウトできます。', zh: '在此调整界面大小和深色模式，也可以退出登录。' },
        '의류 이름, 카테고리 또는 사진 중 하나 이상을 입력해주세요.': { ko: '의류 이름, 카테고리 또는 사진 중 하나 이상을 입력해주세요.', en: 'Enter a clothing name, choose a category, or add a photo.', ja: '服の名前、カテゴリ、または写真を入力してください。', zh: '请输入衣物名称、选择类别或添加照片。' },
        '등록 중 오류가 발생했습니다.': { ko: '등록 중 오류가 발생했습니다.', en: 'Something went wrong while adding the item.', ja: '登録中にエラーが発生しました。', zh: '添加衣物时发生错误。' },
        '등록 완료!': { ko: '등록 완료!', en: 'added successfully!', ja: '登録しました！', zh: '添加成功！' },
        '의류 등록 및 분석 중...': { ko: '의류 등록 및 분석 중...', en: 'Adding and analyzing clothing...', ja: '服を登録・分析中...', zh: '正在添加并分析衣物…' },
        '상의와 하의를 모두 1개씩 선택해야 평가가 가능합니다!': { ko: '상의와 하의를 모두 1개씩 선택해야 평가가 가능합니다!', en: 'Choose one top and one bottom to rate the outfit.', ja: '評価するにはトップスとボトムスを1点ずつ選んでください。', zh: '请各选择一件上装和下装后再进行评分。' },
        '날씨와 약속을 모두 입력해주세요!': { ko: '날씨와 약속을 모두 입력해주세요!', en: 'Enter both the weather and your plans.', ja: '天気と予定を両方入力してください。', zh: '请填写天气和日程。' },
        '다양한 맞춤 추천을 위해 옷장에 옷을 2개 이상 등록해주세요.': { ko: '다양한 맞춤 추천을 위해 옷장에 옷을 2개 이상 등록해주세요.', en: 'Add at least two clothing items for personalized recommendations.', ja: 'おすすめ機能を使うには服を2点以上登録してください。', zh: '请至少添加两件衣物以获取个性化推荐。' },
        '유효하지 않은 날씨입니다. (예: 맑음, 비, 폭염, 쌀쌀 등)': { ko: '유효하지 않은 날씨입니다. (예: 맑음, 비, 폭염, 쌀쌀 등)', en: 'Enter a valid weather description (e.g. sunny, rainy, hot, or chilly).', ja: '有効な天気を入力してください（例：晴れ、雨、暑い、肌寒い）。', zh: '请输入有效天气（例如：晴天、下雨、炎热、凉爽）。' },
        '분석 중 오류가 발생했습니다.': { ko: '분석 중 오류가 발생했습니다.', en: 'An error occurred during analysis.', ja: '分析中にエラーが発生しました。', zh: '分析时发生错误。' },
        '추천 중 오류가 발생했습니다.': { ko: '추천 중 오류가 발생했습니다.', en: 'An error occurred while creating your recommendation.', ja: 'おすすめの作成中にエラーが発生しました。', zh: '生成推荐时发生错误。' },
        '내 코디 결과가 복사되었습니다! SNS에 자랑해보세요.': { ko: '내 코디 결과가 복사되었습니다! SNS에 자랑해보세요.', en: 'Outfit copied! Share it with your friends.', ja: 'コーデをコピーしました。友達にシェアしましょう。', zh: '穿搭已复制，快分享给朋友吧！' },
        '복사에 실패했습니다.': { ko: '복사에 실패했습니다.', en: 'Could not copy.', ja: 'コピーできませんでした。', zh: '复制失败。' },
        '브라우저 복사 기능을 지원하지 않습니다.': { ko: '브라우저 복사 기능을 지원하지 않습니다.', en: 'Copying is not supported by this browser.', ja: 'このブラウザーはコピーに対応していません。', zh: '此浏览器不支持复制。' },
        '옷장을 닫으시겠습니까?': { ko: '옷장을 닫으시겠습니까?', en: 'Log out of your closet?', ja: 'ログアウトしますか？', zh: '要退出衣橱吗？' },
        '로그아웃해도 로컬 데이터는 보관됩니다.': { ko: '로그아웃해도 로컬 데이터는 보관됩니다.', en: 'Your local data will remain after you log out.', ja: 'ログアウト後もローカルデータは保持されます。', zh: '退出登录后，本地数据仍会保留。' },
        '옷장이 텅 비었어요.': { ko: '옷장이 텅 비었어요.', en: 'Your closet is empty.', ja: 'クローゼットは空です。', zh: '衣橱还是空的。' },
        '+ 버튼을 눌러 내 옷을 등록해보세요!': { ko: '+ 버튼을 눌러 내 옷을 등록해보세요!', en: 'Tap + to add your clothes!', ja: '＋を押して服を登録しましょう！', zh: '点击 + 添加衣物！' },
        '선택한 카테고리에 옷이 없어요.': { ko: '선택한 카테고리에 옷이 없어요.', en: 'No clothes in this category.', ja: 'このカテゴリに服はありません。', zh: '此类别中没有衣物。' },
        '코디 평가를 위해 옷장에 옷을 먼저 등록해주세요.': { ko: '코디 평가를 위해 옷장에 옷을 먼저 등록해주세요.', en: 'Add clothes to your closet before rating an outfit.', ja: 'コーデを評価する前に服を登録してください。', zh: '请先在衣橱中添加衣物，再进行穿搭评分。' }
    };
    const clothingNames = {
        '윗옷': { en: 'Top', ja: 'トップス', zh: '上衣' }, '니트': { en: 'Knitwear', ja: 'ニット', zh: '针织衫' },
        '가디건': { en: 'Cardigan', ja: 'カーディガン', zh: '开衫' }, '자켓': { en: 'Jacket', ja: 'ジャケット', zh: '夹克' },
        '재킷': { en: 'Jacket', ja: 'ジャケット', zh: '夹克' }, '패딩': { en: 'Puffer jacket', ja: 'ダウンジャケット', zh: '羽绒服' },
        '롱패딩': { en: 'Long puffer coat', ja: 'ロングダウン', zh: '长款羽绒服' }, '정장': { en: 'Suit', ja: 'スーツ', zh: '正装' },
        '원피스': { en: 'Dress', ja: 'ワンピース', zh: '连衣裙' }, '청바지': { en: 'Jeans', ja: 'ジーンズ', zh: '牛仔裤' },
        '반바지': { en: 'Shorts', ja: 'ショートパンツ', zh: '短裤' }, '긴바지': { en: 'Trousers', ja: '長ズボン', zh: '长裤' },
        '슬랙스': { en: 'Slacks', ja: 'スラックス', zh: '西裤' }, '바지': { en: 'Pants', ja: 'パンツ', zh: '裤子' }, '팬츠': { en: 'Pants', ja: 'パンツ', zh: '裤子' }, '셔츠': { en: 'Shirt', ja: 'シャツ', zh: '衬衫' },
        '티셔츠': { en: 'T-shirt', ja: 'Tシャツ', zh: 'T恤' }, '코트': { en: 'Coat', ja: 'コート', zh: '大衣' },
        '운동화': { en: 'Sneakers', ja: 'スニーカー', zh: '运动鞋' }, '구두': { en: 'Dress shoes', ja: '革靴', zh: '皮鞋' },
        '부츠': { en: 'Boots', ja: 'ブーツ', zh: '靴子' }, '스커트': { en: 'Skirt', ja: 'スカート', zh: '裙子' }
    };
    const multilingualClothingNames = {
        '\uC2AC\uB9AC\uD37C': { ko: '\uC2AC\uB9AC\uD37C', en: 'Slippers', ja: '\u30B9\u30EA\u30C3\u30D1', zh: '\u62D6\u978B' },
        '\uD06C\uB85D\uC2A4': { ko: '\uD06C\uB85D\uC2A4', en: 'Clogs', ja: '\u30AF\u30ED\u30C3\u30AF\u30B9', zh: '\u6D1E\u6D1E\u978B' },
        '\uC2A4\uB2C8\uCEE4\uC988': { ko: '\uC2A4\uB2C8\uCEE4\uC988', en: 'Sneakers', ja: '\u30B9\u30CB\u30FC\u30AB\u30FC', zh: '\u8FD0\u52A8\u978B' },
        '\uD558\uC774\uD790': { ko: '\uD558\uC774\uD790', en: 'High heels', ja: '\u30CF\u30A4\u30D2\u30FC\u30EB', zh: '\u9AD8\u8DDF\u978B' },
        '\uC6B4\uB3D9\uBCF5': { ko: '\uC6B4\uB3D9\uBCF5', en: 'Sportswear', ja: '\u30B9\u30DD\u30FC\u30C4\u30A6\u30A7\u30A2', zh: '\u8FD0\u52A8\u670D' },
        '\u30EF\u30F3\u30D4\u30FC\u30B9': { ko: '\uC6D0\uD53C\uC2A4', en: 'Dress', ja: '\u30EF\u30F3\u30D4\u30FC\u30B9', zh: '\u8FDE\u8863\u88D9' },
        '\u9023\u8863\u88D9': { ko: '\uC6D0\uD53C\uC2A4', en: 'Dress', ja: '\u30EF\u30F3\u30D4\u30FC\u30B9', zh: '\u8FDE\u8863\u88D9' },
        '\u8FDE\u8863\u88D9': { ko: '\uC6D0\uD53C\uC2A4', en: 'Dress', ja: '\u30EF\u30F3\u30D4\u30FC\u30B9', zh: '\u8FDE\u8863\u88D9' },
        'dress': { ko: '\uC6D0\uD53C\uC2A4', en: 'Dress', ja: '\u30EF\u30F3\u30D4\u30FC\u30B9', zh: '\u8FDE\u8863\u88D9' },
        '\u9774': { ko: '\uC2E0\uBC1C', en: 'Shoes', ja: '\u9774', zh: '\u978B\u7C7B' },
        '\u978B\u7C7B': { ko: '\uC2E0\uBC1C', en: 'Shoes', ja: '\u9774', zh: '\u978B\u7C7B' },
        '\u9774\u5B50': { ko: '\uBD80\uCE20', en: 'Boots', ja: '\u30D6\u30FC\u30C4', zh: '\u9774\u5B50' },
        '\u30D6\u30FC\u30C4': { ko: '\uBD80\uCE20', en: 'Boots', ja: '\u30D6\u30FC\u30C4', zh: '\u9774\u5B50' },
        '\u30B9\u30CB\u30FC\u30AB\u30FC': { ko: '\uC6B4\uB3D9\uD654', en: 'Sneakers', ja: '\u30B9\u30CB\u30FC\u30AB\u30FC', zh: '\u8FD0\u52A8\u978B' },
        '\u8FD0\u52A8\u978B': { ko: '\uC6B4\uB3D9\uD654', en: 'Sneakers', ja: '\u30B9\u30CB\u30FC\u30AB\u30FC', zh: '\u8FD0\u52A8\u978B' },
        '\u30B9\u30EA\u30C3\u30D1': { ko: '\uC2AC\uB9AC\uD37C', en: 'Slippers', ja: '\u30B9\u30EA\u30C3\u30D1', zh: '\u62D6\u978B' },
        '\u62D6\u978B': { ko: '\uC2AC\uB9AC\uD37C', en: 'Slippers', ja: '\u30B9\u30EA\u30C3\u30D1', zh: '\u62D6\u978B' },
        '\u30AF\u30ED\u30C3\u30AF\u30B9': { ko: '\uD06C\uB85D\uC2A4', en: 'Clogs', ja: '\u30AF\u30ED\u30C3\u30AF\u30B9', zh: '\u6D1E\u6D1E\u978B' },
        '\u6D1E\u6D1E\u978B': { ko: '\uD06C\uB85D\uC2A4', en: 'Clogs', ja: '\u30AF\u30ED\u30C3\u30AF\u30B9', zh: '\u6D1E\u6D1E\u978B' },
        '\u30B9\u30DD\u30FC\u30C4\u30A6\u30A7\u30A2': { ko: '\uC6B4\uB3D9\uBCF5', en: 'Sportswear', ja: '\u30B9\u30DD\u30FC\u30C4\u30A6\u30A7\u30A2', zh: '\u8FD0\u52A8\u670D' },
        '\u8FD0\u52A8\u670D': { ko: '\uC6B4\uB3D9\uBCF5', en: 'Sportswear', ja: '\u30B9\u30DD\u30FC\u30C4\u30A6\u30A7\u30A2', zh: '\u8FD0\u52A8\u670D' },
        '\u30C8\u30C3\u30D7\u30B9': { ko: '\uC0C1\uC758', en: 'Top', ja: '\u30C8\u30C3\u30D7\u30B9', zh: '\u4E0A\u88C5' },
        '\u4E0A\u88C5': { ko: '\uC0C1\uC758', en: 'Top', ja: '\u30C8\u30C3\u30D7\u30B9', zh: '\u4E0A\u88C5' },
        '\u30DC\u30C8\u30E0\u30B9': { ko: '\uD558\uC758', en: 'Bottoms', ja: '\u30DC\u30C8\u30E0\u30B9', zh: '\u4E0B\u88C5' },
        '\u4E0B\u88C5': { ko: '\uD558\uC758', en: 'Bottoms', ja: '\u30DC\u30C8\u30E0\u30B9', zh: '\u4E0B\u88C5' },
        '\u30AB\u30FC\u30C7\u30A3\u30AC\u30F3': { ko: '\uAC00\uB514\uAC74', en: 'Cardigan', ja: '\u30AB\u30FC\u30C7\u30A3\u30AC\u30F3', zh: '\u5F00\u886B' },
        '\u5F00\u886B': { ko: '\uAC00\uB514\uAC74', en: 'Cardigan', ja: '\u30AB\u30FC\u30C7\u30A3\u30AC\u30F3', zh: '\u5F00\u886B' },
        '\u30B8\u30FC\u30F3\u30BA': { ko: '\uCCAD\uBC14\uC9C0', en: 'Jeans', ja: '\u30B8\u30FC\u30F3\u30BA', zh: '\u725B\u4ED4\u88E4' },
        '\u725B\u4ED4\u88E4': { ko: '\uCCAD\uBC14\uC9C0', en: 'Jeans', ja: '\u30B8\u30FC\u30F3\u30BA', zh: '\u725B\u4ED4\u88E4' }
    };
    window.closetText = key => categories[key]?.[current] || dynamicText[key]?.[current] || key;
    window.closetItemName = name => [...Object.entries(clothingNames), ...Object.entries(multilingualClothingNames)]
        .sort(([a], [b]) => b.length - a.length)
        .reduce((text, [source, translations]) => {
            const escaped = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return text.replace(new RegExp(escaped, 'gi'), translations[current] || source);
        }, String(name || ''));
    window.closetLaundryGuide = (category, itemName, original) => {
        if (current === 'ko') return window.ClosetServices?.getDetailedLaundryGuide(category, itemName) || original || '';
        const name = String(itemName || '').toLowerCase();
        let kind = 'general';
        if (category === '\uC2E0\uBC1C') kind = 'shoes';
        else if (['\uCCAD\uBC14\uC9C0', '\uB370\uB2D8'].some(word => name.includes(word))) kind = 'denim';
        else if (category === '\uD558\uC758') kind = 'bottoms';
        else if (category === '\uC544\uC6B0\uD130' || ['\uB2C8\uD2B8', '\uAC00\uB514\uAC74', '\uC870\uB07C'].some(word => name.includes(word))) kind = 'delicate';
        const guides = {
            en: {
                general: '[Temperature] Use water at 30–40°C or below\n[Detergent] Regular laundry detergent or oxygen bleach\n[Care tips] Sort by color and wash on a standard cycle. (Recommended: after each wear)',
                delicate: '[Temperature] Use cold or lukewarm water below 30°C\n[Detergent] Mild detergent (wool wash)\n[Care tips] Do not wring. Press out water with a towel and dry in the shade. (Recommended: after 4–5 wears)',
                denim: '[Temperature] Use cold water below 30°C (hand washing recommended)\n[Detergent] Mild detergent (avoid bleach)\n[Care tips] Turn inside out and wash separately to reduce fading. (Recommended: after about 10 wears)',
                shoes: '[Temperature] Use lukewarm water\n[Detergent] Mild detergent and a soft brush\n[Care tips] Remove laces and insoles, then air-dry in the shade. Avoid direct sunlight.',
                bottoms: '[Temperature] Use water below 30°C\n[Detergent] Regular or mild detergent\n[Care tips] Empty the pockets, turn inside out, and wash after several wears.'
            },
            ja: {
                general: '[温度] 30～40°C以下の水を使用\n[洗剤] 一般的な洗濯洗剤または酸素系漂白剤\n[洗濯のポイント] 色物を分けて標準コースで洗います。（目安：着用ごと）',
                delicate: '[温度] 水または30°C以下のぬるま湯\n[洗剤] 中性洗剤（ウール用洗剤）\n[洗濯のポイント] ねじって絞らず、タオルで水気を取り、陰干しします。（目安：4～5回着用ごと）',
                denim: '[温度] 冷水（手洗いがおすすめ）\n[洗剤] 中性洗剤（漂白剤は避けてください）\n[洗濯のポイント] 色落ちを防ぐため裏返して単独で洗います。（目安：約10回着用ごと）',
                shoes: '[温度] ぬるま湯を使用\n[洗剤] 中性洗剤と柔らかいブラシ\n[洗濯のポイント] 靴ひもと中敷きを外し、直射日光を避けて陰干しします。',
                bottoms: '[温度] 30°C以下の水を使用\n[洗剤] 一般洗剤または中性洗剤\n[洗濯のポイント] ポケットを空にして裏返し、数回着用した後に洗います。'
            },
            zh: {
                general: '[水温] 使用30～40°C以下的水\n[洗涤剂] 普通洗衣液或氧系漂白剂\n[洗护提示] 按颜色分类后使用标准程序清洗。（建议：每次穿着后）',
                delicate: '[水温] 使用冷水或30°C以下的温水\n[洗涤剂] 中性洗涤剂（羊毛专用洗剂）\n[洗护提示] 不要拧绞，用毛巾吸去水分后阴干。（建议：穿着4～5次后）',
                denim: '[水温] 使用冷水（建议手洗）\n[洗涤剂] 中性洗涤剂（避免使用漂白剂）\n[洗护提示] 翻面并单独清洗，可减少褪色。（建议：穿着约10次后）',
                shoes: '[水温] 使用温水\n[洗涤剂] 中性洗涤剂和软毛刷\n[洗护提示] 取下鞋带和鞋垫后阴干，避免阳光直射。',
                bottoms: '[水温] 使用30°C以下的水\n[洗涤剂] 普通或中性洗涤剂\n[洗护提示] 清空口袋并翻面，穿着几次后再清洗。'
            }
        };
        return guides[current]?.[kind] || original || '';
    };
    let current = localStorage.getItem('closet_language') || 'ko';

    function applyLanguage(language = current) {
        current = copy[language] ? language : 'ko';
        document.documentElement.lang = locales[current];
        document.querySelectorAll('[data-language]').forEach(button => {
            button.setAttribute('aria-current', button.dataset.language === current ? 'true' : 'false');
        });
        Object.entries(copy[current]).forEach(([selector, values]) => {
            const nodes = document.querySelectorAll(selector);
            nodes.forEach((node, index) => {
                const value = values[index] ?? values[0];
                if (node instanceof HTMLInputElement) node.placeholder = value;
                else if (node.id === 'btn-google-login' || node.id === 'btn-google-signup') node.innerHTML = `<i class="fa-brands fa-google text-red-500"></i>${value}`;
                else if (node.id === 'btn-get-rate') node.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles text-pink-400"></i> ${value}`;
                else if (node.id === 'btn-get-rec') node.innerHTML = `<i class="fa-solid fa-sparkles text-indigo-200"></i> ${value}`;
                else if (node.id === 'btn-logout') node.innerHTML = `<i class="fa-solid fa-right-from-bracket mr-2"></i>${value}`;
                else if (node.id === 'btn-submit-add') node.innerHTML = `<i class="fa-solid fa-robot mr-1 text-slate-300"></i> ${value}`;
                else if (node.id === 'btn-share-coord') node.innerHTML = `<i class="fa-solid fa-share-nodes text-slate-400"></i> ${value}`;
                else if (node.matches('#rate-result-container h3, #rec-result-container h3')) {
                    const icon = node.querySelector('i');
                    node.innerHTML = `${icon ? icon.outerHTML + ' ' : ''}${value}`;
                }
                else if (node.matches('button') && node.querySelector('i, svg')) {
                    node.setAttribute('aria-label', value);
                    node.setAttribute('title', value);
                }
                else if (node.id === 'view-closet' || node.id === 'closet-category-filters') node.setAttribute('aria-label', value);
                else if (node.matches('.onboarding-slide p')) node.innerHTML = value;
                else if (node.matches('#modal-settings label')) node.firstChild.textContent = `${value} `;
                else if (node.matches('.language-toggle')) node.setAttribute('aria-label', value);
                else node.textContent = value;
            });
        });
        const myPageCopy = {
            ko: ['마이페이지', '내 계정', '옷장 멤버', '내 옷장', '코디 평가', '맞춤 추천', '옷장 현황', '전체 옷', '즐겨찾기', '카테고리', '옷장 사용 팁', '마음에 드는 옷은 하트로 모아보세요.', '즐겨찾기한 옷은 각 카테고리에서 먼저 보여요. 옷을 등록하고 나만의 옷장을 채워보세요.', '나만의 옷장을 관리해 보세요', '계정 정보', '이름', '프로필 사진', '이메일', '비밀번호', '비밀번호 원문은 저장하지 않으며 일부만 가려 표시합니다.'],
            en: ['My Page', 'My account', 'Closet member', 'My Closet', 'Outfit Rating', 'Recommendations', 'Closet summary', 'Items', 'Favorites', 'Categories', 'Closet tip', 'Save the clothes you love with a heart.', 'Favorite clothes appear first in each category. Add clothes to build your own closet.', 'Manage your personal closet', 'Account details', 'Name', 'Profile photo', 'Email', 'Password', 'Your password is never stored; only a masked preview is shown.'],
            ja: ['マイページ', 'アカウント', 'クローゼットメンバー', 'クローゼット', 'コーデ評価', 'おすすめ', 'クローゼットの状況', '服の数', 'お気に入り', 'カテゴリー', 'クローゼットのヒント', 'お気に入りの服はハートで保存しましょう。', 'お気に入りの服は各カテゴリーの先頭に表示されます。服を登録してクローゼットを充実させましょう。', '自分のクローゼットを管理しましょう', 'アカウント情報', '名前', 'プロフィール写真', 'メールアドレス', 'パスワード', 'パスワードそのものは保存せず、一部を伏せて表示します。'],
            zh: ['我的页面', '我的账户', '衣橱成员', '我的衣橱', '穿搭评分', '穿搭推荐', '衣橱概况', '衣物总数', '收藏', '类别', '衣橱小贴士', '点击爱心收藏喜欢的衣物。', '收藏的衣物会优先显示在各类别中。添加衣物，装满你的专属衣橱。', '管理你的专属衣橱', '账户信息', '姓名', '头像', '邮箱', '密码', '不会保存密码原文，仅显示部分遮挡的预览。']
        }[current];
        document.querySelectorAll('[data-i18n]').forEach(node => {
            const key = node.dataset.i18n;
            const index = ['my-page-title', 'account-label', 'member-label', 'shortcut-closet', 'shortcut-rate', 'shortcut-recommendations', 'closet-summary', 'stat-items', 'stat-favorites', 'stat-categories', 'closet-tip-title', 'closet-tip-head', 'closet-tip-copy', 'account-empty', 'account-details-title', 'account-name-label', 'account-photo-label', 'account-email-label', 'account-password-label', 'account-password-note'].indexOf(key);
            if (index >= 0) node.textContent = myPageCopy[index];
        });
        const closetHeading = document.querySelector('#view-closet h2');
        if (closetHeading && !closetHeading.querySelector('#item-count')) {
            closetHeading.innerHTML = `${copy[current]['#view-closet h2'][0]} <span id="item-count" class="text-indigo-500 text-sm ml-1 bg-indigo-50 px-2 py-0.5 rounded-full font-bold">${ClosetState?.clothingItems?.length || 0}</span>`;
        }
        document.querySelectorAll('.language-toggle').forEach(button => button.setAttribute('title', languageNames[current]));
        const activeSlide = document.querySelector('.onboarding-slide.active');
        const onboardingButton = document.getElementById('btn-onboarding-next');
        if (activeSlide && onboardingButton) onboardingButton.textContent = window.closetText(activeSlide.dataset.slide === '2' ? '시작하기' : '다음');
        const darkButton = document.getElementById('btn-toggle-dark');
        if (darkButton) darkButton.textContent = window.closetText(document.body.classList.contains('dark-mode') ? '켜짐' : '끔');
        const settingsLanguageLabel = document.getElementById('settings-language-label');
        if (settingsLanguageLabel) settingsLanguageLabel.textContent = ({ ko: '언어', en: 'Language', ja: '言語', zh: '语言' })[current];
        const loadingText = {
            ko: ['스마트 옷장', '나만의 옷장을 준비하고 있어요', '로그인 중'],
            en: ['Smart Closet', 'Getting your wardrobe ready', 'Signing in'],
            ja: ['スマートクローゼット', 'クローゼットを準備しています', 'ログイン中'],
            zh: ['智能衣橱', '正在准备你的衣橱', '正在登录']
        }[current];
        const loadingTitle = document.getElementById('login-loading-title');
        const loadingSubtitle = document.getElementById('login-loading-subtitle');
        const loadingScreen = document.getElementById('login-loading-screen');
        if (loadingTitle) loadingTitle.textContent = loadingText[0];
        if (loadingSubtitle) loadingSubtitle.textContent = loadingText[1];
        if (loadingScreen) loadingScreen.setAttribute('aria-label', loadingText[2]);
        window.applyClosetTourLanguage?.();
        localStorage.setItem('closet_language', current);
        const userTitle = document.getElementById('user-title');
        if (userTitle && window.ClosetState?.currentUser) userTitle.textContent = `${window.ClosetState.currentUser}${window.closetText('님의 옷장')}`;
        if (window.ClosetView && document.readyState !== 'loading') {
            const checkedRates = [...document.querySelectorAll('.rate-item-radio:checked')].map(input => [input.dataset.category, input.value]);
            const rateResult = document.getElementById('rate-result');
            const savedResult = rateResult?.innerHTML || '';
            const resultWasVisible = !document.getElementById('rate-result-container')?.classList.contains('hidden');
            const recResult = document.getElementById('rec-result');
            const recWasVisible = !document.getElementById('rec-result-container')?.classList.contains('hidden');
            window.ClosetView.renderCloset();
            window.ClosetView.renderRateList();
            checkedRates.forEach(([category, value]) => {
                const input = [...document.querySelectorAll('.rate-item-radio')].find(candidate => candidate.dataset.category === category && candidate.value === value);
                if (input) input.checked = true;
            });
            if (rateResult && savedResult) {
                const selectedMap = Object.fromEntries(checkedRates.filter(([, value]) => value));
                rateResult.innerHTML = window.ClosetRecommendations && Object.keys(selectedMap).length
                    ? window.ClosetRecommendations.generateFixedRateResult(selectedMap)
                    : savedResult;
            }
            if (resultWasVisible) document.getElementById('rate-result-container')?.classList.remove('hidden');
            if (recWasVisible && recResult && window.ClosetRecommendations) {
                recResult.innerHTML = window.ClosetRecommendations.generateDynamicRecResult({
                    occasion: document.getElementById('rec-occasion')?.value || '',
                    weather: document.getElementById('rec-weather')?.value || '',
                    closet: window.ClosetState?.clothingItems || []
                });
            }
            const detailModal = document.getElementById('modal-detail');
            const detailItemId = document.getElementById('detail-content')?.dataset.itemId;
            if (detailModal && !detailModal.classList.contains('hidden') && detailItemId) window.showDetail?.(detailItemId);
        }
    }

    window.applyClosetLanguage = applyLanguage;
    document.addEventListener('DOMContentLoaded', () => {
        const buttons = document.querySelectorAll('.language-toggle');
        const menu = document.getElementById('language-menu');
        buttons.forEach(button => button.addEventListener('click', () => {
            const opening = menu.classList.contains('hidden');
            menu.classList.toggle('hidden', !opening);
            buttons.forEach(toggle => toggle.setAttribute('aria-expanded', String(opening)));
        }));
        document.querySelectorAll('.language-option').forEach(option => option.addEventListener('click', () => {
            applyLanguage(option.dataset.language);
            menu.classList.add('hidden');
            buttons.forEach(button => button.setAttribute('aria-expanded', 'false'));
        }));
        document.addEventListener('click', event => {
            if (!event.target.closest('.language-toggle, #language-menu')) {
                menu?.classList.add('hidden');
                buttons.forEach(button => button.setAttribute('aria-expanded', 'false'));
            }
        });
        applyLanguage(current);
    });
})();
