'use client'

import { useContactForm } from '../Hooks/useContactForm';
import styles from './ContactForm.module.scss';
import { SuccessModal } from '../modal/modal';
import { useTranslations } from 'next-intl';

const services = [
  { value: 'Web Design & Layout', key: 'webDesign' },
  { value: 'Speed Optimization', key: 'speed' },
  { value: 'Mobile Adaptation', key: 'mobile' },
  { value: 'UX Improvement', key: 'ux' },
  { value: 'Web Accessibility', key: 'accessibility' },
  { value: 'Animations & Interactivity', key: 'animations' },
  { value: 'Web Redesign', key: 'redesign' },
  { value: 'Live Chat Integration', key: 'liveChat' },
  { value: 'Internationalization & Translation', key: 'i18n' },
  { value: 'REST API Development', key: 'restApi' },
  { value: 'Payment Gateways', key: 'payments' },
  { value: 'Bookings & Appointments', key: 'bookings' },
  { value: 'Forms & Lead Management', key: 'forms' },
  { value: 'Authentication & User Management', key: 'auth' },
  { value: 'CRM Integration', key: 'crm' },
  { value: 'Automation', key: 'automation' },
  { value: 'Roles & Permissions System', key: 'roles' },
  { value: 'Admin Panels & Dashboards', key: 'adminPanels' },
  { value: 'Online Store (E-commerce)', key: 'ecommerce' },
  { value: 'Database & Custom Backend', key: 'backend' },
  { value: 'System Integrations', key: 'integrations' },
  { value: 'Email & Notifications', key: 'notifications' },
  { value: 'Deployment, Hosting & Maintenance', key: 'deployment' },
  { value: 'SEO', key: 'seo' },
  { value: 'Legacy & Spreadsheet Migration', key: 'migration' },
];

export function ContactForm() {
  const t = useTranslations('ContactForm');

  const { register, handleSubmit, onSubmit, errors, isSubmitting, setHoneypot, messageLength, setMessageLength, formStatus, resetStatus } = useContactForm();
  
  return (
    <>
      <form 
        className={styles.form} 
        onSubmit={handleSubmit(onSubmit, (err) => console.log("Errores de validación:", err))}
      >
        <div className={styles.formContainer}>    
          <div className={styles.fieldHalf}>
            <div className={styles.simpleInput}>
              <label className={styles.label} htmlFor="nombre">{t('name')}</label>
              <input id="nombre" className={styles.input} {...register('nombre')} />
              {errors.nombre && <span className={styles.error}>{errors.nombre.message}</span>}
            </div>
            <div className={styles.simpleInput}>
              <label className={styles.label} htmlFor="email">{t('email')}</label>
              <input id="email" className={styles.input} type="email" {...register('email')} />
              {errors.email && <span className={styles.error}>{errors.email.message}</span>}
            </div>
          </div>

          <div className={styles.simpleInput}>
            <label className={styles.label} htmlFor="phone">{t('phone')}</label>
            <input id="phone" className={styles.input} type="tel" {...register('phone')} />
            {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}
          </div>

          <div className={styles.fieldFull}>
            <label className={styles.label} htmlFor="servicio">{t('subject')}</label>
            <select id="servicio" className={styles.select} {...register('servicio')}>
              <option value="">{t('selectService')}</option>
              {services.map((s) => (
                <option key={s.value} value={s.value}>{t(`services.${s.key}`)}</option>
              ))}
            </select>
            {errors.servicio && <span className={styles.error}>{errors.servicio.message}</span>}
          </div>

          <div className={styles.fieldFull}>
            <label className={styles.label} htmlFor="mensaje">{t('message')}</label>
            <textarea
              id="mensaje"
              className={styles.textarea}
              maxLength={1000}
              {...register('mensaje', {
                onChange: (e) => setMessageLength(e.target.value.length)
              })}
            />
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${(messageLength / 1000) * 100}%` }} />
            </div>
            <span className={styles.charCount}>{messageLength}/1000</span>
            {errors.mensaje && <span className={styles.error}>{errors.mensaje.message}</span>}
          </div>

          <input
            type="text"
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: 'none' }}
            tabIndex={-1}
            autoComplete="off"
          />

          <button className={styles.button} type="submit" disabled={isSubmitting}>
            {isSubmitting ? t('sending') : t('send')}
          </button>
        </div>
      </form>

      {formStatus === 'success' && (
        <SuccessModal onClose={resetStatus} />
      )}
    </>
  );
}