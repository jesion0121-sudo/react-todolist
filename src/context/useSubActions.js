import { ACTIONS } from './actions'
import { addOneMonth } from '../utils'

// dispatch(주문서 제출 창구)와 idRef(id 번호표)를 받아 함수 모음을 만들어 줍니다
export const createSubActions = (dispatch, idRef) => {
    return {
        createSub: ({ content, price, firstDate, url }) => {
            const subscribe = {
                id: idRef.current++,
                firstDate,
                content,
                price,
                renewalDate: addOneMonth(firstDate),
                canceled: false,
                url,
            }
            dispatch({ type: ACTIONS.CREATE, subscribe })
        },
        updateSub: (targetId, updates) =>
            dispatch({ type: ACTIONS.UPDATE, targetId, updates }),
        deleteSub: (id) => dispatch({ type: ACTIONS.DELETE, id }),
    }
}