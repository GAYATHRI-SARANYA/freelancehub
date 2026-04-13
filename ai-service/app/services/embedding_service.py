from functools import lru_cache

import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

try:
    from sentence_transformers import SentenceTransformer
except Exception:  # pragma: no cover
    SentenceTransformer = None


@lru_cache(maxsize=1)
def get_model():
    if SentenceTransformer is None:
        return None
    try:
        return SentenceTransformer("all-MiniLM-L6-v2")
    except Exception:
        return None


def embed_texts(texts):
    model = get_model()
    if model is None:
        return [fallback_vector(text) for text in texts]
    vectors = model.encode(texts, normalize_embeddings=True)
    return vectors.tolist()


def fallback_vector(text):
    bucket = [0.0] * 12
    for index, token in enumerate(text.lower().split()):
        bucket[index % 12] += (len(token) % 7) / 7
    return bucket


def similarity_score(source_text, target_text):
    source_vector, target_vector = embed_texts([source_text, target_text])
    return float(cosine_similarity(np.array([source_vector]), np.array([target_vector]))[0][0])
