import {getRequestConfig} from 'next-intl/server';

export default getRequestConfig(async ({requestLocale}) => {
  // Validate that the incoming `locale` parameter is valid
  let locale = await requestLocale;
  if (!locale || !['uz', 'ru'].includes(locale)) {
    locale = 'uz';
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
