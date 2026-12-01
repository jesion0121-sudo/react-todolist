import { useEffect, useRef, useState } from 'react'
import './App.css'
import SubEditor from './components/SubEditor'
import SubList from './components/SubList'
import Header from './components/Header'
import { addOneMonth } from './utils'

const STORAGE_KEY = 'my_subscribes'

const mockData = [
  {
    id: 0,
    firstDate: '2026-12-01',
    content: '유튜브',
    price: 14900,
    renewalDate: addOneMonth('2026-12-01'),
    canceled: false,
    url: 'https://www.youtube.com/',
  },
]

// 앱 최초 실행 시 localStorage에서 저장된 목록 불러오기
function getInitialSubscribes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch (error) {
    console.error('저장된 구독 목록을 불러오지 못했습니다:', error)
  }
  return mockData
}

function App() {
  const [subscribes, setSubscribes] = useState(getInitialSubscribes)

  // 새로고침 후 새 항목을 추가할 때 기존 id와 겹치지 않도록 최대값 + 1로 설정
  const maxId = subscribes.reduce((max, sub) => Math.max(max, sub.id), -1)
  const idRef = useRef(maxId + 1)

  // subscribes가 바뀔 때마다(추가·수정·해지·삭제) localStorage에 자동 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscribes))
  }, [subscribes])

  const onCreate = ({ content, price, firstDate, url }) => {
    const newSubscribe = {
      id: idRef.current++,
      firstDate,
      content,
      price,
      renewalDate: addOneMonth(firstDate),
      canceled: false,
      url,
    }
    setSubscribes((prev) => [newSubscribe, ...prev])
  }

  const onUpdate = (targetId, updates) => {
    setSubscribes((prev) =>
      prev.map((sub) => {
        if (sub.id !== targetId) return sub
        const updated = { ...sub, ...updates }
        if (updates.firstDate) {
          updated.renewalDate = addOneMonth(updated.firstDate)
        }
        return updated
      })
    )
  }

  const onDelete = (targetId) => {
    setSubscribes((prev) => prev.filter((sub) => sub.id !== targetId))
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