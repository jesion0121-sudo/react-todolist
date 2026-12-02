import { ACTIONS } from './actions'
import { addOneMonth } from '../utils'

// state: 지금 구독 목록, action: { type: 이름표, ...필요한 재료 }
export const subReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.INIT:
            return action.subscribes ?? []

        case ACTIONS.CREATE:
            return [action.subscribe, ...state]

        case ACTIONS.UPDATE:
            return state.map((sub) => {
                if (sub.id !== action.targetId) return sub
                const updated = { ...sub, ...action.updates }
                // 구독일이 바뀌면 재구독일도 한 달 뒤로 다시 계산
                if (action.updates.firstDate) {
                    updated.renewalDate = addOneMonth(updated.firstDate)
                }
                return updated
            })

        case ACTIONS.DELETE:
            return state.filter((sub) => sub.id !== action.id)

        default:
            return state
    }
}