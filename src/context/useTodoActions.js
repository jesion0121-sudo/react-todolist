import { ACTIONS } from './actions'

export const createTodoActions = (dispatch, idRef) => {
    return {
        createTodo: (content) => {
            const text = (content ?? "").trim()

            if (!text) return;
            const todo = {
                id: idRef.current++,
                isDone: false,
                content: text,
                date: new Date().getTime()

            }
            dispatch({type:ACTIONS.CREATE,todo})
        },
        toggleTodo:(id)=>dispatch({type:ACTIONS.TOGGLE,id}),
        updateTodo:(targetId,updates)=>{
            dispatch({
                type:ACTIONS.UPDATE,
                targetId,
                updates
            })
        },
        deleteTodo:(id)=>dispatch({type:ACTIONS.DELETE,id})
    }

}