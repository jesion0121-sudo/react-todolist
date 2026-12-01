import React, { useRef, useState } from 'react'
import './SubEditor.css'
import { getNameFromUrl, normalizeUrl } from '../utils'

const SubEditor = ({ onCreate }) => {
  const [url, setUrl] = useState('') // 첫 입력창: 구독 주소(URL)
  const [price, setPrice] = useState('')

  // 오늘 날짜 설정하기
  const today = new Date()
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const [firstDate, setFirstDate] = useState(todayString)
  const urlRef = useRef()
  const priceRef = useRef()
  const firstDateRef = useRef()

  const onChangeUrl = (e) => {
    setUrl(e.target.value)
  }
  const onChangePrice = (e) => {
    setPrice(e.target.value)
  }
  // 예전엔 주석 처리돼 있어서 날짜를 바꿀 수 없었어요
  const onChangeFirstDate = (e) => {
    setFirstDate(e.target.value)
  }

  // 비어 있는 칸을 찾아 커서를 두고, 비어 있으면 true
  const focusEmptyInput = () => {
    if (url.trim() === '') {
      urlRef.current.focus()
      return true
    }
    if (price.trim() === '') {
      priceRef.current.focus()
      return true
    }
    if (firstDate.trim() === '') {
      firstDateRef.current.focus()
      return true
    }
    return false
  }

  // Enter 를 누르면 nextRef 가 가리키는 다음 칸으로 이동
  // e.nativeEvent.isComposing : 한글을 조합하는 중이면 true → 이때 Enter 는 무시 (글자 중복 방지)
  const onKeytab = (e, nextRef) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      nextRef.current.focus()
    }
  }

  const onKeyDate = (e) => {
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault()
      onSubmit()
    }
  }

  const onSubmit = () => {
    const isEmpty = focusEmptyInput()
    if (isEmpty) {
      return
    }

    const fullUrl = normalizeUrl(url) // "youtube.com" → "https://youtube.com/"
    if (!fullUrl) {
      alert('올바른 주소(URL)를 입력해 주세요. 예: youtube.com')
      urlRef.current.focus()
      return
    }

    onCreate({
      url: fullUrl,
      content: getNameFromUrl(fullUrl), // 주소에서 만든 한글/영어 이름
      price,
      firstDate,
    })
    setUrl('')
    setPrice('')
    setFirstDate(todayString)

    urlRef.current.focus()
  }

  return (
    <div className='Editor'>
      <input
        className='add content'
        type="text"
        ref={urlRef}
        value={url}
        onKeyDown={(e) => onKeytab(e, priceRef)}
        onChange={onChangeUrl}
        placeholder='구독 주소(URL) 입력  예: youtube.com' />
      <input
        className='add price'
        type="text"
        ref={priceRef}
        value={price}
        onKeyDown={(e) => onKeytab(e, firstDateRef)}
        onChange={onChangePrice}
        placeholder='가격 추가' />
      <span className="firstDate">구독일</span>
      <input
        className='add firstDate'
        type="date"
        ref={firstDateRef}
        value={firstDate}
        onChange={onChangeFirstDate}
        onKeyDown={onKeyDate}
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default SubEditor