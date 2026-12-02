import React, { useState ,useMemo} from 'react'
import TodoItem from './TodoItem'
import './TodoList.css'
import { useTodoStore } from '../context/TodoContext'

const TodoList = () => {
    const {todos}=useTodoStore()
    const [search, setSearch] = useState('')


    const filteredTodos = useMemo(() => {
        if (search == '') {
            return todos;
        }
        const q =search.toLowerCase()

        return todos.filter((todo) =>
            todo.content
                .toLowerCase()
                .includes(q)
        )
    },[todos, search])
    return (
        <div className='TodoList'>
            <h4>Todo List </h4>
            <input type="text"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                placeholder='검색어를 입력하세요' />
            <div className="todos-wrapper">
                {filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} {...todo}  />
                ))}
            </div>
        </div>
    )
}

export default TodoList