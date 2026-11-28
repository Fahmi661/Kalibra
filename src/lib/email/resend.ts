import { Resend } from 'resend';
import { APP_NAME } from '@/lib/brand';

const resendApiKey = process.env.RESEND_API_KEY;

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

export const KALIBRA_LOGO_URL =
  process.env.NEXT_PUBLIC_APP_LOGO_URL ||
  'https://kxyawhzdxykbaplhtdob.supabase.co/storage/v1/object/public/Web/logo-kalibra-hijau.png';

/**
 * Template Email Transaksional Resmi KALIBRA (Anti-Slop, Clean, High Contrast)
 * - Menggunakan logo resmi Kalibra Hijau dari CDN Supabase Storage
 * - Kompatibel dengan semua email client (Gmail, Apple Mail, Outlook)
 * - Tipografi presisi dan profesional
 */
export function generatePasswordResetEmailHtml({
  otpCode,
  nama
}: {
  otpCode: string;
  nama?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verifikasi Akun ${APP_NAME}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f8fafc; margin: 0; padding: 40px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 440px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; text-align: left; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04);">
          
          <!-- Header: Brand Logo & Title -->
          <tr>
            <td style="padding: 28px 32px 18px 32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width: 36px; vertical-align: middle;">
                    <img
                      src="${KALIBRA_LOGO_URL}"
                      alt="${APP_NAME}"
                      width="34"
                      height="34"
                      style="display: block; width: 34px; height: 34px; border: 0; outline: none; text-decoration: none;"
                    />
                  </td>
                  <td style="padding-left: 12px; vertical-align: middle;">
                    <span style="font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: -0.2px; line-height: 1.2; display: block;">${APP_NAME}</span>
                    <span style="display: block; font-size: 11px; font-weight: 500; color: #64748b; line-height: 1.2; margin-top: 2px;">Biro Pengelolaan Umum UNJ</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subtle Divider -->
          <tr>
            <td style="padding: 0 32px;">
              <div style="height: 1px; background-color: #f1f5f9; width: 100%;"></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 24px 32px 32px 32px;">
              <h1 style="margin: 0 0 6px 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.2px;">
                Verifikasi Kata Sandi
              </h1>
              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.55; color: #475569;">
                ${nama ? `Halo <strong>${nama}</strong>, ` : ''}Gunakan kode verifikasi berikut untuk melanjutkan pengaturan ulang kata sandi akun Anda:
              </p>

              <!-- Hero OTP Monospace Display -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 0 0 20px 0;">
                <tr>
                  <td style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px 12px; text-align: center;">
                    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 32px; font-weight: 700; letter-spacing: 10px; text-indent: 10px; color: #0f172a; line-height: 1;">
                      ${otpCode}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Security & Validity Notes -->
              <p style="margin: 0 0 6px 0; font-size: 12px; line-height: 1.5; color: #64748b;">
                ⏱️ Kode ini berlaku selama <strong>10 menit</strong> dan bersifat sekali pakai.
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #94a3b8;">
                🔒 Jika Anda tidak meminta pemulihan kata sandi ini, abaikan email ini. Akun Anda tetap aman.
              </p>
            </td>
          </tr>

          <!-- Official Institutional Footer -->
          <tr>
            <td style="padding: 16px 32px; background-color: #fafafa; border-top: 1px solid #f1f5f9; text-align: left;">
              <p style="margin: 0; font-size: 11px; color: #94a3b8; line-height: 1.5;">
                Biro Pengelolaan Umum · Universitas Negeri Jakarta<br>
                Gedung Rektorat Kampus A Rawamangun, Jakarta Timur
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendPasswordResetOtpEmail({
  to,
  otpCode,
  nama
}: {
  to: string;
  otpCode: string;
  nama?: string;
}): Promise<{ success: boolean; error?: string; id?: string }> {
  if (!resend) {
    console.warn('[RESEND] API Key belum dikonfigurasi di .env.local');
    return { success: false, error: 'Layanan email belum dikonfigurasi.' };
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || 'KALIBRA UNJ <no-reply@demy.web.id>';
  const emailHtml = generatePasswordResetEmailHtml({ otpCode, nama });

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to,
      subject: `Kode Verifikasi ${APP_NAME} (${otpCode})`,
      html: emailHtml
    });

    if (error) {
      console.warn('[RESEND_ERROR]:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (err: any) {
    console.error('[RESEND_EXCEPTION]:', err);
    return { success: false, error: err.message || 'Gagal mengirim email.' };
  }
}

/**
 * Template Email Verifikasi Pendaftaran Akun KALIBRA
 * - Tampilan visual 100% identik dengan reset password
 * - Kalimat disesuaikan khusus untuk pendaftaran civitas baru
 */
export function generateRegisterVerificationEmailHtml({
  otpCode,
  nama
}: {
  otpCode: string;
  nama?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verifikasi Pendaftaran Akun ${APP_NAME}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f8fafc; margin: 0; padding: 40px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 440px; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; text-align: left; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04);">
          
          <!-- Header: Brand Logo & Title -->
          <tr>
            <td style="padding: 28px 32px 18px 32px;">
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="width: 36px; vertical-align: middle;">
                    <img
                      src="${KALIBRA_LOGO_URL}"
                      alt="${APP_NAME}"
                      width="34"
                      height="34"
                      style="display: block; width: 34px; height: 34px; border: 0; outline: none; text-decoration: none;"
                    />
                  </td>
                  <td style="padding-left: 12px; vertical-align: middle;">
                    <span style="font-size: 16px; font-weight: 800; color: #0f172a; letter-spacing: -0.2px; line-height: 1.2; display: block;">${APP_NAME}</span>
                    <span style="display: block; font-size: 11px; font-weight: 500; color: #64748b; line-height: 1.2; margin-top: 2px;">Biro Pengelolaan Umum UNJ</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subtle Divider -->
          <tr>
            <td style="padding: 0 32px;">
              <div style="height: 1px; background-color: #f1f5f9; width: 100%;"></div>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 24px 32px 32px 32px;">
              <h1 style="margin: 0 0 6px 0; font-size: 16px; font-weight: 700; color: #0f172a; letter-spacing: -0.2px;">
                Verifikasi Pendaftaran Akun
              </h1>
              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.55; color: #475569;">
                ${nama ? `Halo <strong>${nama}</strong>, ` : ''}Terima kasih telah mendaftar di ${APP_NAME}. Gunakan kode verifikasi berikut untuk menyelesaikan pendaftaran akun Anda:
              </p>

              <!-- Hero OTP Monospace Display -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 0 0 20px 0;">
                <tr>
                  <td style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px 12px; text-align: center;">
                    <div style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 32px; font-weight: 700; letter-spacing: 10px; text-indent: 10px; color: #0f172a; line-height: 1;">
                      ${otpCode}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Security & Validity Notes -->
              <p style="margin: 0 0 6px 0; font-size: 12px; line-height: 1.5; color: #64748b;">
                ⏱️ Kode ini berlaku selama <strong>10 menit</strong> dan bersifat sekali pakai.
              </p>
              <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #94a3b8;">
                🔒 Jika Anda tidak merasa melakukan pendaftaran akun di ${APP_NAME}, abaikan email ini.
              </p>
            </td>
          </tr>

          <!-- Official Institutional Footer -->
          <tr>
            <td style="padding: 16px 32px; background-color: #fafafa; border-top: 1px solid #f1f5f9; text-align: left;">
              <p style="margin: 0; font-size: 11px; color: #94a3b8; line-height: 1.5;">
                Biro Pengelolaan Umum · Universitas Negeri Jakarta<br>
                Gedung Rektorat Kampus A Rawamangun, Jakarta Timur
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendRegisterOtpEmail({
  to,
  otpCode,
  nama
}: {
  to: string;
  otpCode: string;
  nama?: string;
}): Promise<{ success: boolean; error?: string; id?: string }> {
  if (!resend) {
    console.warn('[RESEND] API Key belum dikonfigurasi di .env.local');
    return { success: false, error: 'Layanan email belum dikonfigurasi.' };
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || 'KALIBRA UNJ <no-reply@demy.web.id>';
  const emailHtml = generateRegisterVerificationEmailHtml({ otpCode, nama });

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to,
      subject: `Kode Verifikasi Pendaftaran ${APP_NAME} (${otpCode})`,
      html: emailHtml
    });

    if (error) {
      console.warn('[RESEND_ERROR]:', error.message);
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (err: any) {
    console.error('[RESEND_EXCEPTION]:', err);
    return { success: false, error: err.message || 'Gagal mengirim email.' };
  }
}
