import React, { useState } from 'react'
import './SubList.css'
import SubItem from './SubItem'

const SubList = ({ subscribes, onUpdate, onDelete }) => {
    const [search, setSearch] = useState('')

    const onChangeSearch = (e) => {
        setSearch(e.target.value)
    }

    const filteredData = () => {
        const list = search === ''
            ? [...subscribes]
            : subscribes.filter((sub) =>
                sub.content.toLowerCase().includes(search.toLowerCase())
            )
        // 해지된 항목(canceled: true)을 맨 아래로 정렬
        return list.sort((a, b) => Number(a.canceled) - Number(b.canceled))
    }

    const filteredSubs = filteredData()

    return (
        <div className='SubList'>
            <div className="list-header">
                <h4>Subscribe List</h4>
                <input
                    type="text"
                    value={search}
                    onChange={onChangeSearch}
                    placeholder='검색어를 입력하세요'
                />
            </div>
            <div className="subs-wrapper">
                {filteredSubs.map((sub) => (
                    <SubItem key={sub.id} {...sub} onUpdate={onUpdate} onDelete={onDelete} />
                ))}
            </div>
        </div>
    )
}

export default SubList