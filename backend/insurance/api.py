
from insurance.serializers import AgentMessageSerializer
from ninja import Query, Form
from ninja import NinjaAPI, Schema
from typing import Optional
from insurance.models import AgentSession, AgentMessage
from insurance.serializers import AgentSessionSerializer
from insurance import n8n_client
from django.shortcuts import get_object_or_404
from insurance.whisper_api import router as whisper_router
from insurance.rag_api import router as rag_router
from django.http import HttpResponse

api = NinjaAPI()

# Endpoint to fetch chat history for a session
@api.get("/agent/history/")
def agent_history(request, session_id: str = Query(...)):
    session = get_object_or_404(AgentSession, id=session_id)
    messages = session.messages.order_by("created_at")
    return {"messages": AgentMessageSerializer(messages, many=True).data}

class AgentChatRequest(Schema):
    message: str
    session_id: Optional[str] = None
    title: Optional[str] = None


# Accept form data for htmx
@api.post("/agent/chat/")
def agent_chat(request, message: str = Form(...), session_id: Optional[str] = Form(None), title: Optional[str] = Form("")):
    if not message:
        return HttpResponse("<div class='text-red-600'>Message is required.</div>", status=400)

    if session_id:
        session = get_object_or_404(AgentSession, id=session_id)
    else:
        session = AgentSession.objects.create(title=title or "")

    AgentMessage.objects.create(
        session=session,
        role=AgentMessage.ROLE_USER,
        content=message,
    )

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
    except Exception as exc:
        return HttpResponse(f"<div class='text-red-600'>Backend error: {str(exc)}</div>", status=502)

    reply_text = n8n_response.get("reply", "")
    if reply_text:
        AgentMessage.objects.create(
            session=session,
            role=AgentMessage.ROLE_ASSISTANT,
            content=reply_text,
        )

    # Return HTML bubbles for user and assistant
    user_html = f'''
    <div class="flex justify-end">
      <div class="bg-blue-600 text-white px-3 py-2 rounded text-sm max-w-[75%]">
        {message}
      </div>
    </div>
    '''
    assistant_html = f'''
    <div class="flex justify-start">
      <div class="bg-zinc-100 text-zinc-900 px-3 py-2 rounded text-sm max-w-[75%]">
        {reply_text}
      </div>
    </div>
    '''
    return HttpResponse(user_html + assistant_html)

api.add_router("/whisper", whisper_router)
api.add_router("/rag", rag_router)
