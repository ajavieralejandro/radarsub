import type { PropsWithChildren } from 'react'

type ModalProps = PropsWithChildren<{
  isOpen: boolean
  title: string
  onClose: () => void
}>

export const Modal = ({ isOpen, title, onClose, children }: ModalProps) => {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <section
        className="modal card"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="modal-header">
          <h3>{title}</h3>
          <button className="btn btn-ghost" onClick={onClose}>
            Cerrar
          </button>
        </header>
        {children}
      </section>
    </div>
  )
}
