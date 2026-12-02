import { addOneMonth } from '../utils'

// 저장된 데이터가 하나도 없을 때 처음 보여줄 예시
export const mockData = [
    {
        id: 0,
        firstDate: '2026-12-01',
        content: '유튜브',
        price: 14900,
        renewalDate: addOneMonth('2026-12-01'),
        canceled: false,
        url: 'https://www.youtube.com/',
    },
]