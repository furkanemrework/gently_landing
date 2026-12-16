'use client';

import Image from 'next/image';

import { ReactNode, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RiCloseLine } from '@remixicon/react';
import s from './family-button.module.css';

export default function FamilyButton({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  return (
    <div className={s.familyButton} onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); trigger.current?.focus(); } }}>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            className={s.panel}
            id="send-planner"
            role="dialog"
            aria-labelledby="send-planner-title"
            tabIndex={-1}
            onAnimationComplete={() => {
              if (!open || !panel.current) return;
              panel.current.focus({ preventScroll: true });
              panel.current.scrollTop = 0;
            }}
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        ref={trigger}
        className={s.trigger}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close send planner' : 'Plan sends'}
        title={open ? 'Close send planner' : 'Plan sends'}
        aria-controls="send-planner"
        aria-expanded={open}
        whileTap={{ scale: 0.92 }}
      >
        {open ? <RiCloseLine aria-hidden="true" /> : <Image width={78} height={78} src="/gently/cta/gift-envelope.png" alt="" className={s.letterIcon} />}
      </motion.button>
    </div>
  );
}
