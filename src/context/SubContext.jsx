import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react'
import { ACTIONS } from './actions'
import { mockData } from './mockData'
import { subReducer } from './reducer'
import { loadSubs, saveSubs } from './storage'
import { createSubActions } from './useSubActions'

const SubContext = createContext()

export const SubProvider = ({ children }) => {
    const [subscribes, dispatch] = useReducer(subReducer, [])
    const idRef = useRef(0)

    // 1) 처음 한 번: 저장된 목록 불러오기 (없으면 mockData)
    useEffect(() => {
        const saved = loadSubs()
        const initial = saved ?? mockData

        dispatch({ type: ACTIONS.INIT, subscribes: initial })

        const maxId = initial.reduce((max, s) => Math.max(max, s.id), -1)
        idRef.current = maxId + 1
    }, [])

    // 2) 목록이 바뀔 때마다 저장
    useEffect(() => {
        saveSubs(subscribes)
    }, [subscribes])

    const actions = createSubActions(dispatch, idRef)

    return (
        <SubContext.Provider value={{ subscribes, ...actions }}>
            {children}
        </SubContext.Provider>
    )
}

export const useSubStore = () => {
    const v = useContext(SubContext)
    if (!v) throw new Error('useSubStore must be used within SubProvider')
    return v
}