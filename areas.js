// Körkort Family – official knowledge-test area of each question (Trafikverket, B: the test covers
// fordonskännedom/manövrering (fm), miljö (mi), trafiksäkerhet (ts), trafikregler (tr) and personliga förutsättningar (pf)).
// ad = licence/test administration, outside the five areas. Signs (s_..) and generated junctions count as tr.
// Classified by ChatGPT, reviewed by Claude: docs/chatgpt-audit/areas.csv on branch chatgpt-audit (Dec 2026).
// A question's main aim decides its area, not its game level. Add every new question id here.
(function () {
  const AREAS = {
    tr: 'q5 q8 q9 q10 q11 q12 q14 q15 q16 q17 q18 q19 q20 q21 q22 q23' +
      ' q24 q25 q26 q27 q28 q29 q30 q31 q32 q33 q34 q37 q41 q42 q43 q44' +
      ' q45 q46 q48 q49 q50 q51 q52 q53 q54 q55 q56 q57 q58 q59 q60 q62' +
      ' q74 q75 b1_20 b1_21 b1_41 b1_42 b1_44 b1_45 b1_47 b1_48 b1_49 b1_50 b1_56 b1_57 b1_60 b1_63' +
      ' b1_64 b1_65 b1_67 b1_68 b1_69 b1_70 b1_73 b1_74 b1_75 b1_76 b1_77 b1_78 b1_79 b1_80 b2_01 b2_02' +
      ' b2_03 b2_04 b2_05 b2_06 b2_07 b2_08 b2_09 b2_10 b2_11 b2_12 b2_13 b2_14 b2_15 b2_16 b2_17 b2_18' +
      ' b2_19 b2_20 b2_21 b2_22 b2_23 b2_24 b2_25 b2_26 b2_27 b2_28 b2_29 b2_30 b2_31 b2_32 b2_33 b2_34' +
      ' b2_35 b2_36 b2_37 b2_38 b2_39 b2_40 b2_41 b2_42 b2_43 b2_44 b2_45 b2_46 b2_47 b2_48 b2_49 b2_50' +
      ' b2_51 b2_52 b2_53 b2_54 b2_62 b2_63 b2_65 b3_01 b3_02 b3_03 b3_04 b3_05 b3_06 b3_07 b3_08 b3_09' +
      ' b3_10 b3_11 b3_12 b3_13 b3_14 b3_15 b3_16 b3_17 b3_18 b3_19 b4_01 b4_02 b4_03 b4_04 b4_05 b4_06' +
      ' b4_07 b4_08 b4_09 b4_11 b4_12 b4_13 b4_14 b4_15 b4_16 b4_17 b4_18 b4_19 b4_20 b4_21 b4_22 b4_30' +
      ' b4_42 b5_01 b5_02 b5_03 b5_04 b5_05 b5_06 b5_07 b5_08 b5_09 b5_10 b5_11 b5_12 b5_13 b5_14 b5_15' +
      ' b5_16 b5_17 b5_18 b5_19 b5_20 b5_21 b5_22 b5_23 b5_24 b5_25 b5_26 b5_27 b5_28 b5_30 b5_31 b5_32' +
      ' b5_33 b5_35 b6_14 b6_32 b7_01 b7_02 b7_04 b7_05 b7_06 b7_07 b7_08 b7_09 b7_10 b7_11 b7_12 b7_16' +
      ' b7_17 b7_24' +
      ' b9_01 b9_02 b9_03 b9_04 b9_05 b9_07 b9_08 b9_20 b9_21 b9_25 b9_27 b9_32 b9_33 b9_34 b9_35 ph_01 ph_02 ph_07 ph_09 ph_10 ph_11 ph_13 ph_14 ph_15 ph_16 ph_17 ph_19 ph_20' +
      ' b10_03 b10_07 b10_09 b10_11' +
      ' b12_01 b12_02 b12_03 b12_04 b12_05 b12_06 b12_07 b12_08 b12_09 b12_10 b12_11 b12_12 b12_13 b12_14 b12_15 b12_16 b12_17 b12_18 b12_19 b12_20 b12_21 b12_22 b12_23 b12_24 b12_25' +
      ' b13_01 b13_02 b13_03 b13_04 b13_05 b13_06 b13_07 b13_08 b13_09 b13_10 b13_12 b13_14 b13_15 b13_16 b13_17 b13_18 b13_19' +
      ' b14_01 b14_02 b14_03 b14_04 b14_05 b14_06 b14_07 b14_08 b14_09 b14_11 b14_12 b14_13 b14_14 b14_15 b14_16 b14_17 b14_18 b14_19' +
      ' b15_01 b15_02 b15_03 b15_04 b15_05 b15_06 b15_07 b15_08 b15_09 b15_10 b15_11 b15_13 b15_14 b15_15 b15_16 b11_01 b11_02 b11_03 b11_04 b11_05 b11_06 b11_07 b11_08 b11_09 b11_10 b11_11 b11_12 b11_13 b11_14 b11_15 b11_16 b11_17 b11_18 b11_19 b11_20 b11_21 b11_22 b11_23 b11_24 b11_25 b11_26',
    ts: 'q13 q35 q36 q38 q39 q40 q47 q63 q64 q70 q71 q72 q73 q76 q80 b1_08' +
      ' b1_19 b1_36 b1_37 b1_38 b1_39 b1_40 b1_43 b1_46 b1_51 b1_52 b1_53 b1_59 b1_61 b1_62 b2_55 b2_56' +
      ' b2_57 b2_58 b3_20 b3_21 b3_22 b3_23 b3_24 b3_25 b3_26 b3_27 b3_28 b3_29 b3_30 b3_31 b3_32 b3_33' +
      ' b3_34 b3_35 b3_36 b3_37 b3_38 b3_39 b3_40 b3_42 b3_43 b3_44 b3_45 b4_10 b4_23 b4_24 b4_25 b4_26' +
      ' b4_27 b4_28 b4_29 b4_31 b4_32 b4_33 b4_39 b5_34 b5_37 b5_39 b5_40 b5_41 b5_43 b5_44 b5_46 b6_06' +
      ' b6_09 b6_10 b6_23 b6_24 b6_25 b6_26 b6_27 b6_28 b6_29 b6_30 b6_31 b6_33 b6_34 b7_03 b7_13 b7_14' +
      ' b7_15 b7_18 b7_22 b7_25' +
      ' b9_09 b9_28 b9_29 b9_30 b9_31 ph_03 ph_04 ph_05 ph_06 ph_08 ph_12' +
      ' b10_01 b10_02 b10_04 b10_05 b10_06 b10_08' +
      ' b11_27 b11_28 b11_29 b11_30 b14_10',
    fm: 'q61 b1_05 b1_22 b1_23 b1_24 b1_25 b1_26 b1_27 b1_54 b1_55 b1_58 b1_66 b1_71 b1_72 b4_34 b4_35' +
      ' b4_36 b5_42 b5_45 b6_05 b6_07 b6_08 b6_11 b6_12 b6_13 b6_15 b7_19 b7_23 b8_24 b8_25 b8_26 b8_27 b8_28 b8_29 b8_30 b8_31 b8_32 b8_33 b8_34 b8_35' +
      ' b9_11 b9_12 b9_13 b9_14 b9_15 b9_22 b9_23 b9_24 b9_26 b15_17',
    mi: 'q77 q78 q79 b1_28 b1_29 b1_30 b1_31 b1_32 b1_33 b1_34 b1_35 b4_37 b4_38 b4_40 b6_35 b6_36' +
      ' b6_37 b8_01 b8_02 b8_03 b8_04 b8_05 b8_06 b8_07 b8_08 b8_09 b8_10 b8_11 b8_12 b8_13 b8_14 b8_15 b8_16 b8_17 b8_18 b8_19 b8_20 b8_21 b8_22 b8_23' +
      ' b9_36 ph_18 b15_12',
    pf: 'q6 q65 q66 q67 q68 q69 b1_01 b1_02 b1_03 b1_04 b1_06 b1_07 b1_10 b1_11 b1_12 b1_13' +
      ' b1_14 b1_15 b1_16 b1_17 b1_18 b3_41 b5_36 b5_38 b6_16 b6_17 b6_18 b6_19 b6_20 b6_21 b6_22 b7_20' +
      ' b7_21 b8_36 b8_37 b8_38 b8_39 b8_40 b8_41 b8_42' +
      ' b9_06 b9_16 b9_17 b9_19' +
      ' b10_10',
    ad: 'q1 q2 q3 q4 q7 b1_09 b2_59 b2_60 b2_61 b2_64 b4_41 b5_47 b5_48 b6_01 b6_02 b6_03' +
      ' b6_04' +
      ' b9_10 b9_18' +
      ' b10_12 b10_13 b10_14',
  };
  const by = {}; Object.entries(AREAS).forEach(([a, s]) => s.split(' ').forEach(id => by[id] = a));
  window.KF_QUESTIONS.forEach(q => q.ar = by[q.id] || 'tr');
  window.KF_AREAS = ['fm', 'mi', 'ts', 'tr', 'pf'];
})();
