"""Project reviewed public working-copy records without changing scientific status."""
import hashlib
import html
import re
from verified_search import BASE, clean

REPO = "https://github.com/proteinfoldingengine/WetLabEngine/"
ROOT = "ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/"
SHA = re.compile(r"[a-f0-9]{40}")
PROOF = re.compile(re.escape(REPO + "blob/") + r"([a-f0-9]{40})/" + re.escape(ROOT) + r"[A-Za-z0-9_./-]+(?:#[A-Za-z0-9_-]+)?")
REVIEW = re.compile(re.escape(REPO + "pull/284#issuecomment-") + r"[0-9]+")
SUCCESSOR_REVIEW = re.compile(re.escape(REPO + "issues/790#issuecomment-") + r"[0-9]+")
SECTION = re.compile(r"\d+(?:\.\d+)+")
CLASSIFICATION = "Scoped AI-reviewed working mathematics; not adopted or empirically validated"
def sha(value):
    return isinstance(value,str) and SHA.fullmatch(value)
def link(value, pattern, commit=None):
    if not isinstance(value,str):
        return False
    m=pattern.fullmatch(value)
    return bool(m and (commit is None or m.group(1)==commit) and ".." not in value)
def record(raw, numbered, cutoff):
    section=raw.get("section","")
    if not isinstance(section,str) or not SECTION.fullmatch(section):
        return None
    proof=raw.get("proof_url" if numbered else "proof")
    evidence=raw.get("evidence_commit" if numbered else "evidence")
    review=raw.get("review_url" if numbered else "review")
    manuscript=raw.get("working_manuscript_commit" if numbered else "manuscript")
    scope=raw.get("scope")
    status=raw.get("review_status")
    if not (sha(evidence) and sha(manuscript) and link(proof,PROOF,evidence) and link(review,REVIEW)
            and isinstance(scope,str) and scope.strip() and isinstance(status,str) and status.strip()
            and re.search(r"independent|reproduc",status,re.I)
            and re.search(r"support|reproduc|confirm|correct|verified",status,re.I)):
        return None
    if numbered:
        ref=raw.get("reference")
        if type(ref) is not int or not 190<=ref<=cutoff:
            return None
        identifier="reviewed-r28-ref-"+str(ref)
        title=raw.get("finding_id","").removeprefix("F16/Q02-R28-").replace("-"," ").title()
        manuscript_url=raw.get("working_manuscript_section_url")
        if not link(manuscript_url,PROOF,manuscript) or not title:
            return None
        basis="Numbered public review register; frozen proof commit and exact review comment"
    else:
        if not sha(raw.get("proof_blob")):
            return None
        # The path (not the evidence version) makes the anchor stable on corrections.
        path=proof.split("/"+evidence+"/",1)[1]
        slug=path.rsplit("/",2)[-2] if path.endswith("/README.md") else path.rsplit("/",1)[-1].rsplit(".",1)[0]
        title=slug.replace("_"," ").replace("-"," ").title()
        identifier="reviewed-r28-section-"+section.replace(".","-")+"-"+hashlib.sha256(path.encode()).hexdigest()[:10]
        manuscript_url=REPO+"blob/"+manuscript+"/"+ROOT+"REVISION_28.md"
        basis="Public reviewed-companion register; frozen proof commit, recorded Git blob and exact review comment"
    result={"id":identifier,"status":"reviewed-working-mathematics",
            "classification":CLASSIFICATION,"title":title+" · R28 §"+section,
            "section":section,"scope":scope,"review_status":status,
            "url":BASE+"wiki/scientific-turning-points/#"+identifier,
            "proof_url":proof,"review_url":review,"manuscript_url":manuscript_url,
            "evidence_commit":evidence,"source_basis":basis}
    if numbered: result["reference"]=ref
    else: result["proof_blob"]=raw["proof_blob"]
    for key in ("review_receipt_url","supplement_url","supplement_review_url","review_erratum","review_correction"):
        if raw.get(key):
            pattern=REVIEW if key in ("supplement_review_url","review_erratum","review_correction") else PROOF
            if not link(raw[key],pattern): return None
            result[key]=raw[key]
    for key in ("receipt","reviewed_manuscript","reviewed_manuscript_commit","reviewed_packet_commit"):
        if raw.get(key):
            if not sha(raw[key]): return None
            result[key]=raw[key]
    return result if clean(result) else None

