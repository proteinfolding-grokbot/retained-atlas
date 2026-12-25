/* Exercise the public archive explorer against the committed snapshot without
 * network requests, visitor counters, or a browser dependency. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => JSON.parse(fs.readFileSync(`docs/${name}.json`, 'utf8'));
const coverage = read('research-coverage');
const base = 'https://example.org/retained-atlas/';
const inventory = read('research-documents');
const queue = read('archive-reconciliation-status');
const page = fs.readFileSync('docs/wiki/research-coverage.md', 'utf8');
const js = fs.readFileSync('docs/assets/coverage.js', 'utf8');
const states = {review_supported:'direct', screened_historical:'coordinator', unread:'unread', alias_only:'aliases'};
const counts = Object.fromEntries(Object.keys(states).map(k=>[k,{groups:0,locations:0}]));
for (const [blob, locations, matches, state] of queue.groups) {
  counts[state].groups++;
  counts[state].locations+=locations.length;
}
const manuscript = page.match(/^\| Manuscript \| \*\*([\d,]+)\*\* \| (\d+) adopted references and (\d+) later working-copy entries/m);
assert(manuscript, 'missing manuscript coverage summary');
assert.equal(Number(manuscript[1].replaceAll(',','')), coverage.paper.length);
assert.equal(Number(manuscript[2])+Number(manuscript[3]), coverage.paper.length);
assert.equal(coverage.current_working_reference_count, coverage.paper.length);

// Independently replay each public receipt against the immutable originals.
const {createHash} = require('node:crypto');
function blob(name) {
  const body=fs.readFileSync(`docs/${name}.json`);
  return createHash('sha1').update('blob '+body.length+'\0').update(body).digest('hex');
}
const groupRows={"1066":[1066,1776],"1068":[1068,1777],"1123":[1123,1823],"1261":[1261,1825],"1267":[1267,1826],"1275":[1275,1276],"1356":[1356,1827],"1360":[1360,1828],"1362":[1362,1830],"1363":[1363,1831],1700:[1700,2765],1701:[1701,2766],1705:[1705,1844],1706:[1706,2946,2959,2972],446:[446,453],275:[275,276],3218:[3218,3222],3219:[3219,3223],3214:[3214,3777],3216:[3216,3778],3220:[3220,3224,3779],3491:[2852,2857,2861,2865,3491]};
Object.assign(groupRows,{"143":[143,145],"153":[153,155,157],"160":[160,162,164],"222":[222,232],"224":[224,225],"227":[227,228],"229":[229,230,238,239],"337":[337,346],"574":[574,578],"643":[643,650],"1598":[1598,1606],"1634":[1634,1638,1641,1644],"1635":[1635,1639,1642,1645],"1637":[1637,1640,1643,1646],"1687":[1687,2887],"1711":[1711,2947,2960,2973],"1712":[1712,2948,2961,2974],"1714":[1714,2949,2962,2975],"1881":[1881,1885,1889,1893],"1888":[1888,1892,1896,1897],"2603":[2603,2607,2610,2613],"2604":[2604,2608,2611,2614],"2606":[2606,2609,2612,2615],"2618":[2618,2736,2739,2744,2746,2751,2753,2758],"2620":[2620,2740,2747,2754],"2621":[2621,2741,2748,2755],"2622":[2622,2742,2749,2756],"2623":[2623,2743,2750,2757],"2636":[2636,3053,3056,3059],"2638":[2638,3054,3057,3060],"2939":[2939,2950,2963,2976],"2940":[2940,2951,2964,2977],"2942":[2942,2952,2965,2978],"2943":[2943,2956,2969,3210],"2944":[2944,2957,2970,3184,3187,3190,3771],"2945":[2945,2958,2971,3775],"2953":[2953,2966,2979,3763],"2954":[2954,2967,2980,3766],"2955":[2955,2968,2981,3767]});
Object.assign(groupRows,{"133":[133,139],"144":[144,146],"148":[148,151],"154":[154,156,158],"161":[161,163,165],"284":[284,307,320,321],"285":[285,308],"286":[286,309],"287":[287,310],"288":[288,311],"313":[313,317],"338":[338,573],"606":[606,609],"1564":[1564,3077],"1690":[1690,2839],"1803":[1803,1807],"1832":[1832,3113],"1873":[1873,1875,1877,1879],"1874":[1874,1876,1878,1880],"1882":[1882,1886,1890,1894],"1883":[1883,1887,1891,1895],"2588":[2588,2590,2591,2592],"2696":[2696,2698,2700,2702],"2697":[2697,2699,2701,2703],"2738":[2738,2745,2752,2759],"2846":[2846,2849],"2854":[2854,2926],"3052":[3052,3055,3058,3061],"3181":[3181,3185,3188,3191],"3183":[3183,3186,3189,3192]});
const stages=[];
for(let batch=30;batch<=61;batch++)stages.push(`archive-batch${batch}`,`archive-batch${batch}-review`);
stages.push('archive-batch70','archive-batch70-review');
stages.push('archive-batch71','archive-batch71-review');
stages.push('archive-batch72','archive-batch72-review');
stages.push('archive-batch73','archive-batch73-review');
stages.push('archive-batch74','archive-batch74-review');
stages.push('archive-batch75','archive-batch75-review');
stages.push('archive-batch76','archive-batch76-review');
stages.push('archive-batch77','archive-batch77-review');
stages.push('archive-batch81','archive-batch81-review');
stages.push('archive-batch82','archive-batch82-review');
stages.push('archive-batch83','archive-batch83-review');
stages.push('archive-batch84','archive-batch84-review');
stages.push('archive-batch85','archive-batch85-review');
stages.push('archive-batch86','archive-batch86-review');
stages.push('archive-batch87','archive-batch87-review');
stages.push('archive-batch88','archive-batch88-review');
stages.push('archive-batch89','archive-batch89-review');
for(let n=90;n<=92;n++)stages.push('archive-batch'+n,'archive-batch'+n+'-review');
const patches=Object.fromEntries(stages.map(name=>[name,read(name)]));
const stateByRow=new Map(queue.groups.flatMap(([,rows,,state])=>rows.map(row=>[row,state])));
let previous='archive-reconciliation-status';
for(const name of stages){
  const delta=patches[name];
  assert(page.includes(`(../${name}.json)`), 'missing public receipt link '+name);
  assert.equal(delta.batch, Number(name.match(/batch(\d+)/)[1]));
  assert.equal(name.endsWith('-review') ? delta.screening_blob : delta.base_blob,blob(previous),name+' linked to wrong version');
  previous=name;
  if(name.endsWith('-review'))assert.match(delta.review,/^https:\/\/github\.com\/proteinfoldingengine\/WetLabEngine\/pull\/284#issuecomment-[0-9]+$/);
  assert.equal(new Set(delta.changes.map(x=>x[0])).size,delta.changes.length);
  for(const [row,id,prior,current] of delta.changes){
    assert.equal(inventory.documents[row][2],id);
    const ids=groupRows[row] || [row];
    assert.deepEqual(queue.groups.filter(g=>g[0]===id).map(g=>g[1]),[ids]);
    for(const i of ids){
      assert.equal(inventory.documents[i][2],id);
      assert.equal(stateByRow.get(i),prior);
      stateByRow.set(i,current);
    }
    counts[prior].groups--; counts[prior].locations-=ids.length;
    counts[current].groups++; counts[current].locations+=ids.length;
  }
  assert.equal(delta.counts.review_supported,counts.review_supported.groups);
  assert.equal(delta.counts.screened_historical,counts.screened_historical.groups);
  assert.equal(delta.counts.alias_only,counts.alias_only.groups);
  const unreadByPriority=[0,0,0,0,0,0];
  for(const [,rows,,,priority] of queue.groups){
    if(stateByRow.get(rows[0])==='unread')unreadByPriority[priority-1]++;
  }
  assert.deepEqual(unreadByPriority.map((_,i)=>delta.counts[i+1]),unreadByPriority,name+' priority totals');
  if(name==='archive-batch50-review')assert.deepEqual(counts,{
    review_supported:{groups:305,locations:309},
    screened_historical:{groups:872,locations:881},
    unread:{groups:2081,locations:2261},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch49-review')assert.deepEqual(counts,{
    review_supported:{groups:298,locations:302},
    screened_historical:{groups:871,locations:880},
    unread:{groups:2089,locations:2269},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch48-review')assert.deepEqual(counts,{
    review_supported:{groups:294,locations:296},
    screened_historical:{groups:868,locations:875},
    unread:{groups:2096,locations:2280},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch47-review')assert.deepEqual(counts,{
    review_supported:{groups:291,locations:293},
    screened_historical:{groups:865,locations:872},
    unread:{groups:2102,locations:2286},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch45-review')assert.deepEqual(counts,{
    review_supported:{groups:286,locations:288},
    screened_historical:{groups:857,locations:864},
    unread:{groups:2115,locations:2299},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch44-review')assert.deepEqual(counts,{
    review_supported:{groups:281,locations:283},
    screened_historical:{groups:855,locations:862},
    unread:{groups:2122,locations:2306},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch43-review')assert.deepEqual(counts,{
    review_supported:{groups:275,locations:277},
    screened_historical:{groups:851,locations:858},
    unread:{groups:2132,locations:2316},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch42-review')assert.deepEqual(counts,{
    review_supported:{groups:273,locations:275},
    screened_historical:{groups:843,locations:850},
    unread:{groups:2142,locations:2326},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch41-review')assert.deepEqual(counts,{
    review_supported:{groups:266,locations:268},
    screened_historical:{groups:829,locations:836},
    unread:{groups:2163,locations:2347},
    alias_only:{groups:16,locations:18}
  });
  if(name==='archive-batch40-review')assert.deepEqual(counts,{
    review_supported:{groups:260,locations:262},
    screened_historical:{groups:798,locations:805},
    unread:{groups:2200,locations:2384},
    alias_only:{groups:16,locations:18}
  });
}
const folder=inventory.documents.flatMap((d,row)=>d[1].startsWith('overlapping-guard-exchange/')?[row]:[]);
assert.equal(folder.length,339);
assert.deepEqual(folder.filter(r=>!stateByRow.has(r)),[847,850,853]);
assert(!folder.some(r=>stateByRow.get(r)==='unread'));
const series=inventory.documents.flatMap((d,i)=>d[1].startsWith('v15.56-response-selector-obstruction/')?[i]:[]);
assert.deepEqual(series,Array.from({length:199},(_,i)=>3284+i));
assert.deepEqual(series.filter(i=>!stateByRow.has(i)),[3310,3313,3319,3335,3340,3355,3361,3412,3451,3458]);
assert(!series.some(i=>stateByRow.get(i)==='unread'));
assert.equal(series.filter(i=>stateByRow.get(i)==='review_supported').length,19);
const covers=patches['archive-batch40'];
const reviewed=patches['archive-batch37-review'];
assert.deepEqual(reviewed.changes.map(r=>r[0]),[3286,3287,3294,3298,3299,3303]);
assert.equal(covers.changes.length,76);
const phase=inventory.documents.flatMap((d,i)=>i>=3483&&i<=3587?[i]:[]);
assert.deepEqual(phase.filter(i=>!stateByRow.has(i)),[3567,3570,3574,3579]);
assert(!phase.some(i=>stateByRow.get(i)==='unread'));
for(const r of [2852,2857,2861,2865])assert.equal(stateByRow.get(r),stateByRow.get(3491));
// The five historical folders enter together. Earlier audit receipts alone
// do not turn a coordinator reading into a direct review.
const bridge=patches['archive-batch41'];
const verdict=patches['archive-batch41-review'];
const bridgeRows=inventory.documents.flatMap(([collection,path],i)=>
  collection==='research' && /^physical-bridge\/(analytical_repair|center_access_growth|center_growth_law_screen|covariant_outcome_register|covariant_refinement_boundary)\//.test(path)?[i]:[]);
assert.equal(bridgeRows.length,37);
assert.deepEqual(bridge.changes.map(([row])=>row).sort((a,b)=>a-b),bridgeRows);
const promoted=new Set(verdict.changes.map(([row])=>row));
assert(promoted.size>0 && promoted.size<bridgeRows.length);
for(const row of promoted)assert(bridgeRows.includes(row));
for(const row of bridgeRows){
  assert.equal(stateByRow.get(row),promoted.has(row)?'review_supported':'screened_historical');
}
assert.equal(verdict.counts.review_supported,260+promoted.size);
assert.equal(verdict.counts.screened_historical,798+bridgeRows.length-promoted.size);

// Join every retained-history source, including the superseded receipts,
// exactly once. The successful historical retry is not a blanket review.
const histories=patches['archive-batch42'];
const historyVerdict=patches['archive-batch42-review'];
const historyRows=inventory.documents.flatMap(([collection,path],row)=>
  collection==='research' && path.startsWith('physical-bridge/history_orientation/')?[row]:[]);
assert.deepEqual(historyRows,Array.from({length:21},(_,i)=>2131+i));
assert.deepEqual(histories.changes.map(([row])=>row).sort((a,b)=>a-b),historyRows);
const historyDirect=new Set(historyVerdict.changes.map(([row])=>row));
assert(historyDirect.size>0);
for(const row of historyDirect)assert(historyRows.includes(row));
for(const row of historyRows){
  assert.equal(stateByRow.get(row),historyDirect.has(row)?'review_supported':'screened_historical');
}
assert.equal(historyVerdict.counts.review_supported,266+historyDirect.size);
assert.equal(historyVerdict.counts.screened_historical,829+historyRows.length-historyDirect.size);

// Keep the two record studies distinct and bind credit to the reviewed originals.
const sectors=patches['archive-batch43'];
const sectorVerdict=patches['archive-batch43-review'];
const sectorFolders=['physical-bridge/compatible_history_seed/','physical-bridge/record_compatibility_bridge/'];
const sectorRows=inventory.documents.flatMap(([collection,path],row)=>
  collection==='research'&&sectorFolders.some(folder=>path.startsWith(folder))?[row]:[]);
assert.deepEqual(sectorRows,[1666,1667,1668,1669,1670,2921,2922,2923,2924,2925]);
assert.deepEqual(sectors.changes.map(([i])=>i).sort((a,b)=>a-b),sectorRows);
const sectorDirect=new Set(sectorVerdict.changes.map(([i])=>i));
assert(sectorDirect.size>0);
for(const i of sectorDirect)assert(sectorRows.includes(i));
for(const i of sectorRows)assert.equal(stateByRow.get(i),sectorDirect.has(i)?'review_supported':'screened_historical');
assert.equal(sectorVerdict.counts.review_supported,273+sectorDirect.size);
assert.equal(sectorVerdict.counts.screened_historical,843+sectorRows.length-sectorDirect.size);

// V1172, October source traces and the two fixed-record studies.
const writers=patches['archive-batch44'];
const writerVerdict=patches['archive-batch44-review'];
const writerRows=[86,87,1379,1898,1899,1900,2154,2639,3119,3120];
assert.deepEqual(writers.changes.map(([i])=>i),writerRows);
const writerDirect=new Set(writerVerdict.changes.map(([i])=>i));
assert.deepEqual([...writerDirect],[1379, 1898, 1899, 1900, 2639, 3119]);
for (const i of writerRows) {
  assert.equal(inventory.documents[i][0],i<100?'archive':'research');
  assert.equal(stateByRow.get(i),writerDirect.has(i)?'review_supported':'screened_historical');
}
const feedback=patches['archive-batch45'];
const feedbackVerdict=patches['archive-batch45-review'];
const feedbackRows=[1744,1841,1842,2709,2997,2998,3193];
const feedbackDirect=new Set(feedbackVerdict.changes.map(([i])=>i));
assert.deepEqual(feedback.changes.map(([i])=>i),feedbackRows);
assert.deepEqual([...feedbackDirect],[1744,1841,1842,2709,3193]);
for(const i of feedbackRows)assert.equal(stateByRow.get(i),feedbackDirect.has(i)?'review_supported':'screened_historical');
const rows46=[1839, 1840, 2831, 3135];
const direct46=new Set(patches['archive-batch46-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch46'].changes.map(([i])=>i),rows46);
assert.deepEqual([...direct46],[1839]);
for(const i of rows46)assert.equal(stateByRow.get(i),direct46.has(i)?'review_supported':'screened_historical');
const rows47=[2937, 2938, 2992, 2995, 2996, 3000, 3137, 3146, 3175];
const direct47=new Set(patches['archive-batch47-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch47'].changes.map(([i])=>i),rows47);
assert.deepEqual([...direct47],[2937, 2996, 3137, 3175]);
for(const i of rows47)assert.equal(stateByRow.get(i),direct47.has(i)?'review_supported':'screened_historical');
const rows48=[1523, 2159, 2161, 2661, 2797, 3078];
const direct48=new Set(patches['archive-batch48-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch48'].changes.map(([i])=>i),rows48);
assert.deepEqual([...direct48],[1523, 2159, 2797]);
for(const i of rows48)assert.equal(stateByRow.get(i),direct48.has(i)?'review_supported':'screened_historical');
assert(!rows48.includes(1703));
assert.equal(patches['archive-batch82'].changes.find(([i])=>i===1703)[2],'unread');
assert.equal(stateByRow.get(1703),'screened_historical');
const rows49=[3212,3214,3216,3220,3221,3225,3228];
const direct49=new Set(patches['archive-batch49-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch49'].changes.map(([i])=>i),rows49);
assert.deepEqual([...direct49],[3220,3221,3225,3228]);
const paths49=rows49.flatMap(i=>groupRows[i] || [i]);
assert.equal(paths49.length,11);
for(const row of rows49)for(const i of groupRows[row] || [row]){
  assert.equal(stateByRow.get(i),(direct49.has(row)||patches["archive-batch57-review"].changes.some(([j])=>j===row))?'review_supported':'screened_historical');
}
const reviewedPaths49=[...direct49].flatMap(i=>groupRows[i] || [i]).length;
const rows50=[3229,3231,3233,3235,3237,3238,3239,3240];
const direct50=new Set(patches['archive-batch50-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch50'].changes.map(([i])=>i),rows50);
assert.deepEqual([...direct50],[3231,3233,3235,3237,3238,3239,3240]);
for(const row of rows50){
  assert.equal(stateByRow.get(row),direct50.has(row)?'review_supported':'screened_historical');
}
const rows53=[3254,3256,3258,3259,3260];
assert.deepEqual(patches["archive-batch53"].changes.map(([i])=>i),rows53);
assert.deepEqual(patches["archive-batch53-review"].changes.map(([i])=>i),[3254,3258,3259,3260]);
for (const key of ['archive-batch70','archive-batch70-review']) assert.deepEqual(patches[key].changes.map(c=>c[0]),[51,52,53]);
assert.deepEqual(patches['archive-batch71'].changes.map(c=>c[0]),[35,36,37,38,39]);assert.deepEqual(patches['archive-batch71-review'].changes.map(c=>c[0]),[36,38]);
assert.deepEqual(patches['archive-batch72'].changes.map(c=>c[0]),[17,19,20,21,22,23,24,25,26,27,32,33]);assert.deepEqual(patches['archive-batch72-review'].changes.map(c=>c[0]),[17,26,27,32,33]);
assert.deepEqual(patches['archive-batch73'].changes.map(c=>c[0]),[387,388,405,406,407,408,409,410,411,412,413,414,415,468,469,538,539,540,541,542,543,548,549,550]);assert.deepEqual(patches['archive-batch73-review'].changes.map(c=>c[0]),[387,388,414,415,538,539,540,541,542,543]);
assert.deepEqual(patches['archive-batch74'].changes.map(c=>c[0]),[380,381,382,383,384,385,386,399,400,401,402,403,404,446,447,448,449,450,451,452,476,482,483,508,509,510,520,521,560,561,562,563]);assert.deepEqual(patches['archive-batch74-review'].changes.map(c=>c[0]),[482,483,508,509,510,520,521,560,561]);
assert.deepEqual(patches["archive-batch75"].changes.map(c=>c[0]),[456,457,458,465,466,467,470,473,474,475,477,480,481,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,533,564,565,566]);
assert.deepEqual(patches["archive-batch75-review"].changes.map(c=>c[0]),[470,474,493,495,533,565]);
assert.deepEqual(patches["archive-batch76"].changes.map(c=>c[0]),[1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1374,1375,1376,1377,1378,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119]);
assert.deepEqual(patches["archive-batch76-review"].changes.map(c=>c[0]),[1347,2097,2108,2111,2113,2114,2115,2116]);
assert.deepEqual(patches["archive-batch77"].changes.map(c=>c[0]),[214,266,1057,1058,1059,1060,1061,1124,1126,1127,1128,1130,1131,1253,1293,1294,1408,1409,1415,1416,1417,1421,1422,1423,1424,1425,1426,1427,1453,1456,1457,1906,1908,1926,1977,2090,2166,2167,2168,2169,2171,2172,2173,2174,2175,2176,2177,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189]);
assert.deepEqual(patches["archive-batch77-review"].changes.map(c=>c[0]),[1253,1424,1425,1426,1427,1453,2173,2181,2188]);
const rows61=[268,584,585,586,587,588,589,590,591,592,593,594];
assert.deepEqual(patches["archive-batch61"].changes.map(([i])=>i),rows61);
assert.deepEqual(patches["archive-batch61-review"].changes.map(([i])=>i),[268,584,585,586,587,588,589,590,591,592,593,594]);
const rows60=[595,596,597,598,599,600,601];
assert.deepEqual(patches["archive-batch60"].changes.map(([i])=>i),rows60);
assert.deepEqual(patches["archive-batch60-review"].changes.map(([i])=>i),[595,598,599,600,601]);
const rows59=[348,349,350,351];
assert.deepEqual(patches["archive-batch59"].changes.map(([i])=>i),rows59);
assert.deepEqual(patches["archive-batch59-review"].changes.map(([i])=>i),[348,349,350,351]);
const rows81=[1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1132,1133,1134,1135,1136,1137,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1222,1223,1224,1225,1226,1227,1228,1234,1235,1236,1237,1238,1247,1248,1249,1250,1251,1252,1381,1382,1383,1384,1385];
const direct81=new Set([1083,1089,1237]);
assert.deepEqual(patches["archive-batch81"].changes.map(c=>c[0]),rows81);
assert.deepEqual(patches["archive-batch81-review"].changes.map(c=>c[0]),[...direct81]);
for(const row of rows81)assert.equal(stateByRow.get(row),direct81.has(row)?"review_supported":"screened_historical");
const rows82=[1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1986,2764];
const direct82=new Set([1700,1701,1702,1704,1986]);
assert.deepEqual(patches["archive-batch82"].changes.map(c=>c[0]),rows82);
assert.deepEqual(patches["archive-batch82-review"].changes.map(c=>c[0]),[...direct82]);
for(const row of rows82)assert.equal(stateByRow.get(row),direct82.has(row)?"review_supported":"screened_historical");
const rows83=[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1075,1078,1079,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1144,1151,1153,1155,1158,1159,1160,1161,1163,1165,1168,1170,1171,1172,1173,1174,1175,1176,1177,1194,1195,1196,1197,1198,1199,1214,1215,1216,1217,1218,1219,1220,1221,1254,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1277,1278,1279,1280,1281,1282,1283,1284,1295,1296,1297,1298,1299,1300,1305,1306,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1356,1358,1359,1360,1362,1363,1367,1368,1369,1370,1371,1372,1373,1380,1386,1387,1388,1389,1390,1391,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2546,2547];
const direct83=new Set([1372,2364,2468,2479,2524,2539]);
assert.deepEqual(patches["archive-batch83"].changes.map(c=>c[0]),rows83);
assert.deepEqual(patches["archive-batch83-review"].changes.map(c=>c[0]),[...direct83]);
for(const row of rows83)for(const i of groupRows[row]||[row])assert.equal(stateByRow.get(i),direct83.has(row)?"review_supported":"screened_historical");
for(const i of [1365,1366])assert(!rows83.includes(i));
const rows58=[274,275,277,278,300,294,295,296];
assert.deepEqual(patches["archive-batch58"].changes.map(([i])=>i),rows58);
assert.deepEqual(patches["archive-batch58-review"].changes.map(([i])=>i),[274,275,277,300,295]);
const rows57=[3217,3218,3219];
assert.deepEqual(patches["archive-batch57"].changes.map(([i])=>i),rows57);
assert.deepEqual(patches["archive-batch57-review"].changes.map(([i])=>i),[3216,3218]);
const rows56=[3206,3208];
assert.deepEqual(patches["archive-batch56"].changes.map(([i])=>i),rows56);
assert.deepEqual(patches["archive-batch56-review"].changes.map(([i])=>i),[3502]);
const rows55=[3270,3271,3272,3273,3274,3276,3277,3278,3279,3281];
assert.deepEqual(patches["archive-batch55"].changes.map(([i])=>i),rows55);
assert.deepEqual(patches["archive-batch55-review"].changes.map(([i])=>i),[3277,3278]);
const rows54=[3263,3264,3265,3266,3267,3268,3269];
assert.deepEqual(patches["archive-batch54"].changes.map(([i])=>i),rows54);
assert.deepEqual(patches["archive-batch54-review"].changes.map(([i])=>i),[3263,3269]);
const rows52=[3248,3249];
assert.deepEqual(patches['archive-batch52'].changes.map(([i])=>i),rows52);
assert.deepEqual(patches['archive-batch52-review'].changes.map(([i])=>i),rows52);
for(const i of rows52)assert.equal(stateByRow.get(i),'review_supported');
const rows51=[3241,3242,3243,3244,3245,3246,3247];
const direct51=new Set(patches['archive-batch51-review'].changes.map(([i])=>i));
assert.deepEqual(patches['archive-batch51'].changes.map(([i])=>i),rows51);
assert.deepEqual([...direct51],[3241,3242,3243,3244,3245,3246,3247]);
for(const row of rows51){
  assert.equal(stateByRow.get(row),direct51.has(row)?'review_supported':'screened_historical');
}
assert.equal(counts.review_supported.locations,296+reviewedPaths49+direct50.size+direct51.size+rows52.length+6+2+1+4+6+4+5+12+3+2+5+10+9+6+8+9+direct81.size+7+6+5+2+3+3+2+2);
assert.equal(counts.screened_historical.locations,886-reviewedPaths49+rows50.length-direct50.size+rows51.length-direct51.size+6+8+1+1+3+0+2+0+3+7+14+24+33+38+48+rows81.length-direct81.size+11+526+599+749-2-3-3-2-2);
const direct=counts.review_supported.groups,coordinator=counts.screened_historical.groups;
const rows84=[0,4,7,11,54,55,60,61,62,63,64,65,67,68,69,71,72,74,75,76,78,79,80,81,82,84,88,89,93,95,98,99,100,104,120,124,127,132,134,135,138,141,143,147,149,150,152,153,159,160,166,167,171,173,174,175,177,179,180,183,190,193,196,200,213,217,218,220,222,223,224,226,227,229,231,233,235,236,237,240,242,247,248,264,267,271,303,327,328,337,339,341,342,343,344,345,352,354,355,356,359,364,365,366,367,368,370,371,378,395,396,397,398,420,421,439,444,445,461,519,545,567,568,571,574,576,577,603,611,612,614,617,618,623,624,628,630,643,648,659,660,662,663,664,665,666,671,1027,1459,1460,1461,1463,1465,1467,1469,1470,1472,1474,1476,1521,1522,1525,1527,1528,1529,1554,1555,1558,1560,1561,1562,1563,1565,1566,1568,1569,1570,1572,1574,1576,1577,1580,1581,1583,1584,1598,1599,1600,1603,1604,1607,1608,1610,1611,1612,1614,1615,1616,1617,1618,1620,1621,1622,1623,1624,1625,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1651,1653,1655,1657,1658,1659,1661,1663,1664,1665,1671,1673,1674,1675,1679,1683,1687,1692,1693,1694,1707,1709,1710,1711,1712,1713,1714,1715,1717,1719,1721,1739,1740,1743,1750,1751,1752,1755,1760,1762,1763,1766,1769,1770,1771,1772,1773,1774,1775,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1821,1838,1848,1849,1851,1852,1854,1857,1858,1859,1860,1861,1870,1881,1888,1901,1902,1903,1905,1911,2058,2063,2064,2065,2081,2082,2083,2084,2085,2086,2095,2096,2120,2122,2124,2127,2153,2155,2157,2158,2556,2559,2560,2562,2577,2594,2595,2603,2604,2605,2606,2616,2618,2619,2620,2621,2622,2623,2628,2629,2631,2635,2636,2638,2644,2652,2657,2666,2667,2672,2689,2704,2706,2707,2708,2713,2716,2720,2726,2728,2729,2733,2734,2776,2783,2785,2787,2794,2799,2802,2806,2812,2813,2833,2836,2842,2847,2851,2856,2860,2864,2868,2871,2879,2884,2891,2895,2899,2902,2928,2930,2933,2935,2939,2940,2942,2943,2944,2945,2953,2954,2955,2994,3002,3009,3010,3012,3013,3051,3062,3065,3069,3071,3073,3076,3079,3080,3085,3098,3099,3100,3122,3124,3128,3142,3151,3153,3155,3156,3157,3163,3166,3177,3201,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3752,3753,3754,3756,3757,3759,3760,3761,3762,3764,3773,3783,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803], direct84=new Set([1659,1769,1859,2081,2891]);
assert.deepEqual(patches["archive-batch84"].changes.map(c=>c[0]),rows84);
assert.deepEqual(patches["archive-batch84-review"].changes.map(c=>c[0]),[...direct84]);
for(const row of rows84)for(const i of groupRows[row]||[row])assert.equal(stateByRow.get(i),direct84.has(row)?"review_supported":"screened_historical");
const rows85=[2,8,12,57,70,77,92,96,110,112,114,116,117,119,122,130,131,133,136,137,140,142,144,148,154,161,168,169,170,184,185,187,188,189,191,192,194,195,197,199,204,208,212,215,216,234,241,243,244,245,263,269,270,272,273,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,297,298,299,301,302,304,305,306,312,313,314,315,316,318,319,322,323,324,325,326,329,330,334,338,340,353,357,358,360,361,362,363,372,373,374,375,376,377,379,389,390,391,392,393,394,416,417,418,419,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,440,441,442,443,459,460,462,463,464,471,472,478,479,506,507,511,512,513,514,515,516,517,518,522,523,524,525,526,527,528,529,530,531,532,534,535,536,544,546,547,551,552,554,555,556,557,558,559,569,570,579,580,581,582,583,602,604,605,606,607,608,610,613,615,616,620,629,667,668,669,670,1025,1028,1458,1462,1464,1466,1468,1471,1473,1475,1520,1526,1553,1557,1559,1564,1567,1571,1573,1575,1578,1579,1582,1601,1602,1605,1609,1613,1619,1626,1656,1662,1672,1682,1684,1685,1686,1688,1690,1691,1695,1696,1708,1716,1718,1720,1734,1738,1741,1747,1749,1753,1757,1758,1759,1761,1764,1765,1767,1768,1801,1802,1803,1804,1805,1806,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1832,1834,1835,1836,1837,1843,1845,1846,1847,1850,1853,1855,1856,1869,1872,1873,1874,1882,1883,1884,1904,1909,1910,1913,1915,1917,1927,1932,1933,1934,1935,1939,1940,1941,1944,1945,1948,1955,1956,1957,1959,1960,1961,1962,1963,1964,1967,1968,1969,1970,1971,1972,1976,1978,1980,1984,1987,1989,1990,1991,1992,1993,1994,1995,1997,1998,2000,2001,2004,2005,2006,2007,2009,2012,2014,2045,2046,2061,2062,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2121,2123,2125,2126,2128,2152,2156,2548,2550,2551,2552,2553,2554,2555,2557,2563,2564,2565,2566,2568,2569,2570,2571,2572,2573,2574,2575,2576,2578,2579,2580,2581,2582,2584,2585,2586,2587,2588,2589,2593,2596,2597,2598,2599,2600,2601,2602,2617,2625,2626,2627,2630,2632,2633,2634,2637,2640,2641,2642,2643,2645,2646,2647,2649,2650,2651,2653,2654,2656,2658,2659,2662,2663,2664,2665,2668,2669,2670,2671,2686,2695,2696,2697,2705,2715,2717,2718,2719,2721,2722,2723,2724,2725,2727,2730,2731,2735,2737,2738,2772,2773,2774,2775,2777,2778,2779,2780,2781,2782,2784,2786,2788,2789,2790,2791,2792,2793,2796,2800,2801,2803,2804,2805,2807,2808,2810,2811,2814,2815,2832,2834,2835,2837,2840,2841,2843,2844,2845,2846,2848,2850,2853,2854,2855,2858,2859,2862,2863,2866,2867,2869,2870,2872,2873,2874,2875,2876,2877,2878,2880,2881,2882,2883,2885,2886,2888,2890,2892,2893,2894,2896,2897,2898,2900,2901,2903,2904,2906,2907,2927,2931,2932,2934,2936,2941,2987,2988,2989,2990,2991,2999,3001,3003,3004,3005,3006,3007,3008,3011,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3052,3063,3064,3066,3067,3072,3074,3075,3081,3083,3084,3086,3087,3101,3102,3103,3114,3115,3116,3117,3118,3127,3138,3139,3140,3141,3143,3147,3148,3149,3150,3152,3158,3159,3160,3161,3162,3164,3165,3167,3168,3169,3170,3171,3172,3173,3174,3180,3181,3182,3183,3194,3195,3197,3199,3200,3202,3205,3207,3209,3211,3213,3215,3227,3230,3232,3234,3236,3765,3768,3769,3770,3772,3774,3776,3780,3781,3782];
assert.deepEqual(patches['archive-batch85'].changes.map(c=>c[0]),rows85);
const direct85=new Set([2810,2811]);
assert.deepEqual(patches['archive-batch85-review'].changes.map(c=>c[0]),[...direct85]);
const direct86=new Set([2772,2773,2781]);
assert.deepEqual(patches['archive-batch86'].changes,[]);
assert.deepEqual(patches['archive-batch86-review'].changes.map(c=>c[0]),[...direct86]);
const direct87=new Set([2584,2637,3173]);
assert.deepEqual(patches['archive-batch87'].changes,[]);
assert.deepEqual(patches['archive-batch87-review'].changes.map(c=>c[0]),[...direct87]);
const direct88=new Set([1910,1960]);
assert.deepEqual(patches['archive-batch88'].changes,[]);
assert.deepEqual(patches['archive-batch88-review'].changes.map(c=>c[0]),[...direct88]);
const direct89=new Set([1686,1994]);
assert.deepEqual(patches['archive-batch89'].changes,[]);
assert.deepEqual(patches['archive-batch89-review'].changes.map(c=>c[0]),[...direct89]);
for(let n=90;n<=92;n++){
  assert.deepEqual(patches['archive-batch'+n].changes,[]);
  assert.deepEqual(patches['archive-batch'+n+'-review'].changes,[]);
}
for(const i of [2815,3047,2000,2617,1956,1963])assert.equal(stateByRow.get(i),'screened_historical');
for(const row of rows85)for(const i of groupRows[row]||[row])assert.equal(stateByRow.get(i),(direct85.has(row)||direct86.has(row)||direct87.has(row)||direct88.has(row)||direct89.has(row))?'review_supported':'screened_historical');
for(const row of [455,537,1365,1366,1833])assert.equal(stateByRow.get(row),'unread');
assert.equal(direct,275+writerDirect.size+feedbackDirect.size+direct46.size+direct47.size+direct48.size+direct49.size+direct50.size+direct51.size+rows52.length+6+2+1+2+5+4+5+12+3+2+5+10+9+6+8+9+direct81.size+direct82.size+direct83.size+direct84.size+direct85.size+direct86.size+direct87.size+direct88.size+direct89.size);
assert.equal(coordinator,851+writerRows.length-writerDirect.size+feedbackRows.length-feedbackDirect.size+rows46.length+rows47.length-direct46.size-direct47.size+rows48.length-direct48.size+rows49.length-direct49.size+rows50.length-direct50.size+rows51.length-direct51.size+6+8+1+1+3+0+2+0+3+7+14+23+33+38+48+rows81.length-direct81.size+rows82.length-direct82.size+rows83.length-direct83.size+rows84.length-direct84.size+rows85.length-direct85.size-direct86.size-direct87.size-direct88.size-direct89.size);
assert.deepEqual(counts.unread,{groups:5,locations:5});

// Reconcile both columns against the replay, including duplicated filenames.
const publicLines=page.split('\n');
function checkNumbers(label,expected){
  const lines=publicLines.filter(line=>line.startsWith('| '+label));
  assert.equal(lines.length,1,'missing or duplicate coverage row '+label);
  assert.deepEqual(lines[0].match(/\d[\d,]*/g).map(s=>Number(s.replaceAll(',',''))),expected,label);
}
checkNumbers('Scientific source screening',[direct+coordinator,direct+coordinator+counts.unread.groups,direct,coordinator,counts.unread.groups]);
for(const [label,state] of [
  ['Fresh direct independent review','review_supported'],
  ['Coordinator historical screening','screened_historical'],
  ['Awaiting scientific screening','unread'],
  ['Alias of already path-matched content','alias_only']
])checkNumbers(label,[counts[state].groups,counts[state].locations]);

