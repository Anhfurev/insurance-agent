
from googletrans import Translator

# Initialize translator once
translator = Translator()

def detect_language(text):
    """Detect language: returns 'en', 'mn', etc."""
    return translator.detect(text).lang

def mn_to_en(text):
    """Translate Mongolian to English."""
    return translator.translate(text, src='mn', dest='en').text

def en_to_mn(text):
    """Translate English to Mongolian."""
    return translator.translate(text, src='en', dest='mn').text

def hybrid_translate_query(query: str) -> tuple[str, str]:
    """
    If query is English, return as is (skip translation).
    If Mongolian, translate to English and return both (mn, en).
    Returns (original, english_version)
    """
    lang = detect_language(query)
    if lang == 'en':
        return query, query
    elif lang == 'mn':
        en_query = mn_to_en(query)
        return query, en_query
    else:
        # Default: treat as Mongolian for safety
        en_query = mn_to_en(query)
        return query, en_query
from __future__ import annotations

from dataclasses import dataclass
from datetime import date
from decimal import Decimal
from typing import Optional

from .models import Policy


@dataclass
class QuoteRequest:
    start_date: date
    end_date: date
    coverage_amount: Decimal
    risk_factor: Decimal = Decimal("1.0")


@dataclass
class QuoteResult:
    estimated_premium: Decimal
    currency: str = "USD"


def lookup_policy_by_number(policy_number: str) -> Optional[Policy]:
    try:
        return Policy.objects.get(policy_number=policy_number)
    except Policy.DoesNotExist:
        return None


def estimate_quote(request: QuoteRequest) -> QuoteResult:
    """
    Very simple premium estimation example based on duration and coverage.
    """

    days = (request.end_date - request.start_date).days or 1
    base_rate = Decimal("0.0005")
    premium = request.coverage_amount * base_rate * Decimal(days) * request.risk_factor
    premium = premium.quantize(Decimal("0.01"))
    return QuoteResult(estimated_premium=premium)

