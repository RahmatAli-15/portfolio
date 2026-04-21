export const RESUME_URL =
  'https://drive.google.com/file/d/1SWvgsEQSJ8GheFuAyl1pioVEaFsxXrgL/view?usp=sharing';

export const EMAIL_ADDRESS = 'rahmatali20042002@gmail.com';
export const WHATSAPP_NUMBER = '917983900475';
export const WHATSAPP_DISPLAY_NUMBER = '+91 79839 00475';

export function buildWhatsAppUrl({
  message = 'Hi Rahmat, I came from your portfolio and would like to discuss an opportunity.',
} = {}) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_HREF = buildWhatsAppUrl();

export function buildGmailComposeUrl({ to = EMAIL_ADDRESS, subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to,
  });

  if (subject) {
    params.set('su', subject);
  }

  if (body) {
    params.set('body', body);
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
}
