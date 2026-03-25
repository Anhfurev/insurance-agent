# embedding_generator.py
"""
Generate embeddings for Mongolian text files using sentence-transformers.
Usage:
    python embedding_generator.py input.txt output.npy
- input.txt: Each line is a Mongolian text/document.
- output.npy: Numpy file with embeddings (num_texts, 384).
"""
import sys
from sentence_transformers import SentenceTransformer
import numpy as np

if len(sys.argv) != 3:
    print("Usage: python embedding_generator.py input.txt output.npy")
    sys.exit(1)

input_path = sys.argv[1]
output_path = sys.argv[2]


# Clean and normalize Mongolian text
import re
def clean_text(text):
    text = text.strip().replace("\n", " ")
    text = re.sub(r"[\u200B-\u200D\uFEFF]", "", text)  # Remove zero-width chars
    text = re.sub(r"[\s\u00A0]+", " ", text)  # Normalize spaces
    return text

# Load and clean texts
with open(input_path, 'r', encoding='utf-8') as f:
    texts = [clean_text(line) for line in f if line.strip()]

# Load model (bge-m3: very good multilingual support)
model = SentenceTransformer('BAAI/bge-m3')

# Generate embeddings
embeddings = model.encode(texts, show_progress_bar=True)

# Save embeddings
np.save(output_path, embeddings)
print(f"Saved {len(texts)} embeddings to {output_path}")
