import React, { useRef, useState } from 'react'
import './SubEditor.css'
import { getUrlFromName } from '../utils'

const SubEditor = ({ onCreate }) => {
  const [content, setContent] = useState('') // 첫 입력창: 구독 서비스 이름
  const [price, setPrice] = useState('')

  const today = new Date()
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-')

  const [firstDate, setFirstDate] = useState(todayString)
  const contentRef = useRef()
  const priceRef = useRef()
  const firstDateRef = useRef()

  const onChangeContent = (e) => {
    setContent(e.target.value)
  }
  const onChangePrice = (e) => {
    setPrice(e.target.value)
  }
  const onChangeFirstDate = (e) => {
    setFirstDate(e.target.value)
  }

  const focusEmptyInput = () => {
    if (content.trim() === '') {
      contentRef.current.focus()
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

    const trimmedContent = content.trim()
    const matchedUrl = getUrlFromName(trimmedContent) // 목록에 없으면 ''

    onCreate({
      content: trimmedContent,
      url: matchedUrl,
      price,
      firstDate,
    })

    setContent('')
    setPrice('')
    setFirstDate(todayString)

    contentRef.current.focus()
  }

  return (
    <div className='Editor'>
      <input
        className='add content'
        type="text"
        ref={contentRef}
        value={content}
        onKeyDown={(e) => onKeytab(e, priceRef)}
        onChange={onChangeContent}
        placeholder='구독 서비스 입력  예: 유튜브' />
      <input
        className='add price'
        type="text"
        ref={priceRef}
        value={price}
        onKeyDown={(e) => onKeytab(e, firstDateRef)}
        onChange={onChangePrice}
        placeholder='가격 추가' />
      <span className='FirstDate-box'>
        <p className="firstDate-p">구독일</p>
      <input
        className='add firstDate'
        type="date"
        ref={firstDateRef}
        value={firstDate}
        onChange={onChangeFirstDate}
        onKeyDown={onKeyDate}
        />
        </span>
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default SubEditor