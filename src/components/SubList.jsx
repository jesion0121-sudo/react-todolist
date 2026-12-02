import React, { useMemo, useState } from 'react'
import './SubList.css'
import SubItem from './SubItem'
import { useSubStore } from '../context/SubContext'

const SubList = () => {
    const { subscribes } = useSubStore()
    const [search, setSearch] = useState('')

    const filteredSubs = useMemo(() => {
        const list = search === ''
            ? [...subscribes]
            : subscribes.filter((sub) =>
                sub.content.toLowerCase().includes(search.toLowerCase())
            )
        // 해지된 항목(canceled: true)을 맨 아래로
        return list.sort((a, b) => Number(a.canceled) - Number(b.canceled))
    }, [subscribes, search])

    return (
        <div className='SubList'>
            <div className="list-header">
                <h4>Subscribe List</h4>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder='검색어를 입력하세요'
                />
            </div>
            <div className="subs-wrapper">
                {filteredSubs.map((sub) => (
                    <SubItem key={sub.id} {...sub} />
                ))}
            </div>
        </div>
    )
}

export default SubList