import React, { useState } from 'react'
import './SubItem.css'
import { addOneMonth, formatKorean, formatPrice, getNameFromUrl, normalizeUrl } from '../utils'

const SubItem = ({ id, canceled, content, price, firstDate, renewalDate, onUpdate, onDelete, url }) => {
  const [isEdit, setIsEdit] = useState(false)
  const [editUrl, setEditUrl] = useState(url)
  const [editContent, setEditContent] = useState(content)
  const [editPrice, setEditPrice] = useState(price)
  const [editFirstDate, setEditFirstDate] = useState(firstDate) // "2026-12-01" 형태 그대로

  // 재구독일은 state 로 따로 두지 않고, 수정창의 구독일에서 매번 계산해요.
  // (예전엔 처음 값에 고정돼서 구독일을 바꿔도 재구독일이 안 바뀌었어요)
  const editRenewalDate = addOneMonth(editFirstDate)

  // 주소를 고치면 이름 칸(editContent)에 한글/영어 이름이 자동으로 들어가요
  const onChangeEditUrl = (e) => {
    const value = e.target.value
    setEditUrl(value)
    const name = getNameFromUrl(value)
    if (name) {
      // 주소를 다 치기 전(이름이 아직 ''일 때)에는 이름 칸을 지우지 않아요
      setEditContent(name)
    }
  }

  const onChangeCheck = () => onUpdate(id, { canceled: !canceled })

  const onClickUpdate = () => {
    if (isEdit) {
      if (!editContent.trim()) return

      const fullUrl = normalizeUrl(editUrl)
      if (!fullUrl) {
        alert('올바른 주소(URL)를 입력해 주세요')
        return
      }

      // renewalDate 는 보내지 않아도 돼요. App 의 onUpdate 가 firstDate 를 보고 다시 계산해요.
      onUpdate(id, {
        content: editContent,
        price: editPrice,
        url: fullUrl,
        firstDate: editFirstDate,
      })
    }
    setIsEdit(!isEdit)
  }

  const onClickDeleteButton = () => {
    onDelete(id)
  }

  // 이동: 저장해 둔 주소를 새 탭으로 열어요
  const onClickGo = () => {
    if (!url) {
      alert('저장된 주소가 없어요')
      return
    }
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`SubItem ${canceled ? ' canceled' : ''}`}>
      <div className="subcheckbox">
        {/* input type="button" 은 onChange/checked 가 동작하지 않아서 button 으로 바꿨어요 */}
        <button className="cancel" onClick={onChangeCheck}>
          {canceled ? '해지 취소' : '해지'}
        </button>
        <span className="renewalDate">
          재구독 {formatKorean(isEdit ? editRenewalDate : renewalDate)}
        </span>
      </div>
      {isEdit ? (
        <>
          <input type="text"
            className="url"
            onChange={onChangeEditUrl}
            value={editUrl}
            placeholder="구독 주소(URL)"
          />
          {/* "이름" */}
          <input type="text"
            className="content"
            onChange={(e) => setEditContent(e.target.value)}
            value={editContent}
          />
          <input type="text"
            className="price"
            onChange={(e) => setEditPrice(e.target.value)}
            value={editPrice}
          />
          <input type="date"
            className="firstDate"
            onChange={(e) => setEditFirstDate(e.target.value)}
            value={editFirstDate}
          />
        </>
      ) : (
        <>
          {/* "이름" */}
          <div className="content">{content}</div>
          <div className="price">{formatPrice(price)}</div>
          <span className='firstDate'>{formatKorean(firstDate)}</span>
        </>
      )}
      <div className="btn-wrap">
        <button className="updateBtn" onClick={onClickUpdate}>
          {isEdit ? '저장' : '수정'}
        </button>
        <button className="urlBtn" onClick={onClickGo}>이동</button>
        <button className="deleteBtn" onClick={onClickDeleteButton}>삭제</button>
      </div>
    </div>
  )
}

export default SubItem