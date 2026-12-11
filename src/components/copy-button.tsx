'use client'

import { useEffect, useRef, useState } from 'react'

const RESET_AFTER_MS = 1800

type CopyButtonProps = {
  value: string
  /** Element whose text is selected when the clipboard refuses, so the visitor can copy by hand. */
  fallbackTargetId: string
}

const selectText = (id: string) => {
  const element = document.getElementById(id)
  if (!element) return
  const range = document.createRange()
  range.selectNodeContents(element)
  const selection = window.getSelection()
  selection?.removeAllRanges()
  selection?.addRange(range)
}

export const CopyButton = ({ value, fallbackTargetId }: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const showCopied = () => {
    setIsCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setIsCopied(false), RESET_AFTER_MS)
  }

  const copy = () => {
    const fallback = () => selectText(fallbackTargetId)
    navigator.clipboard?.writeText(value).then(showCopied, fallback) ?? fallback()
  }

  return (
    <button className="btn btn--bare" type="button" onClick={copy} aria-live="polite">
      <span>{isCopied ? 'Copied' : 'Copy address'}</span>
    </button>
  )
}
