'use server';

import { Resend } from 'resend';

type SendEmailResult =
  | { success: true }
  | { success: false; error: string };

export async function sendEmail(formData: FormData): Promise<SendEmailResult> {
  const nameValue = formData.get('name');
  const emailValue = formData.get('email');
  const messageValue = formData.get('message');
  const name = typeof nameValue === 'string' ? nameValue.trim() : '';
  const email = typeof emailValue === 'string' ? emailValue.trim() : '';
  const message = typeof messageValue === 'string' ? messageValue.trim() : '';

  if (!name || !email || !message) {
    return { success: false, error: 'Please fill in all fields.' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is missing in environment variables');
    return {
      success: false,
      error: 'Email is not configured yet. Add RESEND_API_KEY to .env.local and restart the server.',
    };
  }

  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
      to: 'usmankhalil6868@gmail.com',
      subject: `New Message from ${name} via Portfolio`,
      replyTo: email,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error) {
      console.error('Resend API error:', error.message);
      return { success: false, error: error.message };
    }

    console.log('Contact email sent:', data?.id);
    return { success: true };
  } catch (error: unknown) {
    console.error('Unexpected Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unexpected error occurred.',
    };
  }
}
