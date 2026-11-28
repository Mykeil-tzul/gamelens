import csv
import json
import unittest

from gamelens.identity_audit import CLIP, audit


class IdentityAuditTests(unittest.TestCase):
    def test_featured_audit_reproduces_published_counts(self):
        with (CLIP / "identity-labels.csv").open(newline="") as labels, (CLIP / "tracks.csv").open(newline="") as tracks:
            actual = audit(csv.DictReader(labels), csv.DictReader(tracks))
        expected = json.loads((CLIP / "identity-audit.json").read_text())
        self.assertEqual(actual, expected)
        self.assertEqual(actual["players"]["White 2"]["across_ambiguity"], 1)
        self.assertTrue(any(item.get("id_changed") and item["frame"] == 34 for item in actual["observations"]))

    def test_dense_audit_covers_every_frame(self):
        import hashlib
        with (CLIP / "dense-identity-labels.csv").open() as source:
            rows=list(csv.DictReader(source))
        self.assertEqual(len(rows),160)
        self.assertEqual(len({(r["frame"],r["player"]) for r in rows}),160)
        for player in ("White 2","White 12"):
            self.assertEqual({int(r["frame"]) for r in rows if r["player"]==player},set(range(80)))
        expected=json.loads((CLIP / "dense-identity-audit.json").read_text())
        with (CLIP / "tracks.csv").open() as tracks:
            actual=audit(rows,csv.DictReader(tracks))
        self.assertEqual(actual["players"],expected["players"])
        self.assertEqual(actual["observations"],expected["observations"])
        self.assertEqual(hashlib.sha256((CLIP / "original.mp4").read_bytes()).hexdigest(),expected["method"]["clip_sha256"])
