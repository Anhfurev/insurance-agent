
from django.db import models
from pgvector.django import VectorField
import uuid

# For storing embeddings (e.g., from sentence transformers or similar)
class EmbeddingRecord(models.Model):
    text = models.TextField()
    embedding = VectorField(dimensions=1024)  # Updated for BAAI/bge-m3
    created_at = models.DateTimeField(auto_now_add=True)


class Policy(models.Model):
    policy_number = models.CharField(max_length=50, unique=True)
    holder_name = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()
    premium = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.policy_number} - {self.holder_name}"


class Claim(models.Model):
    policy = models.ForeignKey(Policy, on_delete=models.CASCADE, related_name="claims")
    claim_date = models.DateField()
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    status = models.CharField(
        max_length=20,
        choices=[
            ("pending", "Pending"),
            ("approved", "Approved"),
            ("rejected", "Rejected"),
        ],
        default="pending",
    )

    def __str__(self):
        return f"Claim {self.id} for Policy {self.policy.policy_number}"


class AgentSession(models.Model):
    """
    Represents a single conversational session between an internal agent and the AI assistant.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title or f"Session {self.id}"


class AgentMessage(models.Model):
    """
    Stores individual messages in an agent session for auditability and better context.
    """

    ROLE_USER = "user"
    ROLE_ASSISTANT = "assistant"
    ROLE_SYSTEM = "system"

    ROLE_CHOICES = [
        (ROLE_USER, "User"),
        (ROLE_ASSISTANT, "Assistant"),
        (ROLE_SYSTEM, "System"),
    ]

    session = models.ForeignKey(
        AgentSession, on_delete=models.CASCADE, related_name="messages"
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self):
        return f"{self.role} message in {self.session_id}"