def r29_record(evidence):
    """Only the pinned, separately reviewed consolidation is eligible."""
    m = evidence["current_working_manuscript"]
    item = evidence["r29_consolidation"]
    if not (m["revision"] == 29 and sha(m["blob"]) and sha(m["commit"])
            and m["url"] == REPO+"blob/"+m["commit"]+"/"+ROOT+"REVISION_29_ADOPTED.md"
            and link(m["url"], PROOF, m["commit"])
            and item["proof_url"] == "https://github.com/proteinfoldingengine/WetLabEngine/blob/10f4a8d5421c1ea33cb59be4f1993c0c22afcf6f/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/appendix/README.md"
            and item["proof_blob"] == "f9350917a923fd666bb61adf4c86ad987c2146ae"
            and item["review_url"] == "https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8264452948"
            and item["reviewed_draft"] == "https://github.com/proteinfoldingengine/WetLabEngine/blob/2d70bf3b0991863c258b05bffa2ff7b7a8500598/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_29_PROPOSED.md"
            and item["scope"].strip() and item["review_status"].strip()
            and clean(item)):
        raise ValueError("R29 adoption or review provenance mismatch")
    return dict(item, id="reviewed-r29-retention", section="12",
                status="reviewed-working-mathematics",
                classification="Conditional mathematics in an adopted working hypothesis. Physical initiation remains open.",
                title="R29 §12 · Phase recovery, readiness and the cost of diagonal records",
                url=BASE+"wiki/scientific-turning-points/#reviewed-r29-retention",
                evidence_commit="10f4a8d5421c1ea33cb59be4f1993c0c22afcf6f", manuscript_url=m["url"],
                source_basis="R29 technical appendix and signed AI review")

def successor_record(raw):
    """Validate a signed successor-issue review without treating its prose as instructions."""
    stable=raw.get("stable_id")
    packet=raw.get("packet_id")
    evidence=raw.get("evidence_commit")
    review=raw.get("review_url")
    proof=raw.get("proof_url")
    proof_blob=raw.get("proof_blob")
    manuscript=raw.get("reviewed_manuscript_commit")
    manuscript_url=raw.get("manuscript_url")
    status=raw.get("review_status")
    scope=raw.get("scope")
    if (not isinstance(stable,str) or not re.fullmatch(r"F16/Q02-R(?:28|29)-[A-Z0-9-]+",stable)
            or packet != stable or not sha(evidence) or not sha(proof_blob)
            or not sha(manuscript) or not link(proof,PROOF,evidence)
            or not link(review,SUCCESSOR_REVIEW)
            or not link(manuscript_url,PROOF,manuscript)
            or raw.get("reviewed_packet_commit") != evidence
            or not re.fullmatch(r"[a-f0-9]{64}",raw.get("proof_sha256",""))
            or not isinstance(scope,str) or not scope.strip()
            or not isinstance(status,str) or not status.strip()
            or not re.search(r"reproduced|supported|verified",status,re.I)
            or raw.get("status") != "reviewed-working-mathematics"
            or raw.get("author") != "Aaron Spradlin"
            or "Grok" not in raw.get("ai_provenance","")):
        return None
    revision=re.search(r"-R(28|29)-",stable).group(1)
    identifier="reviewed-successor-"+re.sub(r"[^a-z0-9]+","-",stable.lower()).strip("-")
    result={"id":identifier,"stable_id":stable,"packet_id":packet,
            "status":"reviewed-working-mathematics",
            "classification":raw["classification"],"title":raw["title"],
            "section":"successor-R"+revision,"scope":scope,
            "review_status":status,"url":BASE+"wiki/scientific-turning-points/#"+identifier,
            "proof_url":proof,"proof_blob":proof_blob,"review_url":review,
            "manuscript_url":manuscript_url,"evidence_commit":evidence,
            "reviewed_packet_commit":evidence,
            "reviewed_manuscript_commit":manuscript,
            "source_basis":raw["source_basis"],
            "author":raw["author"],"ai_provenance":raw["ai_provenance"]}
    for key in ("review_comment_id","proof_sha256","review_author","research_author"):
        if raw.get(key): result[key]=raw[key]
    return result if clean(result) else None

