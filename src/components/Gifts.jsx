import { useEffect, useState } from 'react'
import './Gifts.css'

function copyWithFallback(value) {
  const field = document.createElement('textarea')
  field.value = value
  field.setAttribute('readonly', '')
  field.style.position = 'fixed'
  field.style.top = '0'
  field.style.opacity = '0'
  document.body.appendChild(field)
  field.focus()
  field.select()
  field.setSelectionRange(0, value.length)
  const copied = document.execCommand('copy')
  field.remove()
  if (!copied) throw new Error('Clipboard copy was not available.')
}

export default function Gifts({ gifts, giftRegistryUrl }) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState('')
  const registryUrl = giftRegistryUrl?.trim()
  const extraLinks = gifts.links?.filter(
    (link) => link.label.trim().toLowerCase() !== 'gift registry',
  ) ?? []

  useEffect(() => {
    if (!isOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  async function copyAccountNumber() {
    setCopied(false)
    setCopyError('')

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(gifts.accountNumber)
      } else {
        copyWithFallback(gifts.accountNumber)
      }
      setCopied(true)
    } catch {
      try {
        copyWithFallback(gifts.accountNumber)
        setCopied(true)
      } catch {
        setCopyError('Unable to copy automatically. Please select and copy the number.')
      }
    }
  }

  return (
    <section className="section-shell gifts-section">
      <p className="eyebrow">A little note</p>
      <h2 className="section-title">Gifts</h2>
      <div className="ornament" aria-hidden="true">✦</div>
      <p className="gifts-message">{gifts.message}</p>
      <button className="gifts-open-button" type="button" onClick={() => setIsOpen(true)}>
        Send a gift
      </button>
      {(registryUrl || extraLinks.length > 0) && (
        <div className="gift-links">
          {registryUrl && (
            <a href={registryUrl} target="_blank" rel="noreferrer">
              Gift registry
            </a>
          )}
          {extraLinks.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}

      {isOpen && (
        <div className="gift-modal-backdrop" onClick={() => setIsOpen(false)}>
          <div
            className="gift-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="gift-modal-close"
              type="button"
              aria-label="Close gift details"
              onClick={() => setIsOpen(false)}
              autoFocus
            >
              ×
            </button>
            <p className="eyebrow">With gratitude</p>
            <h3 id="gift-modal-title">Gift details</h3>
            <dl className="gift-account-details">
              <div>
                <dt>Bank name</dt>
                <dd>{gifts.bankName}</dd>
              </div>
              <div>
                <dt>Account name</dt>
                <dd>{gifts.accountName}</dd>
              </div>
              <div>
                <dt>Account number</dt>
                <dd className="gift-account-number">{gifts.accountNumber}</dd>
              </div>
            </dl>
            <button className="gift-copy-button" type="button" onClick={copyAccountNumber}>
              {copied ? 'Copied' : 'Copy account number'}
            </button>
            <p className="gift-copy-status" aria-live="polite">
              {copyError || (copied ? 'Account number copied.' : '')}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
