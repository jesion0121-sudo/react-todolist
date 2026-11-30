import { useRef, useState } from 'react'
import './App.css'
import SubEditor from './components/SubEditor';
import SubList from './components/SubList';
import Header from './components/Header';

//재구독일 변수 만들기
const resubscribe = new Date() + 30


const mockData = [
  {
    id: 0,
    firstDate: "구독일",
    content: "YOUTUBE",
    price: 14900,
    renewalDate: "재구독일",
    canceled: false,
    url: "url"
  },
]

function App() {
  const [subscribes, setSubscribes] = useState(mockData)
  const idRef = useRef(1)

  const onCreate = (content, price, firstDate) => {
    const newSubscribe = {
      id: idRef.current++,
      firstDate: firstDate,
      content: content,
      price: price,
      renewalDate: "재구독일",
      canceled: false,
      url: "url"
    }
    setSubscribes([newSubscribe, ...subscribes])
  }

  const onUpdate = (targetId, updates) => {

    setSubscribes((prev) =>
      prev.map((sub) =>
        sub.id == targetId
          ? { ...sub, ...updates }
          : sub))
  }

  const onDeleat = (targetId) => {
    setSubscribes(subscribes.filter((sub) => sub.id !== targetId))
  }



  return (
    <div className='App'>
      <Header />
      <SubEditor onCreate={onCreate} />
      <SubList subscribes={subscribes} onUpdate={onUpdate} onDeleat={onDeleat} />
    </div>
  );
}

export default App