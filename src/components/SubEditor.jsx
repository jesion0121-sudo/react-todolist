import React, { useRef, useState } from 'react'
import './SubEditor.css'
import { getUrlFromName } from '../utils'
import { useSubStore } from '../context/SubContext'

const SubEditor = () => {
  const { createSub } = useSubStore() // 예전의 onCreate props 자리

  const [content, setContent] = useState('')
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

  const focusEmptyInput = () => {
    if (content.trim() === '') { contentRef.current.focus(); return true }
    if (price.trim() === '') { priceRef.current.focus(); return true }
    if (firstDate.trim() === '') { firstDateRef.current.focus(); return true }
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
    if (focusEmptyInput()) return

    const trimmedContent = content.trim()
    const matchedUrl = getUrlFromName(trimmedContent)

    createSub({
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
        onChange={(e) => setContent(e.target.value)}
        placeholder='구독 서비스 입력  예: 유튜브' />
      <input
        className='add price'
        type="text"
        ref={priceRef}
        value={price}
        onKeyDown={(e) => onKeytab(e, firstDateRef)}
        onChange={(e) => setPrice(e.target.value)}
        placeholder='가격 추가' />
      <span className='FirstDate-box'>
        <p className="firstDate-p">구독일</p>
        <input
          className='add firstDate'
          type="date"
          ref={firstDateRef}
          value={firstDate}
          onChange={(e) => setFirstDate(e.target.value)}
          onKeyDown={onKeyDate}
        />
      </span>
      <button onClick={onSubmit}>추가</button>
    </div>
  )
}

export default SubEditor