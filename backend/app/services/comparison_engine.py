def compare_contracts(clauses1: list, clauses2: list) -> dict:
    # Simple matching by clause name (case-insensitive)
    map1 = {c["name"].lower(): c["text"] for c in clauses1}
    map2 = {c["name"].lower(): c["text"] for c in clauses2}
    all_names = set(map1.keys()) | set(map2.keys())
    
    result = {
        "only_in_a": [],
        "only_in_b": [],
        "different": []
    }
    
    for name in all_names:
        if name not in map1:
            result["only_in_b"].append({"name": name, "text": map2[name]})
        elif name not in map2:
            result["only_in_a"].append({"name": name, "text": map1[name]})
        else:
            if map1[name].strip() != map2[name].strip():
                result["different"].append({
                    "name": name,
                    "text_a": map1[name],
                    "text_b": map2[name]
                })
    return result