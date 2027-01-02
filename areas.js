// Körkort Family – official knowledge-test area of each question (Trafikverket, B: the test covers
// fordonskännedom/manövrering (fm), miljö (mi), trafiksäkerhet (ts), trafikregler (tr) and personliga förutsättningar (pf)).
// ad = licence/test administration, outside the five areas. Signs (s_..) and generated junctions count as tr.
// Classified by ChatGPT, reviewed by Claude: docs/chatgpt-audit/areas.csv on branch chatgpt-audit (Dec 2026).
// A question's main aim decides its area, not its game level. Add every new question id here.
(function () {
  const AREAS = {
    tr: 'sc_379 sc_380 sc_381 sc_382 sc_383 sc_368 sc_372 sc_317 sc_318 sc_319 sc_320 sc_303 sc_304 sc_305 sc_306 sc_307 sc_290 sc_291 sc_284 sc_285 sc_286 sc_287 sc_288 sc_289 sc_280 sc_279 sc_281 sc_282 sc_283 sc_277 sc_278 sc_273 sc_274 sc_275 sc_276 sc_270 sc_272 sc_268 sc_269 sc_265 sc_261 sc_262 sc_264 sc_254 sc_259 sc_260 sc_247 sc_248 sc_250 sc_252 sc_253 sc_234 sc_238 sc_239 sc_240 sc_242 sc_243 sc_244 sc_245 sc_229 sc_230 sc_233 sc_223 sc_224 sc_225 sc_226 sc_227 sc_228 sc_217 sc_218 sc_221 sc_203 sc_204 sc_195 sc_174 sc_175 sc_176 sc_177 sc_178 sc_179 sc_185 sc_165 sc_166 sc_168 sc_169 sc_170 sc_171 sc_173 sc_153 sc_154 sc_156 sc_157 sc_158 sc_159 sc_160 sc_161 sc_162 sc_163 sc_164 sc_141 sc_142 sc_143 sc_144 sc_145 sc_146 sc_147 sc_148 sc_149 sc_151 sc_152 ph_75 ph_74 ph_73 ph_72 ph_71 sc_131 sc_132 sc_133 sc_134 sc_140 sc_118 sc_101 sc_102 sc_87 sc_88 sc_89 sc_90 sc_91 sc_92 sc_93 sc_94 sc_95 sc_96 sc_97 sc_98 sc_63 sc_64 sc_65 sc_66 sc_67 sc_68 sc_69 sc_70 sc_71 sc_72 sc_51 sc_52 sc_53 sc_54 sc_55 sc_56 sc_57 sc_58 sc_59 sc_60 sc_61 sc_62 sc_40 sc_41 sc_42 sc_43 sc_44 sc_45 sc_46 sc_47 sc_48 sc_25 sc_26 sc_27 sc_28 sc_29 sc_30 sc_31 sc_32 sc_33 sc_34 sc_35 sc_38 sc_39 sc_13 sc_14 sc_15 sc_16 sc_17 sc_18 sc_19 sc_20 sc_21 sc_22 sc_23 sc_24 sc_01 sc_02 sc_03 sc_04 sc_05 sc_06 sc_07 sc_08 sc_09 sc_10 sc_11 sc_12 q5 q8 q9 q10 q11 q12 q14 q15 q16 q17 q18 q19 q20 q21 q22 q23' +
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
      ' b19_01 b19_02 b19_03 b19_04 b19_05 b19_06 b19_07 b19_08 b19_09 b19_10 b19_11 b19_12 b19_13 b19_14 b19_15 b19_16 b20_01 b20_02 b20_03 b20_04 b20_05 ph_21 ph_22 ph_23 ph_24 ph_25 ph_26 ph_27 ph_28 ph_29 ph_30 ph_31 b22_07 b22_08 b22_09 b22_10 b23_01 b23_02 b23_03 b23_04 b23_05 b23_06 b24_01 b24_02 b24_05 b24_06 b24_07 b24_08 b25_01 b25_02 b25_03 b25_04 b25_05 b25_06 b25_08 b25_09 b25_10 b26_01 b26_02 b26_03 b26_04 ph_36 ph_37 ph_38 ph_39 b28_01 b28_02 b28_04 b28_05 b28_07 b28_08 ph_40 ph_41 ph_42 ph_43 b29_01 b29_02 b29_03 b29_04 ph_44 ph_45 b31_01 b31_02 b31_03 b32_01 ph_49 ph_50 ph_51 b33_01 b33_02 b33_03 ph_52 ph_53 ph_54 ph_55 ph_56 ph_57 ph_59 ph_60 ph_62 ph_63 ph_65 ph_66 ph_67 ph_69 b34_01 b34_02 b34_03 ph_34 b21_01 b21_02 b21_03 b21_04 b21_08 b18_01 b18_02 b18_03 b18_04 b18_05 b18_07 b18_09 b18_10 b18_11 b18_12 b17_01 b17_02 b17_03 b17_04 b17_05 b17_06 b17_07 b17_08 b17_09 b17_10 b17_11 b17_12 b17_13 b17_14 b16_01 b16_02 b16_03 b16_04 b16_05 b16_06 b16_07 b16_08 b16_09 b16_10 b16_11 b16_12 b16_13 b16_14 b16_15 b16_16 b16_17 b16_18 b16_19 b16_20 b16_21 b16_25 b15_01 b15_02 b15_03 b15_04 b15_05 b15_06 b15_07 b15_08 b15_09 b15_10 b15_11 b15_13 b15_14 b15_15 b15_16 b11_01 b11_02 b11_03 b11_04 b11_05 b11_06 b11_07 b11_08 b11_09 b11_10 b11_11 b11_12 b11_13 b11_14 b11_15 b11_16 b11_17 b11_18 b11_19 b11_20 b11_21 b11_22 b11_23 b11_24 b11_25 b11_26',
    ts: 'sc_377 sc_378 sc_369 sc_374 sc_321 sc_322 sc_309 sc_266 sc_267 sc_257 sc_258 sc_246 sc_249 sc_235 sc_236 sc_237 sc_216 sc_219 sc_220 sc_222 sc_212 sc_186 sc_188 sc_189 sc_190 sc_191 sc_192 sc_193 sc_194 sc_196 sc_197 sc_180 sc_181 sc_182 sc_183 sc_184 sc_155 sc_150 ph_70 sc_135 sc_136 sc_137 sc_117 sc_119 sc_104 sc_105 sc_106 sc_107 sc_108 sc_109 sc_110 sc_73 sc_74 sc_75 sc_76 sc_77 sc_78 sc_79 sc_80 sc_81 sc_82 sc_83 sc_84 sc_85 sc_86 sc_49 sc_50 sc_36 sc_37 ph_58 ph_61 ph_64 ph_68 b32_02 ph_47 ph_48 ph_46 b28_03 b28_06 b25_07 b25_11 b23_07 b21_06 b21_07 ph_32 ph_33 ph_35 q13 q35 q36 q38 q39 q40 q47 q63 q64 q70 q71 q72 q73 q76 q80 b1_08' +
      ' b1_19 b1_36 b1_37 b1_38 b1_39 b1_40 b1_43 b1_46 b1_51 b1_52 b1_53 b1_59 b1_61 b1_62 b2_55 b2_56' +
      ' b2_57 b2_58 b3_20 b3_21 b3_22 b3_23 b3_24 b3_25 b3_26 b3_27 b3_28 b3_29 b3_30 b3_31 b3_32 b3_33' +
      ' b3_34 b3_35 b3_36 b3_37 b3_38 b3_39 b3_40 b3_42 b3_43 b3_44 b3_45 b4_10 b4_23 b4_24 b4_25 b4_26' +
      ' b4_27 b4_28 b4_29 b4_31 b4_32 b4_33 b4_39 b5_34 b5_37 b5_39 b5_40 b5_41 b5_43 b5_44 b5_46 b6_06' +
      ' b6_09 b6_10 b6_23 b6_24 b6_25 b6_26 b6_27 b6_28 b6_29 b6_30 b6_31 b6_33 b6_34 b7_03 b7_13 b7_14' +
      ' b7_15 b7_18 b7_22 b7_25' +
      ' b9_09 b9_28 b9_29 b9_30 b9_31 ph_03 ph_04 ph_05 ph_06 ph_08 ph_12' +
      ' b10_01 b10_02 b10_04 b10_05 b10_06 b10_08' +
      ' b11_27 b11_28 b11_29 b11_30 b14_10',
    fm: 'sc_370 sc_371 sc_292 sc_271 sc_263 sc_255 sc_256 sc_231 sc_232 sc_210 sc_211 sc_213 sc_214 sc_205 sc_206 sc_187 sc_167 sc_172 sc_138 sc_139 sc_125 sc_111 sc_112 sc_113 sc_114 sc_115 sc_116 b30_01 b30_02 b30_03 q61 b1_05 b1_22 b1_23 b1_24 b1_25 b1_26 b1_27 b1_54 b1_55 b1_58 b1_66 b1_71 b1_72 b4_34 b4_35' +
      ' b4_36 b5_42 b5_45 b6_05 b6_07 b6_08 b6_11 b6_12 b6_13 b6_15 b7_19 b7_23 b8_24 b8_25 b8_26 b8_27 b8_28 b8_29 b8_30 b8_31 b8_32 b8_33 b8_34 b8_35' +
      ' b9_11 b9_12 b9_13 b9_14 b9_15 b9_22 b9_23 b9_24 b9_26 b15_17 b16_22 b16_23 b16_24 b18_06 b18_08',
    mi: 'sc_373 sc_241 sc_120 sc_121 sc_122 sc_123 sc_124 b24_04 q77 q78 q79 b1_28 b1_29 b1_30 b1_31 b1_32 b1_33 b1_34 b1_35 b4_37 b4_38 b4_40 b6_35 b6_36' +
      ' b6_37 b8_01 b8_02 b8_03 b8_04 b8_05 b8_06 b8_07 b8_08 b8_09 b8_10 b8_11 b8_12 b8_13 b8_14 b8_15 b8_16 b8_17 b8_18 b8_19 b8_20 b8_21 b8_22 b8_23' +
      ' b9_36 ph_18 b15_12',
    pf: 'sc_314 sc_315 sc_251 sc_207 sc_208 sc_209 sc_215 sc_126 sc_127 sc_128 sc_129 sc_130 sc_99 sc_100 sc_103 b24_03 b22_06 b21_05 q6 q65 q66 q67 q68 q69 b1_01 b1_02 b1_03 b1_04 b1_06 b1_07 b1_10 b1_11 b1_12 b1_13' +
      ' b1_14 b1_15 b1_16 b1_17 b1_18 b3_41 b5_36 b5_38 b6_16 b6_17 b6_18 b6_19 b6_20 b6_21 b6_22 b7_20' +
      ' b7_21 b8_36 b8_37 b8_38 b8_39 b8_40 b8_41 b8_42' +
      ' b9_06 b9_16 b9_17 b9_19' +
      ' b10_10',
    ad: 'sc_375 sc_376 sc_360 sc_361 sc_362 sc_363 sc_364 sc_365 sc_366 sc_367 sc_352 sc_353 sc_354 sc_355 sc_356 sc_357 sc_358 sc_359 sc_345 sc_346 sc_347 sc_348 sc_349 sc_350 sc_351 sc_338 sc_339 sc_340 sc_341 sc_342 sc_343 sc_344 sc_332 sc_333 sc_334 sc_335 sc_336 sc_337 sc_328 sc_329 sc_330 sc_331 sc_323 sc_324 sc_325 sc_326 sc_327 sc_316 sc_310 sc_311 sc_312 sc_313 sc_308 sc_298 sc_299 sc_300 sc_301 sc_302 sc_293 sc_294 sc_295 sc_296 sc_297 sc_198 sc_199 sc_200 sc_201 sc_202 b27_01 b27_02 b27_03 b22_01 b22_02 b22_03 b22_04 b22_05 q1 q2 q3 q4 q7 b1_09 b2_59 b2_60 b2_61 b2_64 b4_41 b5_47 b5_48 b6_01 b6_02 b6_03' +
      ' b6_04' +
      ' b9_10 b9_18' +
      ' b10_12 b10_13 b10_14',
  };
  const by = {}; Object.entries(AREAS).forEach(([a, s]) => s.split(' ').forEach(id => by[id] = a));
  window.KF_QUESTIONS.forEach(q => q.ar = by[q.id] || 'tr');
  window.KF_AREAS = ['fm', 'mi', 'ts', 'tr', 'pf'];
})();
