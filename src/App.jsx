import { useRef, useState } from 'react'
import './App.css'
import SubEditor from './components/SubEditor'
import SubList from './components/SubList'
import Header from './components/Header'
import { addOneMonth } from './utils'

const mockData = [
  {
    id: 0,
    firstDate: '2026-12-01',
    content: '유튜브',
    price: 14900,
    renewalDate: addOneMonth('2026-12-01'), // 구독일 한 달 뒤
    canceled: false,
    url: 'https://www.youtube.com/',
  },
]

function App() {
  const [subscribes, setSubscribes] = useState(mockData)
  const idRef = useRef(1)

  // SubEditor 가 onCreate({ content, price, firstDate, url }) 처럼 "객체 하나"로 보내므로
  // 여기서도 { } 로 풀어서 받아야 해요.
  const onCreate = ({ content, price, firstDate, url }) => {
    const newSubscribe = {
      id: idRef.current++,
      firstDate: firstDate,
      content: content,
      price: price,
      renewalDate: addOneMonth(firstDate), // 구독일 한 달 뒤 자동 계산
      canceled: false,
      url: url,
    }
    setSubscribes([newSubscribe, ...subscribes])
  }

  const onUpdate = (targetId, updates) => {
    setSubscribes((prev) =>
      prev.map((sub) => {
        if (sub.id !== targetId) return sub // 다른 구독은 그대로
        const updated = { ...sub, ...updates } // 바뀐 값만 덮어쓰기
        if (updates.firstDate) {
          // 구독일이 바뀌었으면 재구독일도 다시 계산
          updated.renewalDate = addOneMonth(updated.firstDate)
        }
        return updated
      })
    )
  }

  const onDelete = (targetId) => {
    setSubscribes(subscribes.filter((sub) => sub.id !== targetId))
  }

  return (
    <div className='App'>
      <Header />
      <SubEditor onCreate={onCreate} />
      <SubList subscribes={subscribes} onUpdate={onUpdate} onDelete={onDelete} />
    </div>
  )
}

export default App