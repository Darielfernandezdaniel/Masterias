'use client';

import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import styles from './modal.module.scss';

interface SuccessModalProps {
  onClose: () => void;
}

export function SuccessModal({ onClose }: SuccessModalProps) {
  const t = useTranslations('SuccessModal');

  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <img
          src="/Gemini_Generated_Image_7slgws7slgws7slg-removebg-preview.webp"
          alt="Masterias Logo"
        />

        <h2 className={styles.title}>{t('title')}</h2>

        <p className={styles.message}>{t('message')}</p>

        <button className={styles.button} onClick={onClose}>
          {t('close')}
        </button>
      </div>
    </div>,
    document.body
  );
}