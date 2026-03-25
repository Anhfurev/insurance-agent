# save_embeddings_to_db.py
"""
Save text chunks and their embeddings to the EmbeddingRecord table in Django/PostgreSQL.
Usage:
    python save_embeddings_to_db.py input.txt output.npy
"""
import os
import sys
import django
import numpy as np

# Setup Django
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'insurance_backend.settings')
django.setup()

from insurance.models import EmbeddingRecord

if len(sys.argv) != 3:
    print("Usage: python save_embeddings_to_db.py input.txt output.npy")
    sys.exit(1)

input_path = sys.argv[1]
embeddings_path = sys.argv[2]

# Load texts
with open(input_path, 'r', encoding='utf-8') as f:
    texts = [line.strip() for line in f if line.strip()]

# Load embeddings
embeddings = np.load(embeddings_path)

if len(texts) != len(embeddings):
    print(f"Text count ({len(texts)}) and embedding count ({len(embeddings)}) do not match!")
    sys.exit(1)

# Save to DB
for text, emb in zip(texts, embeddings):
    EmbeddingRecord.objects.create(text=text, embedding=emb)

print(f"Saved {len(texts)} records to EmbeddingRecord table.")
