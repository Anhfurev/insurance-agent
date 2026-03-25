from datetime import datetime
from decimal import Decimal, InvalidOperation
import json
import time
from pathlib import Path

from rest_framework import status, viewsets, generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Policy, Claim, AgentSession, AgentMessage
from .serializers import (
    PolicySerializer,
    ClaimSerializer,
    AgentSessionSerializer,
    AgentMessageSerializer,
)
from . import n8n_client
from . import services


class PolicyViewSet(viewsets.ModelViewSet):
    queryset = Policy.objects.all()
    serializer_class = PolicySerializer


class ClaimViewSet(viewsets.ModelViewSet):
    queryset = Claim.objects.all()
    serializer_class = ClaimSerializer


class AgentChatView(APIView):
    """
    POST /api/agent/chat/

    Body:
    {
        "message": "text from internal agent",
        "session_id": "optional-uuid",
        "title": "optional session title"
    }
    """

    def post(self, request, *args, **kwargs):
        message_text = request.data.get("message")
        session_id = request.data.get("session_id")
        title = request.data.get("title", "")

        if not message_text:
            return Response(
                {"detail": "Field 'message' is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        session: AgentSession
        if session_id:
            try:
                session = AgentSession.objects.get(id=session_id)
            except AgentSession.DoesNotExist:
                return Response(
                    {"detail": "Session not found."},
                    status=status.HTTP_404_NOT_FOUND,
                )
        else:
            session = AgentSession.objects.create(title=title)

        # Persist the user message
        AgentMessage.objects.create(
            session=session,
            role=AgentMessage.ROLE_USER,
            content=message_text,
        )

        # Build message history to send to n8n
        history = [
            {
                "role": msg.role,
                "content": msg.content,
                "created_at": msg.created_at.isoformat(),
            }
            for msg in session.messages.all()
        ]

        try:
            n8n_response = n8n_client.send_agent_chat(
                session_id=str(session.id),
                messages=history,
                extra_context={},
            )
        except n8n_client.N8NClientError as exc:
            # region agent log
            try:
                log_path = Path(
                    "/Users/macbook/Documents/GitHub/insurance-agent/.cursor/debug-d29250.log"
                )
                entry = {
                    "sessionId": "d29250",
                    "runId": "pre-fix",
                    "hypothesisId": "H2",
                    "location": "backend/insurance/views.py:AgentChatView.post",
                    "message": "n8n_client error",
                    "data": {"error": str(exc)},
                    "timestamp": int(time.time() * 1000),
                }
                with log_path.open("a", encoding="utf-8") as f:
                    f.write(json.dumps(entry) + "\n")
            except Exception:
                pass
            # endregion agent log
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        reply_text = n8n_response.get("reply", "")

        # region agent log
        try:
            log_path = Path(
                "/Users/macbook/Documents/GitHub/insurance-agent/.cursor/debug-d29250.log"
            )
            entry = {
                "sessionId": "d29250",
                "runId": "pre-fix",
                "hypothesisId": "H3",
                "location": "backend/insurance/views.py:AgentChatView.post",
                "message": "n8n_client success",
                "data": {"has_reply": bool(reply_text)},
                "timestamp": int(time.time() * 1000),
            }
            with log_path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(entry) + "\n")
        except Exception:
            pass
        # endregion agent log

        if reply_text:
            AgentMessage.objects.create(
                session=session,
                role=AgentMessage.ROLE_ASSISTANT,
                content=reply_text,
            )

        session_data = AgentSessionSerializer(instance=session).data
        return Response(
            {
                "session": session_data,
                "reply": reply_text,
                "raw": n8n_response,
            },
            status=status.HTTP_200_OK,
        )


class AgentSessionListView(generics.ListAPIView):
    """
    GET /api/agent/sessions/
    """

    queryset = AgentSession.objects.all().order_by("-updated_at")
    serializer_class = AgentSessionSerializer


class AgentSessionDetailView(generics.RetrieveDestroyAPIView):
    """
    GET /api/agent/sessions/{id}/
    DELETE /api/agent/sessions/{id}/
    """

    queryset = AgentSession.objects.all()
    serializer_class = AgentSessionSerializer


class PolicyLookupToolView(APIView):
    """
    GET /api/tools/policy/{policy_number}/
    """

    def get(self, request, policy_number: str, *args, **kwargs):
        policy = services.lookup_policy_by_number(policy_number)
        if not policy:
            return Response(
                {"detail": "Policy not found."},
                status=status.HTTP_404_NOT_FOUND,
            )
        data = PolicySerializer(instance=policy).data
        return Response(data, status=status.HTTP_200_OK)


class QuoteToolView(APIView):
    """
    POST /api/tools/quote/

    Body:
    {
        "start_date": "YYYY-MM-DD",
        "end_date": "YYYY-MM-DD",
        "coverage_amount": "100000",
        "risk_factor": "1.0" (optional)
    }
    """

    def post(self, request, *args, **kwargs):
        try:
            start_date = datetime.strptime(
                request.data.get("start_date"), "%Y-%m-%d"
            ).date()
            end_date = datetime.strptime(
                request.data.get("end_date"), "%Y-%m-%d"
            ).date()
        except (TypeError, ValueError):
            return Response(
                {"detail": "Invalid or missing dates. Use YYYY-MM-DD."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            coverage_amount = Decimal(request.data.get("coverage_amount"))
            risk_factor_raw = request.data.get("risk_factor", "1.0")
            risk_factor = Decimal(risk_factor_raw)
        except (TypeError, InvalidOperation):
            return Response(
                {"detail": "Invalid monetary values."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        quote_req = services.QuoteRequest(
            start_date=start_date,
            end_date=end_date,
            coverage_amount=coverage_amount,
            risk_factor=risk_factor,
        )
        result = services.estimate_quote(quote_req)
        return Response(
            {
                "estimated_premium": str(result.estimated_premium),
                "currency": result.currency,
            },
            status=status.HTTP_200_OK,
        )
