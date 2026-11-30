import React from 'react'
import SubItem from './SubItem'

const SubList = ({subscribes, onUpdate, onDelete }) => {


  return (
  <div className='SubList'>
            <h4>Subscribe List </h4>
            <input type="text"
                // value={search}
                // onChange={onChangeSearch}
                placeholder='' />
            <div className="subs-wrapper">
              <SubItem />
                {/* {filteredTodos.map((todo) => (
                    <SubItem key={todo.id} {...todo} onUpdate={onUpdate} onDelete={onDelete} />
                ))} */}
            </div>
        </div>
    )
}

export default SubList