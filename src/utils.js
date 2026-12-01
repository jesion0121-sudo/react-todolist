// ===== 자주 쓰는 서비스 이름표 (내가 지은 이름: KNOWN_NAMES) =====
// 여기에 없는 사이트는 getNameFromUrl 에서 영어 이름으로 자동 변환돼요.
const KNOWN_NAMES = {
    'youtube.com': '유튜브',
    'netflix.com': '넷플릭스',
    'spotify.com': '스포티파이',
    'coupang.com': '쿠팡',
    'disneyplus.com': '디즈니플러스',
    'tving.com': '티빙',
    'wavve.com': '웨이브',
    'watcha.com': '왓챠',
    'notion.so': '노션',
    'chatgpt.com': 'ChatGPT',
    'claude.ai': 'Claude',
    'apple.com': '애플',
    'naver.com': '네이버',
    'kakao.com': '카카오',
    'melon.com': '멜론',
    'genie.co.kr': '지니',
}

// ===== 주소 다듬기: "youtube.com" → "https://youtube.com/" (잘못된 주소는 '') =====
export function normalizeUrl(input) {
    let text = String(input || '').trim() // [내장] trim() : 앞뒤 공백 제거
    if (!text) return ''

    // http:// 또는 https:// 로 시작하지 않으면 앞에 붙여요
    if (!/^https?:\/\//i.test(text)) {
        text = 'https://' + text
    }

    try {
        const parsed = new URL(text) // [내장] URL : 주소를 부분별로 쪼개주는 도구
        if (!parsed.hostname.includes('.')) return '' // 점이 없으면 진짜 사이트가 아님
        return parsed.href
    } catch (error) {
        return ''
    }
}

// ===== 주소 → 서비스 이름 (한글 이름 우선, 없으면 영어) =====
export function getNameFromUrl(input) {
    const fullUrl = normalizeUrl(input)
    if (!fullUrl) return ''

    const host = new URL(fullUrl).hostname.replace(/^www\./, '')

    for (const key in KNOWN_NAMES) {
        if (host === key || host.endsWith('.' + key)) {
            return KNOWN_NAMES[key]
        }
    }

    const parts = host.split('.')
    let main = parts[parts.length - 2] || parts[0]
    if (['co', 'com', 'or', 'ne', 'go'].includes(main) && parts.length >= 3) {
        main = parts[parts.length - 3]
    }
    return main.charAt(0).toUpperCase() + main.slice(1)
}

// ===== 한 달 뒤 날짜: "2026-12-01" → "2027-01-01" (1월 31일 → 2월 28일) =====
export function addOneMonth(dateString) {
    if (!dateString) return ''
    const [year, month, day] = dateString.split('-').map(Number)

    // 월은 0부터 시작하므로 month 를 그대로 넣으면 "다음 달"이에요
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
