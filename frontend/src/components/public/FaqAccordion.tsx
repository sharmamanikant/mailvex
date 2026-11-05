import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import type { Faq } from '../../lib/site'

export default function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="site-faq">
      {items.map((item, index) => {
        const isOpen = open === index
        return (
          <div className="site-faq-item" key={item.q}>
            <button
              type="button"
              className="site-faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.q}</span>
              {isOpen ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            {isOpen && <div className="site-faq-a">{item.a}</div>}
          </div>
        )
      })}
    </div>
  )
}
