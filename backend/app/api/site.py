"""Public marketing-site endpoints (unauthenticated).

The contact form is the only public write path. It is deliberately narrow:

* It persists every accepted submission so an enquiry is never lost when
  transactional email is unavailable.
* It sends a best-effort notification to the configured ``SUPPORT_EMAIL``.
  A mail failure never turns an accepted (persisted) submission into an error,
  and an accepted submission never reports success when persistence failed.
* It is protected by a honeypot field and a tight per-IP rate limit (configured
  in ``app.main``) rather than an authentication requirement, because the
  marketing site is anonymous.
"""

from __future__ import annotations

import logging
import re

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel, EmailStr, Field, field_validator
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.database import get_db
from app.models import ContactSubmission
from app.services.transactional_email import SMTPTransactionalEmailProvider

logger = logging.getLogger(__name__)

router = APIRouter(tags=["site"])

_CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")

RECEIVED_MESSAGE = (
    "Thanks — we received your message and will get back to you as soon as we can."
)


def _clean(value: str | None) -> str | None:
    if value is None:
        return None
    cleaned = _CONTROL_CHARS.sub("", value).strip()
    return cleaned or None


class ContactSubmissionCreate(BaseModel):
    name: str = Field(min_length=2, max_length=200)
    email: EmailStr
    organization: str | None = Field(default=None, max_length=200)
    subject: str | None = Field(default=None, max_length=200)
    message: str = Field(min_length=10, max_length=5000)
    # Honeypot: real users never see or fill this field. Bots that do are
    # silently ignored without revealing the trap.
    website: str | None = Field(default=None, max_length=200)

    @field_validator("name", "organization", "subject", "message", mode="before")
    @classmethod
    def _strip(cls, value: object) -> object:
        if isinstance(value, str):
            return _CONTROL_CHARS.sub("", value).strip()
        return value


class ContactSubmissionResult(BaseModel):
    status: str
    message: str


def _client_ip(request: Request) -> str | None:
    value = request.headers.get("x-real-ip") or (
        request.client.host if request.client else None
    )
    return value[:64] if value else None


def _notify_support(submission: ContactSubmission) -> None:
    """Best-effort notification. Never raises into the request path."""
    recipient = settings.support_email.strip()
    if not recipient:
        logger.info(
            "SUPPORT_EMAIL not configured; contact submission %s stored without notification",
            submission.id,
        )
        return
    if not settings.transactional_smtp_host or not settings.transactional_smtp_username:
        logger.warning(
            "Transactional SMTP not configured; skipping contact notification for %s",
            submission.id,
        )
        return
    provider = SMTPTransactionalEmailProvider(
        host=settings.transactional_smtp_host,
        port=settings.transactional_smtp_port,
        username=settings.transactional_smtp_username,
        password=settings.transactional_smtp_password,
        sender=settings.transactional_email_from or settings.transactional_smtp_username,
    )
    subject = f"[Contact] {submission.subject or 'New enquiry'}"
    lines = [
        f"Name: {submission.name}",
        f"Email: {submission.email}",
        f"Organization: {submission.organization or '-'}",
        f"Subject: {submission.subject or '-'}",
        f"Received: {submission.created_at.isoformat() if submission.created_at else '-'}",
        f"Source IP: {submission.source_ip or '-'}",
        "",
        submission.message,
    ]
    text_body = "\n".join(lines)
    html_body = (
        "<p>New contact submission</p><table>"
        f"<tr><td>Name</td><td>{_escape(submission.name)}</td></tr>"
        f"<tr><td>Email</td><td>{_escape(submission.email)}</td></tr>"
        f"<tr><td>Organization</td><td>{_escape(submission.organization or '-')}</td></tr>"
        f"<tr><td>Subject</td><td>{_escape(submission.subject or '-')}</td></tr>"
        f"<tr><td>Source IP</td><td>{_escape(submission.source_ip or '-')}</td></tr>"
        "</table>"
        f"<pre>{_escape(submission.message)}</pre>"
    )
    try:
        provider.send(recipient, subject, text_body, html_body)
    except Exception:
        logger.exception("Failed to send contact notification for %s", submission.id)


def _escape(value: str) -> str:
    return (
        value.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


@router.post(
    "/contact",
    response_model=ContactSubmissionResult,
    status_code=status.HTTP_200_OK,
)
def submit_contact(
    payload: ContactSubmissionCreate,
    request: Request,
    session: Session = Depends(get_db),
) -> ContactSubmissionResult:
    # Silently absorb honeypot hits: acknowledge without persisting so bot
    # traffic gets no signal that it was detected.
    if payload.website and payload.website.strip():
        logger.info("Discarded contact submission caught by honeypot")
        return ContactSubmissionResult(status="received", message=RECEIVED_MESSAGE)

    submission = ContactSubmission(
        name=payload.name.strip(),
        email=str(payload.email),
        organization=_clean(payload.organization),
        subject=_clean(payload.subject),
        message=payload.message.strip(),
        status="RECEIVED",
        source_ip=_client_ip(request),
        user_agent=(request.headers.get("user-agent") or "")[:400] or None,
    )
    try:
        session.add(submission)
        session.commit()
        session.refresh(submission)
    except Exception as exc:  # surface a real failure, never fake success
        session.rollback()
        logger.exception("Failed to persist contact submission")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="We could not record your message. Please try again shortly.",
        ) from exc

    _notify_support(submission)
    return ContactSubmissionResult(status="received", message=RECEIVED_MESSAGE)
