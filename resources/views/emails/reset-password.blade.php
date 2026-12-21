<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Reset Password - Tabunganku Invest</title>
</head>
<body style="margin:0;padding:0;background-color:#f7faff;font-family:Arial,Helvetica,sans-serif;color:#1b2a4e;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f7faff;padding:32px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#ffffff;border:1px solid #dbeafe;border-radius:20px;overflow:hidden;">
                    <tr>
                        <td style="background:linear-gradient(135deg,#155bc4 0%,#2563eb 100%);padding:28px 32px;">
                            <p style="margin:0;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#dbeafe;font-weight:bold;">Tabunganku Invest</p>
                            <h1 style="margin:10px 0 0;font-size:24px;line-height:1.3;color:#ffffff;font-weight:bold;">Atur ulang password Anda</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px;">
                            <p style="margin:0 0 12px;font-size:15px;line-height:1.7;color:#334155;">Halo,</p>
                            <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#334155;">
                                Kami menerima permintaan untuk mengatur ulang password akun
                                <strong style="color:#1b2a4e;">{{ $email }}</strong>.
                                Tekan tombol di bawah ini untuk membuat password baru.
                            </p>
                            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
                                <tr>
                                    <td align="center" style="border-radius:12px;background-color:#2563eb;">
                                        <a href="{{ $url }}" target="_blank" style="display:inline-block;padding:14px 30px;font-size:15px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:12px;">
                                            Reset Password
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#475569;">
                                Link ini berlaku selama {{ $expire }} menit. Jika tombol di atas tidak bisa diklik,
                                salin dan tempel alamat berikut di browser Anda:
                            </p>
                            <p style="margin:0 0 24px;padding:12px 14px;background-color:#f1f7ff;border:1px solid #dbeafe;border-radius:12px;font-size:13px;line-height:1.6;color:#155bc4;word-break:break-all;">
                                <a href="{{ $url }}" target="_blank" style="color:#155bc4;text-decoration:underline;">{{ $url }}</a>
                            </p>
                            <p style="margin:0;font-size:14px;line-height:1.7;color:#475569;">
                                Jika Anda tidak meminta reset password, abaikan email ini. Password akun Anda
                                tidak akan berubah.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:20px 32px;background-color:#f8fbff;border-top:1px solid #e2e8f0;">
                            <p style="margin:0;font-size:12px;line-height:1.6;color:#94a3b8;">
                                Email otomatis dari Tabunganku Invest. Mohon tidak membalas email ini.
                            </p>
                            <p style="margin:6px 0 0;font-size:12px;line-height:1.6;color:#94a3b8;">
                                &copy; {{ date('Y') }} Tabunganku Invest
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
