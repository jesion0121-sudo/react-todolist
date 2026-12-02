// 기존 키를 그대로 써서 예전에 저장한 구독 목록도 유지됩니다
const LS_KEY = 'my_subscribes'

export const loadSubs = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(LS_KEY) || 'null')
        return Array.isArray(saved) ? saved : null
    } catch {
        return null
    }
}

export const saveSubs = (subscribes) => {
    localStorage.setItem(LS_KEY, JSON.stringify(subscribes))
}