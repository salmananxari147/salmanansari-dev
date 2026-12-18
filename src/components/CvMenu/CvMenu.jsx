import { useEffect, useId, useRef, useState } from 'react';
import { cvFiles } from '@/data/profile';
import './CvMenu.css';

export default function CvMenu({ variant = 'ghost' }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className={`cv-menu ${open ? 'is-open' : ''}`} ref={rootRef}>
      <button
        type="button"
        className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        Download CV
      </button>
      {open ? (
        <div className="cv-menu__list" id={menuId} role="menu">
          {cvFiles.map((file) => (
            <a key={file.id} role="menuitem" href={file.href} download={file.download} onClick={() => setOpen(false)}>
              {file.label}
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
