import os
import sqlite3
from datetime import datetime
from typing import Optional, Dict, Any, List
import json

DB_PATH = os.getenv("DATABASE_URL", "signalscout.db")

SCHEMA = """
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  company TEXT UNIQUE,
  payload TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  icp TEXT NOT NULL,
  trace TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS decisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id TEXT NOT NULL,
  status TEXT NOT NULL,
  decided_at TEXT NOT NULL
);
"""

def connect():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.executescript(SCHEMA)
    return conn

def now():
    return datetime.utcnow().isoformat(timespec="seconds") + "Z"

def seen_company(company: str) -> bool:
    with connect() as conn:
        row = conn.execute("SELECT id FROM leads WHERE lower(company)=lower(?)", (company,)).fetchone()
        return row is not None

def save_lead(lead: Dict[str, Any]):
    ts = now()
    with connect() as conn:
        conn.execute(
            """INSERT OR REPLACE INTO leads(id, company, payload, status, created_at, updated_at)
               VALUES(?, ?, ?, ?, COALESCE((SELECT created_at FROM leads WHERE id=?), ?), ?)""",
            (lead["id"], lead["company"], json.dumps(lead), lead.get("status", "Pending Review"), lead["id"], ts, ts),
        )

def save_run(run_id: str, icp: Dict[str, Any], trace: List[Dict[str, Any]]):
    with connect() as conn:
        conn.execute("INSERT OR REPLACE INTO runs(id, icp, trace, created_at) VALUES(?, ?, ?, ?)",
                     (run_id, json.dumps(icp), json.dumps(trace), now()))

def update_decision(lead_id: str, status: str):
    with connect() as conn:
        row = conn.execute("SELECT payload FROM leads WHERE id=?", (lead_id,)).fetchone()
        if row:
            payload = json.loads(row["payload"])
            payload["status"] = status
            payload["lastUpdated"] = "Just now"
            conn.execute("UPDATE leads SET payload=?, status=?, updated_at=? WHERE id=?",
                         (json.dumps(payload), status, now(), lead_id))
        conn.execute("INSERT INTO decisions(lead_id, status, decided_at) VALUES(?, ?, ?)", (lead_id, status, now()))

def list_leads() -> List[Dict[str, Any]]:
    with connect() as conn:
        rows = conn.execute("SELECT payload FROM leads ORDER BY updated_at DESC").fetchall()
        return [json.loads(r["payload"]) for r in rows]