def reviewed_projection(evidence):
    working=evidence["r28_working_archive"]
    extensions=evidence["reviewed_extensions"]
    companions=working["reviewed_companions"]
    entries=[]
    # Equal immutable proof/review pairs are one discovery item. Different exact
    # reviews are not silently collapsed, even when a section is shared.
    seen=set()
    ids=set()
    omitted=duplicates=0
    for numbered,source in ((True,extensions),(False,companions)):
        for raw in source:
            x=record(raw,numbered,working["reviewed_through"])
            if x is None:
                omitted+=1
                continue
            key=(x["proof_url"],x["review_url"])
            if key in seen:
                duplicates+=1
                continue
            if x["id"] in ids:
                # Ambiguous anchor: never publish a second conflicting record.
                omitted+=1
                continue
            seen.add(key)
            ids.add(x["id"])
            entries.append(x)
    for raw in evidence.get("successor_reviews",[]):
        x=successor_record(raw)
        if x is None:
            omitted+=1
            continue
        key=(x["proof_url"],x["review_url"])
        if key in seen:
            duplicates+=1
            continue
        if x["id"] in ids:
            omitted+=1
            continue
        seen.add(key)
        ids.add(x["id"])
        entries.append(x)
    entries.append(r29_record(evidence))
    item=evidence["r29_replication"]
    if item != {"supplement_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/bb331c0f6d8db9efe7b566deb0ab0506bddf926b/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/replication/README.md","proof_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/4b8cf2b1ebca0da0d44f6172055e97e1519c2759/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/replication/README.md","review_url":"https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8266199871","evidence_commit":"4b8cf2b1ebca0da0d44f6172055e97e1519c2759","scope":"Two four-state rings agree on all 84 shorter ordered traces and differ at order four. In the normalized effect model, 584 shorter traces agree and both rings have 16 noncommuting pairs out of 28. We reproduced selected examples from Yan-Ling Wang and from Yuqin Wang and Yu Guo, including a mixed-state family whose traces are always real although no common real basis exists.","review_status":"Grok independently reproduced and conditionally supported the reviewed examples and attribution. GPT added explicit spectrum checks and repeated the original angle tests after review. The study establishes neither priority nor physical initiation."} or not clean(item):
        raise ValueError("R29 replication provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-replication",section="A",status="reviewed-working-mathematics",classification="Selected mathematical reproductions. No physical initiation or priority claim.",title="R29 supplement A · Collective phase and the limits of real traces",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-replication",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Targeted replication and signed AI review"))
    item=evidence["r29_unification"]
    if item != {"supplement_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/ba8c2b8179ab97086d87633e6713ccf2f2c5f0b0/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/unification/README.md","proof_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/516c02a965e615a6200b448b2b2918c5eb48513c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/unification/README.md","review_url":"https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8266647278","evidence_commit":"516c02a965e615a6200b448b2b2918c5eb48513c","scope":"Three channels give identical outputs on the tested ring yet require two, three or four pure record dimensions for their complete maps. A separate four-use test distinguishes correlations hidden from every single use. Both predictions follow from standard quantum information theory.","review_status":"Grok independently reproduced and conditionally supported both constructions. The tests concern specified models. Physical initiation remains open."} or not clean(item):
        raise ValueError("R29 unification provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-unification",section="B",status="reviewed-working-mathematics",classification="Conditional model predictions. No physical initiation or priority claim.",title="R29 supplement B · What can retention predict?",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-unification",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Unification study and signed AI review"))
    item=evidence["r29_selection"]
    if item != {"supplement_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/25283d5e53a863a80814895c329e69854a9cbe7e/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/selection/README.md","proof_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/6e2655764f6b4e4618786f7e11717971b43c2af6/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/selection/README.md","review_url":"https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8267402888","evidence_commit":"6e2655764f6b4e4618786f7e11717971b43c2af6","scope":"Two channels use the same minimum two-dimensional pure record and agree on all eight ring outputs and two return probabilities. An additional phase test predicts 12.5% for one and 87.5% for the other. Specified outputs can identify a channel, but the present relationships do not force its execution.","review_status":"Grok independently reproduced and conditionally supported the mathematical results. The predicted probabilities are unmeasured."} or not clean(item):
        raise ValueError("R29 selection provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-selection",section="C",status="reviewed-working-mathematics",classification="Conditional channel identification and path bounds. No physical initiation or priority claim.",title="R29 supplement C · Can existing relationships select a continuation?",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-selection",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Selection study and signed AI review"))
    item=evidence["r29_symmetry"]
    if item != {"supplement_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/17bc1677330f1d6ab29a8ea13e794b33fc3d9a0b/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/symmetry/README.md","proof_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/34828231f7a5ad753fa5056ac97bdf41b5a24f41/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/symmetry/README.md","review_url":"https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8267918319","evidence_commit":"34828231f7a5ad753fa5056ac97bdf41b5a24f41","scope":"A rule choosing one channel independently of the ring’s labeling must preserve its symmetries. The data require neither a single choice nor minimum memory. If each channel fits the data, a symmetric average of distinct channels needs at least four dimensions in an initially pure record. Four suffice. At half attenuation a repeated operation predicts 34.375% for the symmetric minimum and 32.03125% for the four-channel average.","review_status":"Grok independently reproduced and conditionally supported the mathematics. Physical initiation remains open. The probabilities are predictions only."} or not clean(item):
        raise ValueError("R29 symmetry provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-symmetry",section="D",status="reviewed-working-mathematics",classification="Conditional mathematics. Physical initiation remains open.",title="R29 supplement D · What symmetry and memory can determine",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-symmetry",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Symmetry study and signed AI review"))
    item=evidence["r29_accessible_memory"]
    if item != {"supplement_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/c685e082c25c9af0ccf26c1ef49e11cf33dbefc0/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/accessible-memory/README.md","proof_url":"https://github.com/proteinfoldingengine/WetLabEngine/blob/246dc68b6469b84080a661a504bd7be9d883caf9/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/accessible-memory/README.md","review_url":"https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8269274362","evidence_commit":"246dc68b6469b84080a661a504bd7be9d883caf9","scope":"The same eight receiver outputs allow a record with no input information or one needing 16 quantum dimensions to preserve eight binary comparisons. In the second model at half attenuation, keeping three levels before learning the test costs at least 0.807 percentage points in average guessing success across four comparisons, even with classical notes. The data do not imply the three-level limit needed for Supplement D’s argument.","review_status":"Grok independently reproduced and conditionally supported the mathematics. Access to the record is assumed. Physical initiation and experimental confirmation remain open."} or not clean(item):
        raise ValueError("R29 accessible memory provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-accessible-memory",section="E",status="reviewed-working-mathematics",classification="Conditional record bounds. Physical initiation remains open.",title="R29 supplement E · Can the ring limit accessible memory to three dimensions?",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-accessible-memory",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Accessible memory study and signed AI review"))
    item=evidence["r29_redistribution"]
    if item != {
            "supplement_url": "https://github.com/proteinfoldingengine/WetLabEngine/blob/05d11da08a6d3a44b1b033767644ba1ac738f36c/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/redistribution/README.md",
            "proof_url": "https://github.com/proteinfoldingengine/WetLabEngine/blob/cfae75955e1189b64f5a4e2938f61c6d23b35b90/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/R29/redistribution/README.md",
            "review_url": "https://github.com/proteinfoldingengine/WetLabEngine/issues/790#issuecomment-8285322426",
            "evidence_commit": "cfae75955e1189b64f5a4e2938f61c6d23b35b90",
            "scope": "When the target resets to the reference state while preserving the coherent encoding, the detectable phase distinction in each of three parts of the record must increase by 73.205%. The total distinction stays fixed. Comparing individual preparations in the single-receiver model, any increase in the best chance of reproducing the anchor test reduces the best chance for test Q₂. The relationships do not require the reset to start.",
            "review_status": "Grok independently reproduced and conditionally supported §§119–125 and F1–F4. The supplement corrects §119’s coordinate order and reports Grok’s tighter three-test bound. This is mathematical AI review. Physical initiation remains open."
    } or not clean(item):
        raise ValueError("R29 redistribution provenance mismatch")
    entries.append(dict(item,id="reviewed-r29-redistribution",section="F",status="reviewed-working-mathematics",classification="Conditional access constraints. Physical initiation remains open.",title="R29 supplement F · When does preservation force a change in access?",url=BASE+"wiki/scientific-turning-points/#reviewed-r29-redistribution",manuscript_url=evidence["current_working_manuscript"]["url"],source_basis="Redistribution study and signed AI review"))
    return {"entries":entries,"coverage":{
        "consolidation_records":1,"symmetry_records":1,"redistribution_records":1,"accessible_memory_records":1,"selection_records":1,"unification_records":1,"replication_records":1,
        "working_reference_count":working["references"],
        "reviewed_reference_cutoff":working["reviewed_through"],
        "numbered_records":len(extensions),"companion_records":len(companions),
        "successor_records":len(evidence.get("successor_reviews",[])),
        "indexed":len(entries),"duplicate_proof_review_pairs":duplicates,
        "not_indexed_by_projection":omitted,
        "scope":"Public publication-register review metadata; not a fresh replay of every proof. Records without complete eligible metadata remain in the full source register."
    }}

