from difflib import SequenceMatcher

def match_clauses_by_name(name1: str, name2: str) -> bool:
    return name1.lower().strip() == name2.lower().strip()

def similarity(a: str, b: str) -> float:
    return SequenceMatcher(None, a, b).ratio()