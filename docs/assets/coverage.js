(() => {
 const node=document.querySelector('#archive-explorer')
 if (!node) return
 const root=new URL('../../',location.href)
 const $=s=>node.querySelector(s)
 const el=(type,txt)=>{const x=document.createElement(type);x.textContent=txt;return x}
 const kind=$('select'), query=$('input'), output=$('ol'), status=$('output'), more=$('button')
 // Source references are relative to docs/wiki, not the published explorer URL.
 const wiki=slug=>new URL(slug==='index'?'wiki/':'wiki/'+slug+'/',root).href
 function evidence(u){
  if(/^[a-z0-9-]+\.md$/.test(u))return wiki(u.slice(0,-3))
  if(u==='../recovered-routes.json')return new URL('recovered-routes.json',root).href
  return u
 }
 function visualLinks(u){
  // Preserve the exact revision and the encoded file path, even for large films.
  const match=u.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/([0-9a-f]{40}\/[^?#\s]+)$/)
  return match?['https://raw.githubusercontent.com/'+match[1]+'/'+match[2],u]:[u]
 }
 function link(u,t){
  if(typeof u!=='string'||!(u.startsWith('https://')||u.startsWith(root.href)))return el('span','Source unavailable')
  const a=el('a',t); a.href=u; return a
 }
 const get=async n=>{const r=await fetch(new URL(n+'.json',root));if(!r.ok)throw Error(n);return r.json()}
 const dispositionNames={review_supported:'Fresh direct independent review (bounded scope)',screened_historical:'Coordinator historical screening (not individually recertified)',unread:'Awaiting scientific screening',alias_only:'Same blob as directly path-matched content; not a review'}
 const queueChecks=(m,q)=>{
  const seen=new Set(), groups=new Set(), counts={1:0,2:0,3:0,4:0,5:0,6:0}
  for(const [blob,locations,matches,state,priority] of q.groups){
   if(groups.has(blob)||!Object.hasOwn(dispositionNames,state)||!locations.length)throw Error('invalid status snapshot')
   groups.add(blob)
   if(state==='alias_only'&&!matches.length)throw Error('missing alias match')
   const key=state==='unread'?priority:state
   counts[key]=(counts[key]||0)+1
   for(const i of locations){const doc=m.documents[i];if(!doc||seen.has(i)||doc[2]!==blob||doc[4].length||doc[5].length)throw Error('invalid inventory row');seen.add(i)}
   for(const i of matches){const doc=m.documents[i];if(!doc||doc[2]!==blob||!(doc[4].length||doc[5].length))throw Error('invalid direct-match row')}
  }
  if(seen.size!==m.documents.filter(x=>!x[4].length&&!x[5].length).length)throw Error('incomplete inventory crosswalk')
  const keys=['1','2','3','4','5','6','alias_only','review_supported','screened_historical']
  if(Object.keys(q.counts).length!==keys.length||keys.some(k=>q.counts[k]!==counts[k]))throw Error('incorrect group counts')
 }
 // Pin the scope of each receipt. Counts alone cannot distinguish a proof from
 // a supporting record with the same priority. Batch 30 also closes Batch 29.
 const stages=[
  {name:'archive-batch30',batch:30,base:'d5b778cc3ba3665aacf1db1a809696624ddac048',
   screen:[672,673,674,804,805,806,874,875,876,877,878,879,880,885,944,945,982,983,984],
   promote:[790,793,796,799,802],review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7934384450'},
  {name:'archive-batch30-review',batch:30,promote:[673,805,874,876,879],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7934891243',screening:'33b4a92e187a813e2dd10971d4a3dad77a9c9be8'},
  {name:'archive-batch31',batch:31,base:'113c7172daae78df55cf6d08d50a7a0690bb5c80',
   screen:[675,676,677,678,679,680,682,683,684,686,687,688,689,690,691,692,693,886,887,888,889,890,891]},
  {name:'archive-batch31-review',batch:31,promote:[677,679,684,686,689,692],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7937600404',screening:'1632f3e16928d30dc26dd029ec2c8fbc5ff88041'},
  {name:'archive-batch32',batch:32,base:'f7218d2c59a68550a414838574eb90c909d94c1d',
   screen:[681,881,882,883,884,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010]},
  {name:'archive-batch32-review',batch:32,promote:[1006,1007,1009,881,882,884],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7938317418',screening:'975a5ce4677cbfc1a06d4b3c3e40a5fa7bed58f7'},
  {name:'archive-batch33',batch:33,base:'8f2b9cc30481196fb761b77976c7d9ea0a0d42eb',
   screen:[3588,3589,3591,3592,3593,3594,3595,3597,3598,3599,3600,3602,3603,3604,3605,3607,3608,3609,3610,3611,3613,3614,3615,3616,3617,3619,3620]},
  {name:'archive-batch33-review',batch:33,promote:[3592,3598,3603,3608,3614,3620],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7939227973',screening:'0f1347c0736ff6b871e7d82495c9052d9d22515e'},
  {name:'archive-batch34',batch:34,base:'6be4bfb6cbe49f8e4bf831b6ed4f8919b2bb831d',
   screen:[3621,3622,3623,3625,3626,3627,3628,3629,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652]},
  {name:'archive-batch34-review',batch:34,promote:[3626,3632,3639,3646,3652],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7954022745',screening:'dec163512329d7924d00f0e905e7ebf861c018fe'},
  {name:'archive-batch35',batch:35,base:'5dd3ae33b9810849f2b2d28c5ce07b832c4f48be',
   screen:[3653,3654,3655,3656,3657,3658,3659,3660,3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3681]},
  {name:'archive-batch35-review',batch:35,promote:[3661,3664,3665],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7957222983',screening:'031823167ec31dca56bd8c5aa0e92840736e6206'},
  {name:'archive-batch36',batch:36,base:'2b6139f4920f9fa6bd54618377b5368f17b2588c',
   screen:[3682,3683,3685,3687,3688,3689,3690,3691,3692,3694,3695,3698,3699,3700,3701,3703,3705,3706,3707,3708,3711,3712,3713,3716,3717,3718,3719,3720,3722,3723]},
  {name:'archive-batch36-review',batch:36,promote:[3685,3689,3691,3692,3717],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7958968263',screening:'72aab161aef419f3787d0bf3954474e08db1c7f4'},
  {name:'archive-batch37',batch:37,base:'c8d4ea76b4797147b1bd637a1f875f38ade870ce',
   screen:[3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300,3301,3302,3303,3304,3305,3306,3307]},
  {name:'archive-batch37-review',batch:37,promote:[3286,3287,3294,3298,3299,3303],
   review:'https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7962708738',screening:'248bfa0db122c17e8787551ddde27da9d348ae8e'},
  {"name":"archive-batch38","batch":38,"screen":[3320,3321,3336,3337,3338,3339,3341,3342,3343,3344,3345,3346,3347,3348,3349,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3387,3388,3389,3396,3397,3398,3399,3424,3425,3426,3427,3428,3440,3441,3449,3450,3452,3453,3454,3455,3456,3457,3459,3460,3461,3462,3463,3464,3465,3466,3475,3476,3477,3478,3479],"base":"b1028b9db796321ebc8c286ced0f2392fa6a4a3d"},
  {"name":"archive-batch38-review","batch":38,"promote":[3337,3375,3380,3399,3425,3449,3466],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7970821212","screening":"009b21c4c78e5dee991028f6bae3599d8cdf2268"},
  {"name":"archive-batch39","batch":39,"screen":[3308,3309,3311,3312,3314,3315,3316,3317,3318,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3350,3351,3352,3353,3354,3356,3357,3358,3359,3360,3381,3382,3383,3384,3385,3386,3390,3391,3392,3393,3394,3395,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3413,3414,3415,3416,3417,3418,3419,3420,3421,3422,3423,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3442,3443,3444,3445,3446,3447,3448,3467,3468,3469,3470,3471,3472,3473,3474,3480,3481,3482],"base":"6068dac06a5b5a46932f65c56ed8cf7ae7595715"},
  {"name":"archive-batch39-review","batch":39,"promote":[3317,3327,3331,3352,3356,3423],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7970821212","screening":"d5303dd8cd85ffb47a76cf9cc27d80ef6d3a4840"},
  {"name":"archive-batch40","batch":40,"screen":[3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3538,3539,3540,3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3568,3569,3571,3572,3573,3575,3576,3577,3578],"base":"6ceeac0b198045a85396c14576035402dd2b079c"},
  {"name":"archive-batch40-review","batch":40,"promote":[3488,3550,3553,3557,3558,3559,3560,3561,3562,3563,3564,3565],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7970980111","screening":"b2990e8857f510d8ffe12bab67710ee7f9b6e28d"},
  {"name":"archive-batch41","batch":41,"screen":[1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733],"base":"f1b770d62828bf811efcfe665b8f6a39814427a8"},
  {"name":"archive-batch41-review","batch":41,"promote":[1543,1547,1591,1597,1726,1733],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7972106052","screening":"661bda0a0e019cd6698ee60bc602f4107189ce70"},
  {"name":"archive-batch42","batch":42,"screen":[2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151],"base":"e2cd21abadfcd9bf52bcbaf8a5882116db737f7b"},
  {"name":"archive-batch42-review","batch":42,"promote":[2131,2132,2138,2141,2142,2146,2151],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7973127952","screening":"265650ee0a1f1071ccdb79b2b6fc5c0399de11f2"},
  {"name":"archive-batch43","batch":43,"screen":[1666,1667,1668,1669,1670,2921,2922,2923,2924,2925],"base":"4089aeafab8fbfc1806b7486b4a25fe9cb68dbc2"},
  {"name":"archive-batch43-review","batch":43,"promote":[1670,2925],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7974180845","screening":"836f2b0863aea5d929ce311b11693a8b17b0a122"},
  {"name":"archive-batch44","batch":44,"screen":[86,87,1379,1898,1899,1900,2154,2639,3119,3120],"base":"c27c45bf7caf4427345178562866dd78c2e3608f"},
  {"name":"archive-batch44-review","batch":44,"promote":[1379,1898,1899,1900,2639,3119],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7975589649","screening":"68c2f3b8e79fe8dd3cc76bc7ef6b2aad5244d01f"},
  {"name":"archive-batch45","batch":45,"screen":[1744,1841,1842,2709,2997,2998,3193],"base":"cae8f8a26446f9e444b48e0fe6de089ed0834894"},
  {"name":"archive-batch45-review","batch":45,"promote":[1744,1841,1842,2709,3193],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7976667525","screening":"41ea2d8f88cc1fafe22ca50b3468fe84c309dbfa"},
  {"name":"archive-batch46","batch":46,"screen":[1839,1840,2831,3135],"base":"31f04a9869de1f03d7ad5ecb29e18e73e8ec8810"},
  {"name":"archive-batch46-review","batch":46,"promote":[1839],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7978125726","screening":"0d7cde9138c568e843ce1738a3c1a2c52e736b21"},
  {"name":"archive-batch47","batch":47,"screen":[2937,2938,2992,2995,2996,3000,3137,3146,3175],"base":"d2c64850fe1d7503053a18d066ab539801e52abc"},
  {"name":"archive-batch47-review","batch":47,"promote":[2937,2996,3137,3175],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7978125726","screening":"b2dff669372f3374781888a26a28cefc14e9c1a9"},
  {"name":"archive-batch48","batch":48,"screen":[1523,2159,2161,2661,2797,3078],"base":"727989f5a6b1b8f5a9d3d0ec119feb7896054d32"},
  {"name":"archive-batch48-review","batch":48,"promote":[1523,2159,2797],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7978925188","screening":"65915e52ff225a4ab58b1cfe63e69e6c38289b06"},
  {"name":"archive-batch49","batch":49,"screen":[3212,3214,3216,3220,3221,3225,3228],"base":"aed6a20da116c19d4dcea21c367fb0e36a86d562"},
  {"name":"archive-batch49-review","batch":49,"promote":[3220,3221,3225,3228],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7979430026","screening":"7493e977468087ed4a4dba2f55a1470f4cf4ebfa"},
  {"name":"archive-batch50","batch":50,"screen":[3229,3231,3233,3235,3237,3238,3239,3240],"base":"23cdfc4ee0fb2c01f0dea050abd3e6144c5a8755"},
  {"name":"archive-batch50-review","batch":50,"promote":[3231,3233,3235,3237,3238,3239,3240],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7980257342","screening":"8451d9165ed895c06d3872060b08b2befdab5aab"},
  {"name":"archive-batch51","batch":51,"screen":[3241,3242,3243,3244,3245,3246,3247],"base":"f000eba5cb85c767cb1abf159390a44e723422a7"},
  {"name":"archive-batch51-review","batch":51,"promote":[3241,3242,3243,3244,3245,3246,3247],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7994677752","screening":"b124bae4b27fd31e376f08f7dbfaae7f20a02346"},
  {"name":"archive-batch52","batch":52,"screen":[3248,3249],"base":"d24861fea40612969d0f56403bcbc48c889b1b40"},
  {"name":"archive-batch52-review","batch":52,"promote":[3248,3249],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7995822502","screening":"e4562b28396a9e912fd66926c5cc433177f93b0a"},
  {"name":"archive-batch53","batch":53,"screen":[3254,3256,3258,3259,3260],"base":"49037fa740d9ba40d19b41edd929a1322407a0ca"},
  {"name":"archive-batch53-review","batch":53,"promote":[3254,3258,3259,3260],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7996755591","screening":"f7b082f00da530c3ccecbb9846d2542694c14fd2"},
  {"name":"archive-batch54","batch":54,"screen":[3263,3264,3265,3266,3267,3268,3269],"base":"c4a063410af2f07d8332389f9c0a8e9735a1fb58"},
  {"name":"archive-batch54-review","batch":54,"promote":[3263,3269],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7996870321","screening":"700c6e6bf0c984e244e8bb7a632d7ad4d8f1a109"},
  {"name":"archive-batch55","batch":55,"screen":[3270,3271,3272,3273,3274,3276,3277,3278,3279,3281],"base":"3c2b46d3183188e6e72bf0e6553e1eab39f18dd1"},
  {"name":"archive-batch55-review","batch":55,"promote":[3277,3278],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7998136229","screening":"1c6dac4b46f5b698a8afa90f64666d82cff3de58"},
  {"name":"archive-batch56","batch":56,"screen":[3206,3208],"base":"4c0ccd51f28c5314bac5730969aa675ff131fa66"},
  {"name":"archive-batch56-review","batch":56,"promote":[3502],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7998706529","screening":"c77e7270d1a66aa2a012ed5d579e6cfedbb68cd2"},
  {"name":"archive-batch57","batch":57,"screen":[3217,3218,3219],"base":"94eeef64a8fecbf4df06c41f22dcebb685f6dfff"},
  {"name":"archive-batch57-review","batch":57,"promote":[3216,3218],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-7999718898","screening":"498f7737611de015e89fef7664488d736e7a54b7"},
  {"name":"archive-batch58","batch":58,"screen":[274,275,277,278,300,294,295,296],"base":"b9b5ee75633c08e38eca750d366823a46abfdc67"},
  {"name":"archive-batch58-review","batch":58,"promote":[274,275,277,300,295],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8000713406","screening":"b1fafecb93ef1e90771262090b03f96675a94388"},
  {"name":"archive-batch59","batch":59,"screen":[348,349,350,351],"base":"3623a3302b60916cb15f9958ce5fdcc342bae6fb"},
  {"name":"archive-batch59-review","batch":59,"promote":[348,349,350,351],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8001754589","screening":"899aa12330aee2c267978e12a55b584c6b9fe7a1"},
  {"name":"archive-batch60","batch":60,"screen":[595,596,597,598,599,600,601],"base":"ee015c2ff831bb873d8934020202e70a7c336bc1"},
  {"name":"archive-batch60-review","batch":60,"promote":[595,598,599,600,601],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8002559576","screening":"68c165821a23fa1e30b39f948287d005c3f51b7c"},
  {"name":"archive-batch61","batch":61,"screen":[268,584,585,586,587,588,589,590,591,592,593,594],"base":"6e0fbe6ee58a30cbc17f4efa38fc4442acf75727"},
  {"name":"archive-batch61-review","batch":61,"promote":[268,584,585,586,587,588,589,590,591,592,593,594],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8004092213","screening":"08e2d40aa72f747e92a0d8c99c9abde09b4811ca"},
  {"name":"archive-batch70","batch":70,"screen":[51,52,53],"base":"ffa67711ddeb7ce00a2eceab48f79c86c08a810f"},
  {"name":"archive-batch70-review","batch":70,"promote":[51,52,53],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8016253533","screening":"fb35facccb03eb30a8fc620a05468b5c5b0dbdfb"},
  {"name":"archive-batch71","batch":71,"screen":[35,36,37,38,39],"base":"4465f4bb8053bd03876200d9d010e922da6f808b"},
  {"name":"archive-batch71-review","batch":71,"promote":[36,38],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8017075167","screening":"404956df279ffd2d1cafb98ee599ee27bda9e187"},
  {"name":"archive-batch72","batch":72,"screen":[17,19,20,21,22,23,24,25,26,27,32,33],"base":"6135484cb8df9a0191529f71b9b6e823497f9b01"},
  {"name":"archive-batch72-review","batch":72,"promote":[17,26,27,32,33],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8017861144","screening":"b24f47b0fbb8e4039e4ae52fe0a214c4233fdfb1"},
  {"name":"archive-batch73","batch":73,"screen":[387,388,405,406,407,408,409,410,411,412,413,414,415,468,469,538,539,540,541,542,543,548,549,550],"base":"b1cbe9f731a2a674a5af7e065a56f6dbb60bfd58"},
  {"name":"archive-batch73-review","batch":73,"promote":[387,388,414,415,538,539,540,541,542,543],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8018371992","screening":"c136501bab5535b07cba765db32d6c1bf1f6e236"},
  {"name":"archive-batch74","batch":74,"screen":[380,381,382,383,384,385,386,399,400,401,402,403,404,446,447,448,449,450,451,452,476,482,483,508,509,510,520,521,560,561,562,563],"base":"aec6e3035c626a5ad6299b809a3f5c85fff1347b"},
  {"name":"archive-batch74-review","batch":74,"promote":[482,483,508,509,510,520,521,560,561],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8019337579","screening":"b900b0a354fd172a38b2c839f31f92ca5b932842"},
  {"name":"archive-batch75","batch":75,"screen":[456,457,458,465,466,467,470,473,474,475,477,480,481,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,533,564,565,566],"base":"2fa5b8569b3d589551daa86d7ceaaacc20e99c58"},
  {"name":"archive-batch75-review","batch":75,"promote":[470,474,493,495,533,565],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8020059537","screening":"5a1ebdd200c50ab815d4fef5114871624ed57ea6"},
  {"name":"archive-batch76","batch":76,"screen":[1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1374,1375,1376,1377,1378,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119],"base":"bb37b1c67f635f3a314b0692a79c8a2c49a6103a"},
  {"name":"archive-batch76-review","batch":76,"promote":[1347,2097,2108,2111,2113,2114,2115,2116],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8020809517","screening":"5f1a86f51cf8c093ef1c2dfb91dc25ff1f5e526c"},
  {"name":"archive-batch77","batch":77,"screen":[214,266,1057,1058,1059,1060,1061,1124,1126,1127,1128,1130,1131,1253,1293,1294,1408,1409,1415,1416,1417,1421,1422,1423,1424,1425,1426,1427,1453,1456,1457,1906,1908,1926,1977,2090,2166,2167,2168,2169,2171,2172,2173,2174,2175,2176,2177,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189],"base":"e99e2035bb003718b930785c8f88ec4213b80c58"},
  {"name":"archive-batch77-review","batch":77,"promote":[1253,1424,1425,1426,1427,1453,2173,2181,2188],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8034795462","screening":"a474f2c47de0b0f5a4dcd4eaae4be16fc8f1004f"},
  {"name":"archive-batch81","batch":81,"screen":[1080,1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1132,1133,1134,1135,1136,1137,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1222,1223,1224,1225,1226,1227,1228,1234,1235,1236,1237,1238,1247,1248,1249,1250,1251,1252,1381,1382,1383,1384,1385],"base":"a9c421f004fdb366085373b463de0f39b2034511"},
  {"name":"archive-batch81-review","batch":81,"promote":[1083,1089,1237],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8037211319","screening":"e43b0f0f35c3a689e07547e613476ca66b693a90"},
  {"name":"archive-batch82","batch":82,"screen":[1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1986,2764],"base":"2dde5c0a27b145c07ec50562fab2cde390da5245"},
  {"name":"archive-batch82-review","batch":82,"promote":[1700,1701,1702,1704,1986],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8037835326","screening":"eeabbb4800c91ffed677f961ddc4399bfc0e2e74"},
  {"name":"archive-batch83","batch":83,"screen":[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1075,1078,1079,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1144,1151,1153,1155,1158,1159,1160,1161,1163,1165,1168,1170,1171,1172,1173,1174,1175,1176,1177,1194,1195,1196,1197,1198,1199,1214,1215,1216,1217,1218,1219,1220,1221,1254,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1277,1278,1279,1280,1281,1282,1283,1284,1295,1296,1297,1298,1299,1300,1305,1306,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1356,1358,1359,1360,1362,1363,1367,1368,1369,1370,1371,1372,1373,1380,1386,1387,1388,1389,1390,1391,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400,2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460,2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520,2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2546,2547],"base":"6a73de425eb3594bc2358dc2dd8f153aa5b247a6"},
  {"name":"archive-batch83-review","batch":83,"promote":[1372,2364,2468,2479,2524,2539],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8038766496","screening":"de2159bca074c34d16660448342143e7460a1018"},
  {"name":"archive-batch84","batch":84,"screen":[0,4,7,11,54,55,60,61,62,63,64,65,67,68,69,71,72,74,75,76,78,79,80,81,82,84,88,89,93,95,98,99,100,104,120,124,127,132,134,135,138,141,143,147,149,150,152,153,159,160,166,167,171,173,174,175,177,179,180,183,190,193,196,200,213,217,218,220,222,223,224,226,227,229,231,233,235,236,237,240,242,247,248,264,267,271,303,327,328,337,339,341,342,343,344,345,352,354,355,356,359,364,365,366,367,368,370,371,378,395,396,397,398,420,421,439,444,445,461,519,545,567,568,571,574,576,577,603,611,612,614,617,618,623,624,628,630,643,648,659,660,662,663,664,665,666,671,1027,1459,1460,1461,1463,1465,1467,1469,1470,1472,1474,1476,1521,1522,1525,1527,1528,1529,1554,1555,1558,1560,1561,1562,1563,1565,1566,1568,1569,1570,1572,1574,1576,1577,1580,1581,1583,1584,1598,1599,1600,1603,1604,1607,1608,1610,1611,1612,1614,1615,1616,1617,1618,1620,1621,1622,1623,1624,1625,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1651,1653,1655,1657,1658,1659,1661,1663,1664,1665,1671,1673,1674,1675,1679,1683,1687,1692,1693,1694,1707,1709,1710,1711,1712,1713,1714,1715,1717,1719,1721,1739,1740,1743,1750,1751,1752,1755,1760,1762,1763,1766,1769,1770,1771,1772,1773,1774,1775,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1821,1838,1848,1849,1851,1852,1854,1857,1858,1859,1860,1861,1870,1881,1888,1901,1902,1903,1905,1911,2058,2063,2064,2065,2081,2082,2083,2084,2085,2086,2095,2096,2120,2122,2124,2127,2153,2155,2157,2158,2556,2559,2560,2562,2577,2594,2595,2603,2604,2605,2606,2616,2618,2619,2620,2621,2622,2623,2628,2629,2631,2635,2636,2638,2644,2652,2657,2666,2667,2672,2689,2704,2706,2707,2708,2713,2716,2720,2726,2728,2729,2733,2734,2776,2783,2785,2787,2794,2799,2802,2806,2812,2813,2833,2836,2842,2847,2851,2856,2860,2864,2868,2871,2879,2884,2891,2895,2899,2902,2928,2930,2933,2935,2939,2940,2942,2943,2944,2945,2953,2954,2955,2994,3002,3009,3010,3012,3013,3051,3062,3065,3069,3071,3073,3076,3079,3080,3085,3098,3099,3100,3122,3124,3128,3142,3151,3153,3155,3156,3157,3163,3166,3177,3201,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3752,3753,3754,3756,3757,3759,3760,3761,3762,3764,3773,3783,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803],"base":"87796d05c731176218318b3900a0e392cf0c0655"},
  {"name":"archive-batch84-review","batch":84,"promote":[1659,1769,1859,2081,2891],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8041329043","screening":"5b6b3cbaee25b0d006dfb5e9b0e09fba298da776"},
  {"name":"archive-batch85","batch":85,"screen":[2,8,12,57,70,77,92,96,110,112,114,116,117,119,122,130,131,133,136,137,140,142,144,148,154,161,168,169,170,184,185,187,188,189,191,192,194,195,197,199,204,208,212,215,216,234,241,243,244,245,263,269,270,272,273,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,297,298,299,301,302,304,305,306,312,313,314,315,316,318,319,322,323,324,325,326,329,330,334,338,340,353,357,358,360,361,362,363,372,373,374,375,376,377,379,389,390,391,392,393,394,416,417,418,419,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,440,441,442,443,459,460,462,463,464,471,472,478,479,506,507,511,512,513,514,515,516,517,518,522,523,524,525,526,527,528,529,530,531,532,534,535,536,544,546,547,551,552,554,555,556,557,558,559,569,570,579,580,581,582,583,602,604,605,606,607,608,610,613,615,616,620,629,667,668,669,670,1025,1028,1458,1462,1464,1466,1468,1471,1473,1475,1520,1526,1553,1557,1559,1564,1567,1571,1573,1575,1578,1579,1582,1601,1602,1605,1609,1613,1619,1626,1656,1662,1672,1682,1684,1685,1686,1688,1690,1691,1695,1696,1708,1716,1718,1720,1734,1738,1741,1747,1749,1753,1757,1758,1759,1761,1764,1765,1767,1768,1801,1802,1803,1804,1805,1806,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1832,1834,1835,1836,1837,1843,1845,1846,1847,1850,1853,1855,1856,1869,1872,1873,1874,1882,1883,1884,1904,1909,1910,1913,1915,1917,1927,1932,1933,1934,1935,1939,1940,1941,1944,1945,1948,1955,1956,1957,1959,1960,1961,1962,1963,1964,1967,1968,1969,1970,1971,1972,1976,1978,1980,1984,1987,1989,1990,1991,1992,1993,1994,1995,1997,1998,2000,2001,2004,2005,2006,2007,2009,2012,2014,2045,2046,2061,2062,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2121,2123,2125,2126,2128,2152,2156,2548,2550,2551,2552,2553,2554,2555,2557,2563,2564,2565,2566,2568,2569,2570,2571,2572,2573,2574,2575,2576,2578,2579,2580,2581,2582,2584,2585,2586,2587,2588,2589,2593,2596,2597,2598,2599,2600,2601,2602,2617,2625,2626,2627,2630,2632,2633,2634,2637,2640,2641,2642,2643,2645,2646,2647,2649,2650,2651,2653,2654,2656,2658,2659,2662,2663,2664,2665,2668,2669,2670,2671,2686,2695,2696,2697,2705,2715,2717,2718,2719,2721,2722,2723,2724,2725,2727,2730,2731,2735,2737,2738,2772,2773,2774,2775,2777,2778,2779,2780,2781,2782,2784,2786,2788,2789,2790,2791,2792,2793,2796,2800,2801,2803,2804,2805,2807,2808,2810,2811,2814,2815,2832,2834,2835,2837,2840,2841,2843,2844,2845,2846,2848,2850,2853,2854,2855,2858,2859,2862,2863,2866,2867,2869,2870,2872,2873,2874,2875,2876,2877,2878,2880,2881,2882,2883,2885,2886,2888,2890,2892,2893,2894,2896,2897,2898,2900,2901,2903,2904,2906,2907,2927,2931,2932,2934,2936,2941,2987,2988,2989,2990,2991,2999,3001,3003,3004,3005,3006,3007,3008,3011,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3052,3063,3064,3066,3067,3072,3074,3075,3081,3083,3084,3086,3087,3101,3102,3103,3114,3115,3116,3117,3118,3127,3138,3139,3140,3141,3143,3147,3148,3149,3150,3152,3158,3159,3160,3161,3162,3164,3165,3167,3168,3169,3170,3171,3172,3173,3174,3180,3181,3182,3183,3194,3195,3197,3199,3200,3202,3205,3207,3209,3211,3213,3215,3227,3230,3232,3234,3236,3765,3768,3769,3770,3772,3774,3776,3780,3781,3782],"base":"f9039c78c468fab17b605f257e7b61503ad1a814"},
  {"name":"archive-batch85-review","batch":85,"promote":[2810,2811],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8043607109","screening":"dc76845fadf03d4c327ad26b2629b83f7bb6942f"},
  {"name":"archive-batch86","batch":86,"screen":[],"base":"185c6db22b9204d2e15fd432d8df698c726c2d64"},
  {"name":"archive-batch86-review","batch":86,"promote":[2772,2773,2781],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8044253367","screening":"c7c0dede54f3e702b69533a70d6fb89ef3f793a4"},
  {"name":"archive-batch87","batch":87,"screen":[],"base":"2f3758a279dea159cd537c3a6eddc6cc61430775"},
  {"name":"archive-batch87-review","batch":87,"promote":[2584,2637,3173],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8044592925","screening":"3d2a30a8394ed0e8fb8a4092c1b4a407b82a60b6"},
  {"name":"archive-batch88","batch":88,"screen":[],"base":"b95c95635fed9100ff2cfa7267a581cfa8e91a81"},
  {"name":"archive-batch88-review","batch":88,"promote":[1910,1960],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8045869215","screening":"f02f9c2104022b195f96817179d7d1c777870f2c"},
  {"name":"archive-batch89","batch":89,"screen":[],"base":"ddd396d763c92356b8989f50f068988331591ee8"},
  {"name":"archive-batch89-review","batch":89,"promote":[1686,1994],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8050399256","screening":"e4d37511ce22d66c195d8bb4b344268b0e847d59"},
  {"name":"archive-batch90","batch":90,"screen":[],"base":"a363c725f3704f297152726e405b1beb42a2c4b1"},
  {"name":"archive-batch90-review","batch":90,"promote":[],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8050952927","screening":"6bfa4b1350f787af5bbb1f5a151d3844d889056c"},
  {"name":"archive-batch91","batch":91,"screen":[],"base":"b89bc8779b0e6c678e7263b4f129dbd11b034ab9"},
  {"name":"archive-batch91-review","batch":91,"promote":[],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8050952927","screening":"efdac32843c855a0431321695a4c356501182f6c"},
  {"name":"archive-batch92","batch":92,"screen":[],"base":"d436056a8eb25016364bdd05ef741815ee6c535f"},
  {"name":"archive-batch92-review","batch":92,"promote":[],"review":"https://github.com/proteinfoldingengine/WetLabEngine/pull/284#issuecomment-8051032828","screening":"58ed69588ccc40afd09e02a176c469774ea3580b"}
 ]
 // A decision belongs to a complete, pinned content group, including its duplicate paths.
 const duplicateRows={"133":[133,139],"144":[144,146],"148":[148,151],"154":[154,156,158],"161":[161,163,165],"284":[284,307,320,321],"285":[285,308],"286":[286,309],"287":[287,310],"288":[288,311],"313":[313,317],"338":[338,573],"606":[606,609],"1564":[1564,3077],"1690":[1690,2839],"1803":[1803,1807],"1832":[1832,3113],"1873":[1873,1875,1877,1879],"1874":[1874,1876,1878,1880],"1882":[1882,1886,1890,1894],"1883":[1883,1887,1891,1895],"2588":[2588,2590,2591,2592],"2696":[2696,2698,2700,2702],"2697":[2697,2699,2701,2703],"2738":[2738,2745,2752,2759],"2846":[2846,2849],"2854":[2854,2926],"3052":[3052,3055,3058,3061],"3181":[3181,3185,3188,3191],"3183":[3183,3186,3189,3192],"143":[143,145],"153":[153,155,157],"160":[160,162,164],"222":[222,232],"224":[224,225],"227":[227,228],"229":[229,230,238,239],"337":[337,346],"574":[574,578],"643":[643,650],"1598":[1598,1606],"1634":[1634,1638,1641,1644],"1635":[1635,1639,1642,1645],"1637":[1637,1640,1643,1646],"1687":[1687,2887],"1711":[1711,2947,2960,2973],"1712":[1712,2948,2961,2974],"1714":[1714,2949,2962,2975],"1881":[1881,1885,1889,1893],"1888":[1888,1892,1896,1897],"2603":[2603,2607,2610,2613],"2604":[2604,2608,2611,2614],"2606":[2606,2609,2612,2615],"2618":[2618,2736,2739,2744,2746,2751,2753,2758],"2620":[2620,2740,2747,2754],"2621":[2621,2741,2748,2755],"2622":[2622,2742,2749,2756],"2623":[2623,2743,2750,2757],"2636":[2636,3053,3056,3059],"2638":[2638,3054,3057,3060],"2939":[2939,2950,2963,2976],"2940":[2940,2951,2964,2977],"2942":[2942,2952,2965,2978],"2943":[2943,2956,2969,3210],"2944":[2944,2957,2970,3184,3187,3190,3771],"2945":[2945,2958,2971,3775],"2953":[2953,2966,2979,3763],"2954":[2954,2967,2980,3766],"2955":[2955,2968,2981,3767],"1066":[1066,1776],"1068":[1068,1777],"1123":[1123,1823],"1261":[1261,1825],"1267":[1267,1826],"1275":[1275,1276],"1356":[1356,1827],"1360":[1360,1828],"1362":[1362,1830],"1363":[1363,1831],"1700":[1700,2765],"1701":[1701,2766],"1705":[1705,1844],"1706":[1706,2946,2959,2972],"446":[446,453],"275":[275,276],"3218":[3218,3222],"3219":[3219,3223],"3214":[3214,3777],"3216":[3216,3778],"3220":[3220,3224,3779],"3491":[2852,2857,2861,2865,3491]}
 function applyStage(q,byBlob,stage,receipt){
  const screen=new Set(stage.screen),promote=new Set(stage.promote)
  if(receipt?.batch!==stage.batch||!Array.isArray(receipt.changes)||receipt.changes.length!==screen.size+promote.size||
     JSON.stringify(receipt.columns)!=='["row","blob","previous","current"]'||
     receipt.base_blob!==stage.base||receipt.review!==stage.review||receipt.screening_blob!==stage.screening)
   throw Error('missing or incorrect receipt '+stage.name)
  for(const change of receipt.changes){
   if(!Array.isArray(change)||change.length!==4)throw Error('invalid source entry')
   const [row,blob,prior,current]=change,group=byBlob.get(blob)
   const expectedRows=duplicateRows[row] || [row]
   if(!group||JSON.stringify(group[1])!==JSON.stringify(expectedRows)||group[3]!==prior)
    throw Error('source mismatch')
   const screening=prior==='unread'&&current==='screened_historical'&&screen.delete(row)
   const reviewed=prior==='screened_historical'&&current==='review_supported'&&promote.delete(row)
   if(!screening&&!reviewed)throw Error('unexpected disposition')
   q.counts[screening?group[4]:prior]--
   q.counts[current]++
   group[3]=current
  }
  if(Object.keys(q.counts).length!==Object.keys(receipt.counts).length||
     Object.keys(q.counts).some(k=>q.counts[k]!==receipt.counts[k]))throw Error('incorrect receipt counts')
 }
 const optional=name=>get(name).catch(()=>null)
 Promise.all([get('research-coverage'),get('research-documents'),get('progress'),get('claim-evidence'),get('bot_comms'),
  optional('archive-reconciliation-status'),...stages.map(stage=>optional(stage.name))]).then(([d,m,p,c,b,q,...receipts])=>{
 d.progress=p.entries; d.claims=c.entries; d.communications=b.events
 const rows={}
 // Keep the exact cited edition and offer the authors' open copy alongside it.
 const preprints={
  'https://doi.org/10.1103/PhysRevA.89.022336':'1306.4683',
  'https://doi.org/10.1103/PhysRevLett.92.060402':'quant-ph/0308043',
  'https://faculty.sites.iastate.edu/ytpoon/files/inline-files/GNR%20of%20set%20of%20matrices%20LAA_1.pdf':'1805.00602'
 }
 rows.paper=d.paper.map(x=>[x.number+' · '+x.title,x.scope,
    [x.url,x.review,...(preprints[x.url]?['https://arxiv.org/abs/'+preprints[x.url]]:[])]])
 rows.claims=d.claims.map(x=>[x.id+' · '+x.title,x.recorded_status+' · '+x.evidence_state+' · '+x.summary+' '+x.limits,[x.source.url]])
 rows.progress=d.progress.map(x=>[x.id,x.date+' · '+x.status+' · historical pointers',[x.url,...x.sources]])
 rows.communications=d.communications.map(x=>[x.id,x.date+(x.refs.length?' · coordination only':' · private source withheld'),x.refs])
 rows.routes=d.routes.routes.map(x=>[x.title,x.slug+' · '+x.group,[wiki(x.slug),...x.evidence.map(evidence)]]).concat(d.routes.withdrawals.map(x=>[x.slug,'Withdrawn '+x.date,[x.source]]))
 rows.visuals=d.visuals.map(x=>[x.path,x.collection+' · '+x.bytes+' bytes · '+x.blob,visualLinks(x.url)])
 const seen=new Set()
 rows.unique=rows.visuals.filter((x,i)=>{let b=d.visuals[i].blob;if(seen.has(b))return false;seen.add(b);return true})
 const paper='https://github.com/proteinfoldingengine/WetLabEngine/blob/'+d.cutoff+'/ResearchHistory/UQCF-GEM/research/physical-bridge/genesis_pin_working_hypothesis/REVISION_28.md'
 rows.documents=m.documents.map(([k,p,b,n,w,a])=>[p,k+' · '+(w.length||a.length?'also cited':'inventory only')+' · '+b,[m.roots[k]+p.split('/').map(encodeURIComponent).join('/'),...w.map(wiki),...a.map(i=>paper+'#L'+i)]])
 rows.gaps=rows.documents.filter(x=>x[1].includes('inventory only'))
 const queueKinds=['groups','direct','coordinator','unread','aliases']
 try {
  if(!q)throw Error('missing status snapshot')
  queueChecks(m,q)
  // The published baseline stays immutable. Only join reviewed changes by
  // the exact inventory row, immutable blob and previously recorded status.
  const byBlob=new Map(q.groups.map(group=>[group[0],group]))
  stages.forEach((stage,i)=>applyStage(q,byBlob,stage,receipts[i]))
  queueChecks(m,q)
  rows.groups=[];rows.direct=[];rows.coordinator=[];rows.unread=[];rows.aliases=[]
  const kindByStatus={review_supported:'direct',screened_historical:'coordinator',unread:'unread',alias_only:'aliases'}
  const byRow=new Map()
  for(const [blob,locations,matches,state,priority] of q.groups){
   const label=dispositionNames[state],doc=rows.documents[locations[0]]
   const scope=label+' · '+locations.length+' unmatched '+(locations.length===1?'location':'locations')+' · '+blob+(state==='unread'?' · triage priority '+priority:'')
   const links=[...locations,...matches].map(i=>rows.documents[i][2][0])
   const titles=locations.map(i=>rows.documents[i][0])
   const item=[titles[0],scope,links,titles.join(' ')]
   rows.groups.push(item);rows[kindByStatus[state]].push(item)
   for(const i of locations)byRow.set(i,label+(state==='unread'?' · triage priority '+priority:''))
  }
  rows.documents=rows.documents.map((x,i)=>[x[0],x[1]+' · '+(byRow.get(i)||'Direct path match; review status not inferred'),x[2]])
  rows.gaps=rows.documents.filter((x,i)=>byRow.has(i))
 } catch(e) {
  for(const k of queueKinds){const option=kind.querySelector('option[value="'+k+'"]');if(option)option.disabled=true}
  const warning=node.querySelector('[data-status-warning]');if(warning)warning.hidden=false
 }

 let count=15
 function draw(reset){
 if(reset)count=15
 const q=query.value.toLowerCase().trim(),k=kind.value
 const f=(rows[k]||[]).filter(x=>!q||x.flat().join(' ').toLowerCase().includes(q))
 output.replaceChildren()
 for(const [title,scope,links] of f.slice(0,count)){
 const li=el('li','');li.append(el('strong',title),el('div',scope))
 links.forEach((u,i)=>{
  let label=i?'Link '+(i+1):'Open'
  if(k==='progress')label=i?'Source '+i:'View record'
  if(k==='paper'&&i===1)label='Review'
  if(k==='paper'&&i===2)label='Open preprint'
  if((k==='visuals'||k==='unique')&&links.length===2)label=i?'GitHub source':'Open original'
  li.append(link(u,label+' ↗ '))
  if(['progress','communications','claims','routes','paper'].includes(k)&&(/\/(?:THREAD\.md|RESULTS\.json)(?:#.*)?$/.test(u)||/\.(?:zip|mp4|npz|docx|pdf)$/i.test(u))){
   const [raw,source]=visualLinks(u.split('#')[0])
   if(source)li.append(link(raw,'Original file ↗ '))
  }
 })
 output.append(li)
 }
 more.hidden=f.length<=count
 status.textContent=Math.min(f.length,count)+' shown of '+f.length+' '+(queueKinds.includes(k)?'identity groups':'matches')
 }
 query.oninput=()=>draw(true);kind.onchange=()=>{query.value='';draw(true)}
 more.onclick=()=>{count+=30;draw(false)};draw(true)
 }).catch(()=>{status.textContent='Use the two downloadable indexes below.'})
})()