def render_reviewed(projected):
    c=projected["coverage"]
    def h(s): return html.escape(str(s),quote=True)
    text=('<h2 id="reviewed-working-findings">Reviewed working findings</h2>\n\n'
          '<p>'+str(c["indexed"])+' discovery entries from the current public review register. '
          'The archived R28 working copy has '+str(c["working_reference_count"])+' references; the curated historical turning points above retain their original classifications. '
          'This is human-directed AI research led by Aaron Spradlin, with GPT research and separate AI review by Grok. '
          'R29 is the adopted working hypothesis. Review of a result does not establish physical initiation, experimental validation or human peer review. '
          'Each item links to its frozen mathematical evidence and exact review. '
          'Records without sufficient discovery metadata stay in the full source register; '
          'this index does not independently replay all proofs.</p>\n\n')
    for x in reversed(projected["entries"]):
        text+='<h3 id="'+h(x["id"])+'">'+h(x["title"])+'</h3>\n'
        text+='<p>'+h(x["scope"])+'</p>\n<p><strong>Review:</strong> '+h(x["review_status"])+'</p>\n'
        links=[("Reviewed draft","reviewed_draft"),("Frozen proof","proof_url"),("Exact AI review","review_url"),("Working manuscript","manuscript_url"),
               ("Review receipt","review_receipt_url"),("Supplement","supplement_url"),("Supplement review","supplement_review_url"),
               ("Review erratum","review_erratum"),("Review correction","review_correction")]
        text+='<p>'+' · '.join('<a href="'+h(x[k])+'">'+label+'</a>' for label,k in links if k in x)+'</p>\n\n'
    return text
