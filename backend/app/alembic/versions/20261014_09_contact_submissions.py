"""Contact form submissions from the public marketing site.

Chained to verified head ``20260925_08`` (contact validation).

Design contract:

* ``contact_submissions`` is intentionally **not** tenant-owned. Submissions
  arrive from anonymous visitors before any workspace exists, so there is no
  ``tenant_id`` to scope them by. This mirrors the reference tables
  (``validation_domain_rules``) that are also global for a correct reason.
* The row is persisted so an enquiry is never lost when transactional email is
  unavailable. ``status`` records the handling state (default ``RECEIVED``).
* The table is created only if absent, so re-running against an environment
  where it already exists is a no-op.

Revision ID: 20261014_09
Revises: 20260925_08
Create Date: 2026-10-14
"""

from __future__ import annotations

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects import postgresql

revision: str = "20261014_09"
down_revision: str | None = "20260925_08"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None

UUID = postgresql.UUID(as_uuid=True)


def _table_exists(name: str) -> bool:
    return sa.inspect(op.get_bind()).has_table(name)


def _index_exists(name: str) -> bool:
    inspector = sa.inspect(op.get_bind())
    return any(
        name in {idx["name"] for idx in inspector.get_indexes(table)}
        for table in inspector.get_table_names()
    )


def upgrade() -> None:
    if not _table_exists("contact_submissions"):
        op.create_table(
            "contact_submissions",
            sa.Column("id", UUID, primary_key=True),
            sa.Column("name", sa.String(200), nullable=False),
            sa.Column("email", sa.String(320), nullable=False),
            sa.Column("organization", sa.String(200), nullable=True),
            sa.Column("subject", sa.String(200), nullable=True),
            sa.Column("message", sa.Text(), nullable=False),
            sa.Column(
                "status", sa.String(20), nullable=False, server_default="RECEIVED"
            ),
            sa.Column("source_ip", sa.String(64), nullable=True),
            sa.Column("user_agent", sa.String(400), nullable=True),
            sa.Column(
                "created_at",
                sa.DateTime(timezone=True),
                server_default=sa.func.now(),
                nullable=False,
            ),
            sa.Column(
                "updated_at",
                sa.DateTime(timezone=True),
                server_default=sa.func.now(),
                nullable=False,
            ),
        )

    if not _index_exists("ix_contact_submissions_created_at"):
        op.create_index(
            "ix_contact_submissions_created_at", "contact_submissions", ["created_at"]
        )


def downgrade() -> None:
    op.drop_index("ix_contact_submissions_created_at", table_name="contact_submissions")
    op.drop_table("contact_submissions")
