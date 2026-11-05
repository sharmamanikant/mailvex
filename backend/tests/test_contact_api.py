from __future__ import annotations

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

from app.core.database import get_db
from app.main import app
from app.models import Base, ContactSubmission


@pytest.fixture()
def contact_client(tmp_path):
    engine = create_engine(
        f"sqlite:///{tmp_path / 'contact.db'}", connect_args={"check_same_thread": False}
    )
    Base.metadata.create_all(engine)
    session_factory = sessionmaker(bind=engine, expire_on_commit=False)

    def override_db():
        db = session_factory()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_db
    client = TestClient(app)
    yield client, session_factory
    app.dependency_overrides.clear()
    engine.dispose()


def _valid_payload(**overrides):
    payload = {
        "name": "Ada Lovelace",
        "email": "ada@example.com",
        "organization": "Analytical Engines",
        "subject": "Pricing",
        "message": "I would like to learn more about the platform.",
    }
    payload.update(overrides)
    return payload


def test_contact_submission_is_persisted(contact_client) -> None:
    client, session_factory = contact_client

    response = client.post("/api/v1/contact", json=_valid_payload())

    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "received"
    assert body["message"]

    with session_factory() as session:
        stored = session.scalars(select(ContactSubmission)).all()
    assert len(stored) == 1
    assert stored[0].email == "ada@example.com"
    assert stored[0].name == "Ada Lovelace"
    assert stored[0].status == "RECEIVED"


def test_honeypot_submission_is_discarded(contact_client) -> None:
    client, session_factory = contact_client

    response = client.post("/api/v1/contact", json=_valid_payload(website="http://spam.example"))

    assert response.status_code == 200
    with session_factory() as session:
        stored = session.scalars(select(ContactSubmission)).all()
    assert stored == []


def test_invalid_email_is_rejected(contact_client) -> None:
    client, _ = contact_client

    response = client.post("/api/v1/contact", json=_valid_payload(email="not-an-email"))

    assert response.status_code == 422


def test_short_message_is_rejected(contact_client) -> None:
    client, _ = contact_client

    response = client.post("/api/v1/contact", json=_valid_payload(message="hi"))

    assert response.status_code == 422


def test_missing_name_is_rejected(contact_client) -> None:
    client, _ = contact_client

    payload = _valid_payload()
    payload.pop("name")
    response = client.post("/api/v1/contact", json=payload)

    assert response.status_code == 422
