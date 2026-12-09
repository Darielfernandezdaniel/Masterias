import { z } from 'zod';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export const contactSchema = (t: (key: string) => string) => z.object({
  nombre: z.string()
    .min(2, t('nameMin'))
    .max(50, t('nameMax'))
    .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, t('nameRegex')),

  email: z.string()
    .email(t('emailInvalid')),

  phone: z.string()
    .refine((val) => {
      const phone = parsePhoneNumberFromString(val);
      return phone?.isValid() ?? false;
    }, t('phoneInvalid')),

  mensaje: z.string()
    .min(10, t('messageMin'))
    .max(1000, t('messageMax')),

  servicio: z.enum([
    'Web Design & Layout',
    'Speed Optimization',
    'Mobile Adaptation',
    'UX Improvement',
    'Web Accessibility',
    'Animations & Interactivity',
    'Web Redesign',
    'Live Chat Integration',
    'Internationalization & Translation',
    'REST API Development',
    'Payment Gateways',
    'Bookings & Appointments',
    'Forms & Lead Management',
    'Authentication & User Management',
    'CRM Integration',
    'Automation',
    'Roles & Permissions System',
    'Admin Panels & Dashboards',
    'Online Store (E-commerce)',
    'Database & Custom Backend',
    'System Integrations',
    'Email & Notifications',
    'Deployment, Hosting & Maintenance',
    'SEO',
    'Legacy & Spreadsheet Migration',
  ], {
    error: t('serviceInvalid'),
  }).or(z.literal('')).optional(),

  plan: z.enum([
    'websitesLanding',
    'websitesCorporateBase',
    'websitesCorporatePlus',
    'websitesCustom',
    'storesReady',
    'storesStandard',
    'storesAdvanced',
    'storesB2b',
    'apiBackend',
    'customAppsMvp',
    'hoursMicro',
    'hoursBase',
    'hoursPro',
    'hoursAgency',
    'customPackage',
  ]).or(z.literal('')).optional(),
});

export type ContactFormData = z.infer<ReturnType<typeof contactSchema>>;