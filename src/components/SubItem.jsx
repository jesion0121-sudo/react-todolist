import React, { useState } from 'react'
import './SubItem.css'
import {
  addOneMonth,
  formatKorean,
  formatPrice,
  getFaviconUrl,
  getGoogleSearchUrl,
  getUrlFromName,
  normalizeUrl,
} from '../utils'
import { useSubStore } from '../context/SubContext'

// props는 이제 목록의 "데이터"만 받습니다 (onUpdate, onDelete는 Context에서 꺼냄)
const SubItem = ({ id, canceled, content, price, firstDate, renewalDate, url }) => {
  const { updateSub, deleteSub } = useSubStore()

  const [isEdit, setIsEdit] = useState(false)
  const [editUrl, setEditUrl] = useState(url)
  const [editContent, setEditContent] = useState(content)
  const [editPrice, setEditPrice] = useState(price)
  const [editFirstDate, setEditFirstDate] = useState(firstDate)
  const [logoError, setLogoError] = useState(false)

  const editRenewalDate = addOneMonth(editFirstDate)
  const faviconUrl = getFaviconUrl(url)

  const onChangeEditContent = (e) => {
    const value = e.target.value
    setEditContent(value)
    const matchedUrl = getUrlFromName(value)
    if (matchedUrl) {
      setEditUrl(matchedUrl)
    }
  }

  const onChangeCheck = () => updateSub(id, { canceled: !canceled })

  const onClickUpdate = () => {
    if (isEdit) {
      if (!editContent.trim()) return

      let fullUrl = ''
      if (editUrl.trim()) {
        fullUrl = normalizeUrl(editUrl)
        if (!fullUrl) {
          alert('올바른 주소(URL)를 입력하거나 비워 두세요')
          return
        }
      }

      updateSub(id, {
        content: editContent.trim(),
        price: editPrice,
        url: fullUrl,
        firstDate: editFirstDate,
      })
      setLogoError(false)
    }
    setIsEdit(!isEdit)
  }

  const onClickDeleteButton = () => {
    deleteSub(id)
  }

  const onClickGo = () => {
    const targetUrl = url || getGoogleSearchUrl(content)
    if (!targetUrl) return
    window.open(targetUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className={`SubItem ${canceled ? 'canceled' : ''}`}>
      <div className="subcheckbox">
        <button className="cancel" onClick={onChangeCheck}>
          {canceled ? '해지 취소' : '해지'}
        </button>
        {!canceled && (
          <span className="renewalDate">
            <span className="renewal-label">재구독 :</span>
            <span className="renewal-value">
              {formatKorean(isEdit ? editRenewalDate : renewalDate)
                .split(/(\d+)/)
                .map((part, idx) =>
                  /^\d+$/.test(part) ? (
                    <span key={idx} className="num">{part}</span>
                  ) : (
                    part
                  )
                )}
            </span>
          </span>
        )}
      </div>

      {isEdit ? (
        <div className="edit-fields">
          <input type="text" className="content" onChange={onChangeEditContent}
            value={editContent} placeholder="구독 서비스명" />
          <input type="text" className="url" onChange={(e) => setEditUrl(e.target.value)}
            value={editUrl} placeholder="주소(비워두면 구글 검색)" />
          <input type="text" className="price" onChange={(e) => setEditPrice(e.target.value)}
            value={editPrice} placeholder="금액" />
          <input type="date" className="firstDate" onChange={(e) => setEditFirstDate(e.target.value)}
            value={editFirstDate} />
        </div>
      ) : (
        <div className="sub-body">
          <div className="sub-logo">
            {faviconUrl && !logoError ? (
              <img src={faviconUrl} alt={`${content} 로고`} onError={() => setLogoError(true)} />
            ) : (
              <span className="logo-fallback">{content.charAt(0)}</span>
            )}
          </div>
          <div className="content">{content}</div>
          <div className="price">{formatPrice(price)}</div>
          <span className="firstDate">구독일 {formatKorean(firstDate)}</span>
        </div>
      )}

      <div className="btn-wrap">
        <button className="urlBtn" onClick={onClickGo}>이동</button>
        <div className="action-btns">
          <button className="updateBtn" onClick={onClickUpdate}>
            {isEdit ? '저장' : '수정'}
          </button>
          <button className="deleteBtn" onClick={onClickDeleteButton}>삭제</button>
        </div>
      </div>
    </div>
  )
}

export default SubItem