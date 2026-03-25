# rag_api.py
from ninja import Router, Schema
from typing import List
from insurance.models import EmbeddingRecord
from sentence_transformers import SentenceTransformer
import numpy as np

router = Router()

class RAGQuery(Schema):
    query: str
    top_k: int = 5

class RAGResult(Schema):
    text: str
    score: float

# Load model once (fast for repeated queries)
model = SentenceTransformer('BAAI/bge-m3')

@router.post("/search/", response=List[RAGResult])
def rag_search(request, data: RAGQuery):
    query_embedding = model.encode([data.query])[0]
    records = (
        EmbeddingRecord.objects.extra(
            select={
                'score': 'embedding <=> (ARRAY[%s]::vector)' % ','.join(str(x) for x in query_embedding)
            }
        )
        .order_by('score')[:data.top_k]
    )
    return [RAGResult(text=rec.text, score=rec.score) for rec in records]
