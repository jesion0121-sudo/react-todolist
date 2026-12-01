import React, { useState } from 'react'
import SubItem from './SubItem'

const SubList = ({ subscribes, onUpdate, onDelete }) => {
    const [search, setSearch] = useState('')

    const onChangeSearch = (e) => {
        setSearch(e.target.value)
    }

    // 검색어가 없으면 전부, 있으면 이름(content)에 검색어가 들어간 것만
    const filteredData = () => {
        if (search === '') {
            return subscribes
        }
        return subscribes.filter((sub) =>
            sub.content.toLowerCase().includes(search.toLowerCase())
        )
    }
    const filteredSubs = filteredData()

    return (
        <div className='SubList'>
            <h4>Subscribe List </h4>
            <input
                type="text"
                value={search}
                onChange={onChangeSearch}
                placeholder='검색어를 입력하세요' />
            <div className="subs-wrapper">
                {filteredSubs.map((sub) => (
                    <SubItem key={sub.id} {...sub} onUpdate={onUpdate} onDelete={onDelete} />
                ))}
            </div>
        </div>
    )
}

export default SubList