
import os
from email.message import EmailMessage

import aiosmtplib
from dotenv import load_dotenv

load_dotenv()

SMTP_USERNAME = os.getenv("SMTP_USERNAME")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
SMTP_FROM_EMAIL = os.getenv("SMTP_FROM_EMAIL")


async def send_password_reset_email(
    recipient_email: str,
    reset_link: str
):
    if not all([SMTP_USERNAME, SMTP_PASSWORD, SMTP_FROM_EMAIL]):
        raise ValueError("SMTP settings are missing in .env")

    message = EmailMessage()
    message["From"] = SMTP_FROM_EMAIL
    message["To"] = recipient_email
    message["Subject"] = "AuthFlow - Password Reset"

    message.set_content(
        f"""
Hello,

We received a request to reset your AuthFlow password.

Click the link below to create a new password:

{reset_link}

This link expires in 15 minutes and can only be used once.

If you did not request this, please ignore this email.

Regards,
AuthFlow Team
"""
    )

    await aiosmtplib.send(
        message,
        hostname="smtp.gmail.com",
        port=587,
        start_tls=True,
        username=SMTP_USERNAME,
        password=SMTP_PASSWORD,
    )
