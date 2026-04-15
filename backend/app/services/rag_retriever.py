# Optional – lightweight dummy version (no FAISS)
def get_safe_examples(clause_name: str) -> list:
    # In practice, you'd query Pinecone/FAISS. For demo, return empty or static.
    return []