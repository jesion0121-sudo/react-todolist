import React, { useRef, useState } from 'react'
import './SubEditor.css'

const SubEditor = ({ onCreate }) => {
  const [content, setContent] = useState('')
  const [price, setPrice] = useState('')


  //오늘 날짜 설정하기
  const today = new Date()
  const todayString = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0')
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
  // const onChangeDate = (e) => {
  //   setDate(e.target.value)
  // }

  const focusEmptyInput = () =>{
    if(content.trim() === '') {
      contentRef.current.focus()
      return true
    }
    if(price.trim() === '') {
      priceRef.current.focus()
      return true
    }
    if(firstDate.trim() === '') {
      firstDateRef.current.focus()
      return true
    }
    return false
  }

  
  
  
  
  const onKeytab = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      
      const isEmpty = focusEmptyInput()
      
      if(!isEmpty){
        firstDateRef.current.focus()
      }
    }
  }

  const onKeyDate = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onSubmit()
    }
  }

  const onSubmit = () => {
      const isEmpty = focusEmptyInput()

    if (isEmpty) {
      return
    }
    onCreate({content, price, firstDate})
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
        onKeyDown={(e)=>onKeytab(e,priceRef)}
        onChange={onChangeContent}
        placeholder='새로운 구독 추가' />
      <input
        className='add price'
        type="text"
        ref={priceRef}
        value={price}
        onKeyDown={(e)=>onKeytab(e,firstDateRef)}
        onChange={onChangePrice}
        placeholder='가격 추가' />
      <span className="firstDate">구독일</span>
      <input
        className='add firstDate'
        type="date"
        ref={firstDateRef}
        value={firstDate}
        onKeyDown={onKeyDate}
      />
      <button
      onClick={onSubmit}
      >추가</button>
    </div>
  )
}

export default SubEditor