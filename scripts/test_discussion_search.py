import unittest
from build_discussion_search import API, REPO, THREADS, build, term_key, words

def sample(n, ident, body, opening=False):
    suffix = "" if opening else f"#issuecomment-{ident}"
    return {"id":ident,"number":n,"body":body,"title":"Opening research" if opening else "",
            "user":{"login":"example-bot"},"created_at":"2026-12-19T00:00:00Z",
            "html_url":f"https://github.com/{REPO}/pull/{n}{suffix}"}
def fixture(path):
    if path=="": return {"private":False,"visibility":"public","full_name":REPO}
    n=next(n for n in THREADS if f"/{n}" in path)
    if path.startswith("/pulls"):
        return dict(sample(n,n,"opening collective",True),comments=101 if n==284 else 2)
    p=int(path.rsplit("=",1)[1])
    if n==284:
        return [sample(n,1000+i,"Quantum coherence" if i==100 else "ordinary geometry") for i in (range(100) if p==1 else [100])]
    return [sample(n,2000,"Quantum geometry"),sample(n,2001,"ＣＯＨＥＲＥＮＣＥ quantum <script>hello</script>")]
class SearchTests(unittest.TestCase):
    def test_all_pages_and_threads(self):
        d=build(fixture, now="2026-12-20T00:00:00Z")
        self.assertEqual(len(d["records"]),105)
        self.assertEqual([x["comments"] for x in d["threads"]],[101,2])
        sets=[set(d["postings"][term_key(w)]) for w in words("QUANTUM coherence")]
        ids={d["records"][i][1] for i in set.intersection(*sets)}
        self.assertEqual(ids,{1100,2001})
        self.assertNotIn("script>hello",str(d))
        self.assertNotIn("Quantum coherence",str(d))
        self.assertIn(284,{r[0] for r in d["records"] if r[4]=="opening"})
    def test_no_partial_or_private(self):
        def truncated(path):
            if "page=2" in path:return []
            return fixture(path)
        with self.assertRaises(ValueError):build(truncated)
        def private(path):
            return {"private":True} if not path else fixture(path)
        with self.assertRaises(ValueError):build(private)
if __name__=="__main__":unittest.main()
