"""Verify the public ReadBetween index offline with Python 3."""
import csv
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(name):
    with (ROOT / (name + ".csv")).open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def check(condition, label):
    if not condition:
        raise ValueError(label)


def main():
    papers = read("papers-index")
    ids = {r["Id"] for r in papers}
    check(len(ids) == len(papers) == 1008 and "" not in ids, "DOI")
    groups = Counter(r["review_group"] for r in papers)
    check(groups == dict(reviewed=800, unknown=150, other=58), "review groups")
    totals = read("journal-years")
    keys = {(r["journal"], r["year"]) for r in papers}
    check(len(keys) == len(totals) and keys == {(r["journal"], r["year"]) for r in totals}, "journal/year")
    for row in totals:
        counts = Counter(p["review_group"] for p in papers
                         if p["year"] == row["year"] and p["journal"] == row["journal"])
        check(sum(counts.values()) == int(row["total"]), row)
        check(all(int(row[g]) == counts[g] for g in groups), row)
    reviewed = {p["Id"] for p in papers if p["review_group"] == "reviewed"}
    links = read("internal")
    edges = {(e["Source"], e["Target"]) for e in links}
    check(len(edges) == len(links) == 189, "unique internal links")
    for e in links:
        source, target = e["Source"], e["Target"]
        check(source in ids and target in ids and e["Type"] == "Directed", e)
        check(int(e["both_review_supported"]) == int(source in reviewed and target in reviewed), e)
    both = sum(int(e["both_review_supported"]) for e in links)
    check(both == 127, "both endpoints reviewed")
    common = {r["doi"] for r in read("common")}
    cites = read("common-links")
    check(len(common) == 65 and len(cites) == 472, "common works")
    check(all(e["Source"] in ids and e["Target"] in common for e in cites), "common links")
    check(Counter(c["level"] for c in read("contexts")) ==
          dict(body_checked=13, references_only=1), "contexts")
    print(f"OK | {len(ids)} records | {len(edges)} internal citations | {both} with review evidence on both ends")


if __name__ == "__main__":
    main()
