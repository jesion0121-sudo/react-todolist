// ===== 자주 쓰는 서비스 주소표 (이름 → URL) =====
// 공백과 대소문자는 getUrlFromName에서 자동으로 정리해 비교합니다.
const KNOWN_URLS = {
    유튜브: 'https://www.youtube.com/',
    youtube: 'https://www.youtube.com/',
    넷플릭스: 'https://www.netflix.com/',
    netflix: 'https://www.netflix.com/',
    스포티파이: 'https://open.spotify.com/',
    spotify: 'https://open.spotify.com/',
    쿠팡: 'https://www.coupang.com/',
    coupang: 'https://www.coupang.com/',
    디즈니플러스: 'https://www.disneyplus.com/',
    '디즈니+': 'https://www.disneyplus.com/',
    disneyplus: 'https://www.disneyplus.com/',
    티빙: 'https://www.tving.com/',
    tving: 'https://www.tving.com/',
    웨이브: 'https://www.wavve.com/',
    wavve: 'https://www.wavve.com/',
    왓챠: 'https://watcha.com/',
    watcha: 'https://watcha.com/',
    노션: 'https://www.notion.so/',
    notion: 'https://www.notion.so/',
    chatgpt: 'https://chatgpt.com/',
    챗지피티: 'https://chatgpt.com/',
    claude: 'https://claude.ai/',
    클로드: 'https://claude.ai/',
    애플: 'https://www.apple.com/',
    apple: 'https://www.apple.com/',
    네이버: 'https://www.naver.com/',
    naver: 'https://www.naver.com/',
    카카오: 'https://www.kakao.com/',
    kakao: 'https://www.kakao.com/',
    멜론: 'https://www.melon.com/',
    melon: 'https://www.melon.com/',
    지니: 'https://www.genie.co.kr/',
    genie: 'https://www.genie.co.kr/',
}

// ===== 주소 다듬기: "youtube.com" → "https://youtube.com/" (잘못된 주소는 '') =====
export function normalizeUrl(input) {
    let text = String(input || '').trim()
    if (!text) return ''

    if (!/^https?:\/\//i.test(text)) {
        text = 'https://' + text
    }

    try {
        const parsed = new URL(text)
        if (!parsed.hostname.includes('.')) return ''
        return parsed.href
    } catch (error) {
        return ''
    }
}

// ===== 서비스 이름 → 주소 (목록에 없으면 '') =====
export function getUrlFromName(name) {
    const key = String(name || '').toLowerCase().replace(/\s+/g, '')
    if (!key) return ''
    return KNOWN_URLS[key] || ''
}

// ===== 구글 검색 주소 만들기: "유튜브" → "https://www.google.com/search?q=..." =====
export function getGoogleSearchUrl(keyword) {
    const query = String(keyword || '').trim()
    if (!query) return ''
    return `https://www.google.com/search?q=${encodeURIComponent(query)}`
}

// ===== 한 달 뒤 날짜: "2026-12-01" → "2027-01-01" (1월 31일 → 2월 28일) =====
export function addOneMonth(dateString) {
    if (!dateString) return ''
    const [year, month, day] = dateString.split('-').map(Number)

    const lastDayOfNextMonth = new Date(year, month + 1, 0).getDate()
    const target = new Date(year, month, Math.min(day, lastDayOfNextMonth))

    const yyyy = target.getFullYear()
    const mm = String(target.getMonth() + 1).padStart(2, '0')
    const dd = String(target.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}

// ===== 화면 표시용: "2026-12-01" → "26년 12월 01일" =====
export function formatKorean(dateString) {
    if (!dateString) return '-'
    const [yyyy, mm, dd] = dateString.split('-')
    return `${yyyy.slice(-2)}년 ${mm}월 ${dd}일`
}

// ===== 화면 표시용: 14900 → "14,900원" =====
export function formatPrice(price) {
    if (price === '' || price === null || price === undefined) return '-'
    const n = Number(String(price).replace(/,/g, ''))
    if (Number.isNaN(n)) return String(price)
    return `${n.toLocaleString()}원`
}


// ===== 사이트 로고(파비콘) 주소 가져오기 =====
export function getFaviconUrl(url) {
    if (!url) return ''
    try {
        const host = new URL(url).hostname
        return `https://www.google.com/s2/favicons?domain=${host}&sz=64`
    } catch {
        return ''
    }
}