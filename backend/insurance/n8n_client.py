import json
import logging
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests
from django.conf import settings
from requests import Response

logger = logging.getLogger(__name__)


class N8NClientError(Exception):
    pass


def _get_base_url() -> str:
    base_url = getattr(settings, "N8N_BASE_URL", None)
    if not base_url:
        # region agent log
        try:
            log_path = Path(
                "/Users/macbook/Documents/GitHub/insurance-agent/.cursor/debug-d29250.log"
            )
            entry = {
                "sessionId": "d29250",
                "runId": "pre-fix",
                "hypothesisId": "H1",
                "location": "backend/insurance/n8n_client.py:_get_base_url",
                "message": "N8N_BASE_URL missing in settings",
                "data": {},
                "timestamp": int(time.time() * 1000),
            }
            with log_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(entry) + "\n")
        except Exception:
            # Logging must never break the app
            pass
        # endregion agent log
        raise N8NClientError("N8N_BASE_URL is not configured in Django settings.")
    return base_url.rstrip("/")


def _handle_response(resp: Response) -> Dict[str, Any]:
    try:
        resp.raise_for_status()
    except requests.RequestException as exc:
        body_preview = ""
        try:
            body_preview = (resp.text or "")[:2000]
        except Exception:
            body_preview = ""

        logger.error("n8n request failed: %s; body=%s", exc, body_preview)

        # region agent log
        try:
            log_path = Path(
                "/Users/macbook/Documents/GitHub/insurance-agent/.cursor/debug-d29250.log"
            )
            entry = {
                "sessionId": "d29250",
                "runId": "pre-fix",
                "hypothesisId": "H4",
                "location": "backend/insurance/n8n_client.py:_handle_response",
                "message": "n8n non-2xx response",
                "data": {
                    "status_code": getattr(resp, "status_code", None),
                    "url": getattr(resp, "url", None),
                    "body_preview": body_preview,
                },
                "timestamp": int(time.time() * 1000),
            }
            with log_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(entry) + "\n")
        except Exception:
            pass
        # endregion agent log

        detail = f"n8n request failed: {exc}"
        if body_preview:
            detail = f"{detail}\n{body_preview}"
        raise N8NClientError(detail) from exc

    try:
        return resp.json()
    except ValueError as exc:
        logger.error("Invalid JSON from n8n: %s", exc)
        raise N8NClientError("Invalid JSON response from n8n.") from exc


def send_agent_chat(
    session_id: str,
    messages: List[Dict[str, Any]],
    extra_context: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """
    Call the n8n `agent-chat` workflow.

    Expected n8n HTTP Trigger payload format:
    {
        "session_id": "...",
        "messages": [
            {"role": "user" | "assistant" | "system", "content": "...", "created_at": "..."},
            ...
        ],
        "context": { ... optional extra context ... }
    }

    Expected n8n response (example):
    {
        "reply": "assistant message text",
        "session_id": "...",
        "metadata": { ... optional ... }
    }
    """

    base_url = _get_base_url()
    # Some n8n versions only register /webhook-test/* while using "Execute workflow"
    use_test_webhook = bool(getattr(settings, "N8N_USE_TEST_WEBHOOK", False))
    webhook_prefix = "webhook-test" if use_test_webhook else "webhook"
    url = f"{base_url}/{webhook_prefix}/agent-chat"

    payload: Dict[str, Any] = {
        "session_id": session_id,
        "messages": messages,
    }
    if extra_context:
        payload["context"] = extra_context

    headers: Dict[str, str] = {}
    api_key = getattr(settings, "N8N_API_KEY", None)
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"

    resp = requests.post(url, json=payload, headers=headers, timeout=30)
    return _handle_response(resp)

