'use client'

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useMemo } from 'react';
import { ContactFormData, contactSchema } from '../schemas/contactSchemas';
import { sendContactForm } from '../services/contactServices';
import { useTranslations } from 'next-intl';

export function useContactForm() {
  const [honeypot, setHoneypot] = useState('');
  const [messageLength, setMessageLength] = useState(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const resetStatus = () => setFormStatus('idle');

  const t = useTranslations('ContactValidation');

  const contactSchemaInstance = useMemo(
    () => contactSchema(t),
    [t]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchemaInstance),
    mode: 'onChange',
  });

  const onSubmit = async (data: ContactFormData) => {
    if (honeypot) return;

    try {
      await sendContactForm(data);
      setFormStatus('success');
    } catch {
      setFormStatus('error');
    }
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    isSubmitting,
    honeypot,
    setHoneypot,
    messageLength,
    setMessageLength,
    formStatus,
    resetStatus
  };
}