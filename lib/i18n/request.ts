import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/config/locales';
import enMessages from '@/messages/en.json';
import ruMessages from '@/messages/ru.json';
import uzMessages from '@/messages/uz.json';

const messagesByLocale = {
  en: enMessages,
  ru: ruMessages,
  uz: uzMessages,
};

export default getRequestConfig(async ({ locale: requestedLocale }) => {
  if (!isLocale(requestedLocale)) notFound();

  return {
    messages: messagesByLocale[requestedLocale],
    timeZone: 'Asia/Tashkent',
    now: new Date(),
  };
});