class Element {
  constructor() { this.children=[]; this.hidden=false; this.disabled=false; this.value=''; this._text=''; }
  set textContent(value) { this._text=String(value); this.children=[]; }
  get textContent() { return this._text+this.children.map(c=>c.textContent).join(''); }
  append(...items) { this.children.push(...items); }
  replaceChildren(...items) { this.children=items; this._text=''; }
}
async function mount(snapshot, overrides={}) {
  const ui=Object.fromEntries(['select','input','ol','output','button','[data-status-warning]'].map(k=>[k,new Element()]));
  ui.select.value='paper'; ui['[data-status-warning]'].hidden=true;
  const options=Object.fromEntries(['groups',...Object.values(states)].map(k=>[k,new Element()]));
  ui.select.querySelector=s=>options[s.match(/value="([^"]+)"/)?.[1]];
  const root={querySelector:s=>ui[s]};
  const data={'research-coverage':structuredClone(coverage),'research-documents':inventory,'archive-reconciliation-status':structuredClone(snapshot),...patches,...overrides,
    progress:read('progress'),'claim-evidence':read('claim-evidence'),bot_comms:read('bot_comms')};
  const fetch=async url=>{const key=url.pathname.split('/').at(-1).replace(/\.json$/,''); return {ok:data[key]!=null,json:async()=>data[key]};};
  vm.runInNewContext(js,{document:{querySelector:()=>root,createElement:()=>new Element()},location:{href:base+'wiki/research-coverage/'},URL,fetch});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(typeof ui.select.onchange,'function','explorer failed to initialize');
  const choose=kind=>{ui.select.value=kind;ui.select.onchange();};
  const search=value=>{ui.input.value=value;ui.input.oninput();};
  return {ui,options,choose,search};
}
(async()=>{
  const {ui,choose,search}=await mount(queue);
  assert(ui['[data-status-warning]'].hidden,'valid snapshot must not trigger fallback');
  const count=()=>Number(ui.output.textContent.match(/shown of (\d+)/)?.[1]);
  // Inspect the actual links emitted by the explorer, including later pages.
  function linksFor(kind, expected) {
    choose(kind);
    assert.equal(count(), expected);
    while (!ui.button.hidden) {
      const before = ui.ol.children.length;
      ui.button.onclick();
      assert(ui.ol.children.length > before, 'pagination must advance');
    }
    assert.equal(ui.ol.children.length, expected);
    return ui.ol.children.map(item => item.children.slice(2).map(a => {
      assert(a.href, kind+' has a link with no destination in '+item.children[0].textContent);
      assert.equal(new URL(a.href).protocol, 'https:');
      return a.href;
    }));
  }
  linksFor('paper', coverage.paper.length);
  linksFor('claims', read('claim-evidence').entries.length);
  const records = read('progress').entries;
  const progressLinks = linksFor('progress', records.length);
  for (const [i, row] of records.entries()) assert.equal(progressLinks[i][0], row.url);
  linksFor('communications', read('bot_comms').events.length);
  const routes = coverage.routes.routes;
  const routeLinks = linksFor('routes', routes.length + coverage.routes.withdrawals.length);
  for (const [i, route] of routes.entries()) {
    const urls = route.evidence.map(value => {
      if (value === 'index.md') return base+'wiki/';
      if (value.endsWith('.md') && !value.includes('/')) return base+'wiki/'+value.slice(0,-3)+'/';
      if (value === '../recovered-routes.json') return base+'recovered-routes.json';
      return value;
    });
    assert.deepEqual(routeLinks[i].filter(u=>!u.startsWith('https://raw.githubusercontent.com/') || urls.includes(u)), [base+'wiki/'+route.slug+'/', ...urls]);
  }
  const documents = linksFor('documents', inventory.documents.length);
  for (const [i, [,,,,slugs]] of inventory.documents.entries()) {
    const expected = slugs.map(s => base+'wiki/'+(s==='index' ? '' : s+'/'));
    assert.deepEqual(documents[i].slice(1, 1+slugs.length), expected);
  }
  const visuals = linksFor('visuals', coverage.visuals.length);
  for (const [i, {url, path}] of coverage.visuals.entries()) {
    const [raw, source] = visuals[i];
    assert.equal(source, url);
    assert.equal(new URL(raw).origin, 'https://raw.githubusercontent.com');
    assert.equal(new URL(raw).pathname, new URL(source).pathname.replace('/blob/', '/'));
    assert(decodeURIComponent(new URL(raw).pathname).endsWith('/'+path));
  }
  linksFor('unique', new Set(coverage.visuals.map(x=>x.blob)).size);
  console.log('Explorer links PASS across', routes.length, 'routes,', documents.length, 'documents and', visuals.length, 'original visual locations.');
  choose('gaps');
  assert.equal(count(),Object.values(counts).reduce((n,c)=>n+c.locations,0));
  assert.equal(ui.ol.children.length,15);
  ui.button.onclick(); assert.equal(ui.ol.children.length,45);
  choose('groups'); assert.equal(count(),queue.groups.length);
  for(const [state,kind] of Object.entries(states)) {
    choose(kind); assert.equal(count(),counts[state].groups, kind);
    if(counts[state].groups) assert(ui.ol.children[0].children[1].textContent.length>0);
  }
  // Search by the retained-history folder, including both failed and accepted records.
  for(const [kind,expected] of [['groups',historyRows.length],['direct',historyDirect.size],
      ['coordinator',historyRows.length-historyDirect.size],['unread',0]]){
    choose(kind); search('physical-bridge/history_orientation/');
    assert.equal(count(),expected,kind+' retained-history search');
  }
  for(const folder of sectorFolders){
    const family=sectorRows.filter(i=>inventory.documents[i][1].startsWith(folder));
    assert.equal(family.length,5);
    const reviewedCount=family.filter(i=>sectorDirect.has(i)).length;
    for(const [kind,expected] of [['groups',5],['direct',reviewedCount],
        ['coordinator',5-reviewedCount],['unread',0]]){
      choose(kind); search(folder);
      assert.equal(count(),expected,folder+' '+kind);
    }
  }
  for(const row of [...writerRows,...feedbackRows,...rows46,...rows47,...rows48,...paths49,...rows50,...rows51,...rows52,...rows53,...rows54,...rows55,...rows56,...rows57,...rows58,...rows59,...rows60,...rows61,51,52,53,35,36,37,38,39]){
    const id=inventory.documents[row][2];
    for(const kind of ['direct','coordinator','unread']){
      choose(kind); search(id);
      assert.equal(count(),Number(kind===states[stateByRow.get(row)]));
    }
  }
  // A secondary location must find exactly the same source with all original links.
  for(const row of [275,3214,3216,3218,3219,3220]){
    const aliases=groupRows[row];
    for(const i of aliases.slice(1)){
      choose(states[stateByRow.get(i)]); search(inventory.documents[i][1]);
      const hits=ui.ol.children.filter(item=>item.children[1].textContent.includes(inventory.documents[row][2]));
      assert.equal(hits.length,1);
      assert.deepEqual(hits[0].children.slice(2).map(x=>x.href),aliases.map(j=>documents[j][0]));
    }
  }
  // Search a second filename from a duplicate group, rather than its headline.
  const alternate=queue.groups.find(([,rows])=>rows.length>1&&inventory.documents[rows[0]][1]!==inventory.documents[rows[1]][1]);
  assert(alternate,'need duplicate-location control');
  const [blob,rows]=alternate;
  choose('groups'); search(inventory.documents[rows[1]][1]);
  assert(ui.ol.children.some(item=>item.children[1].textContent.includes(blob)),'alternate path did not find exact source group');
  // A clean load must display each new source under the correct review scope.
  for(const [row,id] of [...patches['archive-batch38'].changes,...patches['archive-batch39'].changes,...covers.changes,...bridge.changes,...histories.changes,...sectors.changes,...writers.changes,...feedback.changes,...patches["archive-batch46"].changes,...patches["archive-batch47"].changes,...patches["archive-batch48"].changes,...patches["archive-batch49"].changes,...patches["archive-batch50"].changes,...patches["archive-batch51"].changes,...patches["archive-batch52"].changes,...patches["archive-batch53"].changes,...patches["archive-batch54"].changes,...patches["archive-batch55"].changes,...patches["archive-batch56"].changes,...patches["archive-batch57"].changes,...patches["archive-batch58"].changes,...patches["archive-batch59"].changes,...patches["archive-batch60"].changes,...patches["archive-batch61"].changes,...patches["archive-batch70"].changes,...patches["archive-batch71"].changes,...patches["archive-batch72"].changes,...patches["archive-batch73"].changes,...patches["archive-batch74"].changes,...patches["archive-batch75"].changes,...patches["archive-batch76"].changes,...patches["archive-batch77"].changes,...patches["archive-batch81"].changes,...patches["archive-batch82"].changes,...patches["archive-batch83"].changes]){
    choose(states[stateByRow.get(row)]); search(id);
    assert.equal(count(),1);
    assert.equal(ui.ol.children[0].children[0].textContent,inventory.documents[groupRows[row]?.[0] ?? row][1]);
  }
  async function failsClosed(snapshot,overrides){
    const result=await mount(snapshot,overrides);
    assert(!result.ui['[data-status-warning]'].hidden);
    assert(Object.values(result.options).every(o=>o.disabled));
    result.choose('gaps');
    assert(result.ui.ol.children.every(item=>!item.children[1].textContent.includes('independent review')));
  }
  const corrupt=structuredClone(queue); corrupt.groups[0][0]='0'.repeat(40);
  for(const bad of [null,corrupt])await failsClosed(bad);
  for(const name of stages){
    await failsClosed(queue,{[name]:null});
    const mutations=patches[name].changes.length===0 ?
      [r=>r.counts.review_supported++,r=>r.batch++,r=>r.columns.reverse()] : [
      r=>r.changes.pop(),
      r=>r.changes[0][1]='0'.repeat(40),
      r=>r.changes[0]=r.changes[1],
      r=>r.counts.review_supported++,
      r=>r.changes[0][2]='alias_only',
      r=>r.batch++,
      r=>r.columns.reverse()
    ];
    if(name.endsWith('-review')){
      mutations.push(r=>r.review+='0',r=>r.screening_blob='0'.repeat(40));
    }else{
      mutations.push(r=>r.base_blob='0'.repeat(40));
    }
    for(const mutate of mutations){
      const patch=structuredClone(patches[name]); mutate(patch);
      await failsClosed(queue,{[name]:patch});
    }
  }
  // Internally consistent substitutions must fail, even with unchanged totals.
  const swapped=structuredClone(reviewed);
  const supporting=patches['archive-batch37'].changes.find(([row])=>stateByRow.get(row)==='screened_historical');
  swapped.changes[0].splice(0,2,...supporting.slice(0,2));
  await failsClosed(queue,{'archive-batch37-review':swapped});
  const wrongRow=structuredClone(covers);
  const other=queue.groups.find(([,rows,,state,p])=>rows.length===1&&state==='unread'&&p===6&&stateByRow.get(rows[0])==='unread');
  wrongRow.changes.find(([row])=>row===3483).splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch40':wrongRow});
  const falseCredit=structuredClone(verdict);
  const supportingRow=bridge.changes.find(([row])=>!promoted.has(row));
  falseCredit.changes[0].splice(0,2,...supportingRow.slice(0,2));
  await failsClosed(queue,{'archive-batch41-review':falseCredit});
  // Even a valid alternate source of the same triage priority cannot
  // substitute for one of the selected primary or supporting texts.
  const wrongBridge=structuredClone(bridge);
  wrongBridge.changes.find(([row])=>row===1542).splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch41':wrongBridge});
  const wrongHistory=structuredClone(histories);
  wrongHistory.changes.find(([row])=>row===2132).splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch42':wrongHistory});
  // Substituting a coordinator-only row from a different batch can leave
  // every aggregate count correct. The exact source scope must reject it.
  const crossBatch=structuredClone(historyVerdict);
  crossBatch.changes[0].splice(0,2,...supportingRow.slice(0,2));
  await failsClosed(queue,{'archive-batch42-review':crossBatch});
  const historySupport=histories.changes.find(([row])=>!historyDirect.has(row));
  if(historySupport){
    const switched=structuredClone(historyVerdict);
    switched.changes[0].splice(0,2,...historySupport.slice(0,2));
    await failsClosed(queue,{'archive-batch42-review':switched});
  }
  const wrongRecord=structuredClone(sectors);
  wrongRecord.changes[0].splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch43':wrongRecord});
  const wrongCredit=structuredClone(sectorVerdict);
  wrongCredit.changes[0].splice(0,2,...supportingRow.slice(0,2));
  await failsClosed(queue,{'archive-batch43-review':wrongCredit});
  const wrongWriter=structuredClone(writers);
  wrongWriter.changes[0].splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch44':wrongWriter});
  const wrongWriterReview=structuredClone(writerVerdict);
  wrongWriterReview.changes[0].splice(0,2,...supportingRow.slice(0,2));
  await failsClosed(queue,{'archive-batch44-review':wrongWriterReview});
  const wrongFeedback=structuredClone(feedback);
  wrongFeedback.changes[0].splice(0,2,other[1][0],other[0]);
  await failsClosed(queue,{'archive-batch45':wrongFeedback});
  const overcredit=structuredClone(feedbackVerdict);
  overcredit.changes[0].splice(0,2,...feedback.changes.find(([i])=>i===2997).slice(0,2));
  await failsClosed(queue,{'archive-batch45-review':overcredit});
  const provisional=structuredClone(patches['archive-batch47']);
  provisional.base_blob=patches['archive-batch46-review'].screening_blob;
  await failsClosed(queue,{'archive-batch47':provisional});
  const misplaced=structuredClone(patches['archive-batch46-review']);
  misplaced.changes[0]=[...patches['archive-batch47'].changes[0].slice(0,2),'screened_historical','review_supported'];
  await failsClosed(queue,{'archive-batch46-review':misplaced});
  const duplicateCorrection=structuredClone(patches['archive-batch48']);
  duplicateCorrection.changes.find(([i])=>i===3078).splice(0,2,1703,inventory.documents[1703][2]);
  await failsClosed(queue,{'archive-batch48':duplicateCorrection});
  // Substituting a duplicate path must fail even though the blob and totals match.
  for(const row of [3214,3216,3220])for(const alias of groupRows[row].slice(1)){
    const wrongAlias=structuredClone(patches['archive-batch49']);
    wrongAlias.changes.find(([i])=>i===row)[0]=alias;
    await failsClosed(queue,{'archive-batch49':wrongAlias});
  }
  const shuffled=structuredClone(queue);
  shuffled.groups.find(([,rows])=>rows[0]===3220)[1].reverse();
  await failsClosed(shuffled);
  console.log('Archive coverage PASS: exact committed inventory; all review categories; alternate paths; pagination; manuscript count; missing/corrupt snapshot fallback.');
})().catch(error=>{console.error(error);process.exitCode=1;});

// Recalculate all covers, labels, floors and classifications from the displayed moves.
const replay=require('../docs/assets/participation.js');
for(const [name,length,peak] of [['temporary',118,3],['directed',70,4],['transpose',70,7]]){
  assert.equal(replay[name].length,length+1);
  assert.equal(Math.max(...replay[name].map(frame=>frame.count)),peak);
}
console.log('Seven-slot replay PASS across 258 edits and three initial states.');

require('./test_location33.cjs');

require('./test_fixed34.cjs');

require('./test_triangle35.cjs');

require('./test_copy36.cjs');

require('./test_readings37.cjs');

require('./test_loop38.cjs');

require('./test_contributions40.cjs');

require('./test_reader41.cjs');

require('./test_history42.cjs');

require('./test_records43.cjs');

require('./test_phase44.cjs');

require('./test_feedback45.cjs');

require('./test_phase46.cjs');
require('./test_drift47.cjs');

require('./test_pairs48.cjs');

require('./test_retain49.cjs');

require('./test_cuts50.cjs');
require('./test_faces50.cjs');

require('./test_reach51.cjs');
require('./test_spread51.cjs');
