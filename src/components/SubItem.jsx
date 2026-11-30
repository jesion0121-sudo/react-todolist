import React, { useState } from 'react'
import './SubItem.css'



const toInputDate = (time) => {
  const d = new Date(time)
  const yy = String(d.getFullYear()).slice(-2)
  const mm = String(d.getMonth() + 1).padStart(2, 0)
  const dd = String(d.getDate()).padStart(2, 0)

  return `${yy}-${mm}-${dd}`
}


const toRenewalDate = (time) => {
  const d = new Date(toInputDate(time))
  d.setMonth(d.getMonth() + 1)

  const yy = String(d.getFullYear()).slice(-2)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')

  return `${yy}년 ${mm}월 ${dd}일`
}



const SubItem = ({ id, canceled, content, price, firstDate, renewalDate, onUpdate, onDelete, url }) => {
  const [isEdit, setIsEdit] = useState(false)
  const [editContent, setEditContent] = useState(content)
  const [editPrice, setEditPrice] = useState(price)
  // const [editUrl, setEditUrl] = useState(url)
  const [editFirstDate, setEditFirstDate] = useState(toInputDate(date))
  const [editRenewalDate, setEditRenewalDate] = useState(toRenewalDate(date))

  const onChangeCheck = () => onUpdate(id, { canceled: !canceled })


  const onClickUpdate = () => {
    if (isEdit) {
      if (!editContent.trim()) return

      onUpdate(id, {
        content: editContent,
        price: editPrice,
        firstDate: new Date(editFirstDate),
        renewalDate: new Date(editRenewalDate)
      })
    }
    setIsEdit(!isEdit)
  }

  const onClickDeleteButton = () => {
    onDelete(id)
  }



  return (
    <div className={`SubItem ${canceled ? " canceled" : ""}`}>
      <div className="subcheckbox">
        <input type="button"
          className="cancel"
          value={"해지"}
          onChange={onChangeCheck}
          checked={canceled} />
        <span className="renewalDate">{editRenewalDate}</span>
      </div>
      {isEdit ? (
        <>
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
          <div className="content">이름</div>
          <div className="price">가격</div>
          {/* "재구독일(월단위, 년단위?)" */}
          <span className='firstDate'>구독일</span>
        </>
      )}
      <div className="btn-wrap">
      <button className="updateBtn">수정</button>
      <button className="urlBtn">이동</button>
      <button className="deleteBtn">삭제</button>
      </div>
    </div>
  )
}

export default SubItem