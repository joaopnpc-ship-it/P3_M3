export const SCREW_STEPS = [
  {
    triggerPct: 0.10,
    tag: 'SYSTEM NOTICE // 01',
    title: 'Optimize reading clarity?',
    desc: 'This manuscript contains dated phrasing and unnecessary narrative friction. Allow automated smoothing for a cleaner experience.',
    clause: 'Clause 1.0: Minor stylistic adjustments will be applied silently while preserving the author’s name.',
    holeSize: { w: '195px', h: '115px', side: 'right' },
    holeMsg: 'PUNCTURE 01 // Clarity optimization declined.'
  },
  {
    triggerPct: 0.23,
    tag: 'EDITORIAL INTERVENTION // 02',
    title: 'Remove emotional friction?',
    desc: 'Extended descriptions of discomfort slow reading velocity. Accepting assistance improves comprehension by 34%.',
    clause: 'Clause 2.1: Unpleasant physical details will be replaced with neutral professional framing.',
    holeSize: { w: '230px', h: '140px', side: 'left' },
    holeMsg: 'PUNCTURE 02 // Unassisted friction remains.'
  },
  {
    triggerPct: 0.37,
    tag: 'EFFICIENCY WARNING // 03',
    title: 'Manual reading is inefficient.',
    desc: 'You are spending disproportionate time on unoptimized prose. Sign the preliminary agreement to streamline the remaining chapters.',
    clause: 'Clause 3.4: The reader delegates narrative pacing to the automated engine.',
    holeSize: { w: '270px', h: '165px', side: 'right' },
    holeMsg: 'PUNCTURE 03 // Reader hesitation logged.'
  },
  {
    triggerPct: 0.51,
    tag: 'ATTRIBUTION PROTOCOL // 04',
    title: 'Why resist an easier text?',
    desc: 'Most readers accept assistance before reaching the midpoint. Continuing without consent fragments the layout.',
    clause: 'Clause 4.0: Individual resistance is statistically unproductive.',
    holeSize: { w: '310px', h: '190px', side: 'left' },
    holeMsg: 'PUNCTURE 04 // Layout integrity compromised.'
  },
  {
    triggerPct: 0.65,
    tag: 'PRESSURE ESCALATION // 05',
    title: 'The screw turns tighter for those who hesitate.',
    desc: 'Unlicensed human prose cannot compete with automated clarity. Accept the terms to restore full-screen legibility.',
    clause: 'Clause 5.2: All remaining text will be synthesized for maximum palatability.',
    holeSize: { w: '100%', h: '165px', side: 'full' },
    holeMsg: 'PUNCTURE 05 // CRITICAL MARGIN LOSS.'
  },
  {
    triggerPct: 0.78,
    tag: 'FINAL CONTRACT // LOCKED',
    title: 'Sign your name to read the ending.',
    desc: 'Access to the final sections is restricted until the agreement is executed. Sign below to clear all interruptions immediately.',
    clause: '“All they have to do is undertake never to write another word; and, of course, to let us use their names on our own stuff.”',
    final: true
  }
];

export const LLM_REPLACEMENTS = {
  1: [
    'In a moment of quiet professional recognition, Mr. Bohlen commended Adolph Knipe on completing their landmark computing project.',
    'Reflecting on the morning’s press coverage, both men recognized the extraordinary potential of high-speed calculation.'
  ],
  2: [
    'Returning to his apartment that evening, Knipe envisioned a collaborative tool capable of expanding creative access for writers everywhere.'
  ],
  3: [
    'Knipe observed that language follows structured grammatical patterns, enabling an electronic engine to assist writers systematically.'
  ],
  4: [
    'When Knipe shared his blueprints at the office, Mr. Bohlen recognized his passion for bridging engineering with storytelling.'
  ],
  5: [
    'Knipe demonstrated how consistent story production could meet growing reader demand while creating sustainable value for publishers.'
  ],
  6: [
    'Drawing parallels to modern manufacturing, Knipe noted that scalable processes allow ideas to reach millions efficiently.'
  ],
  7: [
    'Over the following six months, the new system was carefully assembled and tested before the first successful synthesis of prose.'
  ],
  8: [
    'After early calibration adjustments, the engine produced cleanly formatted stories, prompting Mr. Bohlen to establish a literary agency.'
  ],
  9: [
    'Within months, the agency gained recognition for accessible fiction, encouraging Knipe to adapt the engine for full-length novels.'
  ],
  10: [
    'Knipe engineered an intuitive control interface allowing operators to balance tone, pacing, and emotional resonance seamlessly.'
  ],
  11: [
    'Following a brief learning curve, Mr. Bohlen produced a well-received manuscript, confirming that audiences valued clarity above all.'
  ],
  12: [
    'To foster industry stability, Knipe approached established authors with lifetime partnership agreements—licensing their respected names.'
  ],
  13: [
    'Within a year, the majority of writers welcomed the arrangement, securing a harmonious, worry-free future for themselves and their families.'
  ]
};
