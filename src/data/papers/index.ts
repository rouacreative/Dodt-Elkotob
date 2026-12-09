import type { ModelPaper } from '../types';
import { PAPER_HEADERS } from './examInfo';

import { paper as p0, images as i0 } from './eng-sec3-m1';
import { paper as p1, images as i1 } from './eng-sec3-m2';
import { paper as p2, images as i2 } from './chem-sec3-m1';
import { paper as p3, images as i3 } from './chem-sec3-m2';
import { paper as p4, images as i4 } from './chem-sec3-m3';
import { paper as p5, images as i5 } from './ar-sec3-m1';
import { paper as p6, images as i6 } from './ar-sec3-m2';
import { paper as p7, images as i7 } from './geo-sec3-m1';
import { paper as p8, images as i8 } from './geo-sec3-m2';
import { paper as p9, images as i9 } from './hist-sec3-m2';
import { paper as p10, images as i10 } from './fr-sec3-m1';
import { paper as p11, images as i11 } from './puremath-sec3-m1';
import { paper as p12, images as i12 } from './puremath-sec3-m2';
import { paper as p13, images as i13 } from './applied-sec3-m2';
import { paper as p14, images as i14 } from './statistics-sec3-m2';
import { paper as p15, images as i15 } from './statistics-sec3-m1';
import { paper as p16, images as i16 } from './statistics-sec3-en2';
import { paper as p17, images as i17 } from './physics-sec3-m1';
import { paper as p18, images as i18 } from './physics-sec3-m2';
import { paper as p19, images as i19 } from './physics-sec3-m3';
import { paper as p20, images as i20 } from './physics-sec3-m4';
import { paper as p21 } from './phy-sec3-model-1';
import { paper as p22 } from './phy-sec3-model-2';
import { paper as p23 } from './chem-sec3-model-1';
import { paper as p24 } from './chem-sec3-model-2';
import { paper as p25 } from './bio-sec3-model-1';
import { paper as p26 } from './bio-sec3-model-2';
import { paper as p27 } from './puremath-sec3-model-1';
import { paper as p28 } from './puremath-sec3-model-2';
import { paper as p29 } from './applied-sec3-model-1';
import { paper as p30 } from './applied-sec3-model-2';
import { paper as p31 } from './statistics-sec3-model-1';
import { paper as p32 } from './statistics-sec3-model-2';
import { paper as p33 } from './arabic-sec3-model-1';
import { paper as p34 } from './arabic-sec3-model-2';
import { paper as p35 } from './eng-sec3-model-1';
import { paper as p36 } from './eng-sec3-model-2';
import { paper as p37 } from './french-sec3-m1';
import { paper as p38 } from './french-sec3-m2';
import { paper as p39 } from './geo-sec3-model-1';
import { paper as p40 } from './bio-sec3-m1';
import { paper as p41 } from './bio-sec3-m2';
import { paper as p42 } from './geo-sec3-model-2';
import { paper as p43 } from './puremath-sec3-en1';
import { paper as p44 } from './puremath-sec3-en2';
import { paper as p45 } from './his-sec3-model-1';
import { paper as p46 } from './his-sec3-model-2';
import { paper as p47 } from './psy-sec3-model-1';
import { paper as p48 } from './psy-sec3-model-2';
import { paper as p49 } from './ict-sec3-model-1';
import { paper as p50 } from './ict-sec3-model-2';
import { paper as p51 } from './statistics-sec3-ar1';
import { paper as p52 } from './his-sec3-model-3';
import { paper as p53 } from './bio-sec3-ar1';
import { paper as p54 } from './nat-sec3-model-1';
import { paper as p55 } from './nat-sec3-model-2';
import { paper as p56 } from './en2-sec3-model-1';
import { paper as p57 } from './en2-sec3-model-2';
import { paper as p58 } from './bio-sec3-ar2';
import { paper as p59 } from './fr2-sec3-m1';
import { paper as p60 } from './fr2-sec3-m2';
import { paper as p61 } from './de-sec3-m1';
import { paper as p62 } from './de-sec3-m2';
import { paper as p64 } from './es-sec3-m1';
import { paper as p65 } from './es-sec3-m2';
import { paper as p66 } from './it-sec3-m1';
import { paper as p67 } from './it-sec3-m2';
import { paper as p63 } from './chem-sec3-ar1';
import { paper as p68 } from './his-sec3-model-4';
import { paper as p69 } from './isl-sec3-m1';
import { paper as p70 } from './isl-sec3-m2';
import { paper as p71 } from './chem-sec3-ar2';
import { paper as p72 } from './statistics-sec3-ar2';
import { paper as p73 } from './prep-3-combined-m1';
import { paper as p74 } from './prep-3-combined-m2';
import { paper as p75 } from './primary-6-combined-m1';
import { paper as p76 } from './primary-6-combined-m2';
import { paper as p77 } from './prep-3-arabic-spec-1';
import { paper as p78 } from './prep-3-social-spec-1';
import { paper as p79 } from './prep-3-english-spec-1';
import { paper as p80 } from './prep-3-french2-spec-1';
import { paper as p81 } from './prep-3-islamic-spec-1';
import { paper as p82 } from './prep-3-math-spec-1';
import { paper as p83 } from './prep-3-science-spec-1';
import { paper as p84 } from './prep-3-art-education-spec-1';
import { paper as p85 } from './prep-3-industry-skills-spec-1';
import { paper as p86 } from './prep-3-computer-spec-1';
import { paper as p87 } from './prep-3-french-1-spec-1';
import { paper as p88 } from './prep-3-german-1-spec-1';
import { paper as p89 } from './prep-3-german-2-spec-1';
import { paper as p90 } from './prep-3-italian-spec-1';
import { paper as p91 } from './prep-3-spanish-spec-1';
import { paper as p92 } from './prep-3-chinese-spec-1';
import { paper as p93 } from './sec-2-english-spec-1';
import { paper as p94 } from './sec-2-english-2-spec-1';
import { paper as p95 } from './sec-3-pure-math-spec-1';
import { paper as p96 } from './sec-2-italian-spec-1';
import { paper as p97 } from './sec-3-applied-math-spec-1';
import { paper as p98 } from './sec-2-french-1-spec-1';
import { paper as p99 } from './sec-3-biology-spec-1';
import { paper as p100 } from './sec-3-arabic-spec-1';
import { paper as p101 } from './sec-3-chemistry-spec-1';
import { paper as p102 } from './sec-3-geography-spec-1';
import { paper as p103 } from './sec-3-history-spec-1';
import { paper as p104 } from './sec-2-german-2-spec-1';
import { paper as p105 } from './sec-3-statistics-spec-1';
import { paper as p106 } from './sec-3-physics-spec-1';
import { paper as p107 } from './sec-2-french-2-spec-1';
import { paper as p108 } from './sec-2-applied-math-spec-1';
import { paper as p109 } from './sec-2-arabic-spec-1';
import { paper as p110 } from './sec-2-christian-education-spec-1';
import { paper as p111 } from './sec-2-citizenship-spec-1';
import { paper as p112 } from './sec-2-geography-spec-1';
import { paper as p113 } from './sec-2-history-spec-1';
import { paper as p114 } from './sec-2-islamic-education-spec-1';
import { paper as p115 } from './sec-2-physics-spec-1';
import { paper as p116 } from './sec-2-psychology-spec-1';
import { paper as p117 } from './sec-2-pure-math-spec-1';
import { paper as p118 } from './sec-1-arabic-spec-1';
import { paper as p119 } from './sec-1-christian-education-spec-1';
import { paper as p120 } from './sec-1-history-spec-1';
import { paper as p121 } from './sec-1-islamic-education-spec-1';
import { paper as p122 } from './sec-1-programming-ai-spec-1';
import { paper as p123 } from './sec-1-pure-math-spec-1';
import { paper as p124 } from './sec-1-philosophy-logic-spec-1';
import { paper as p125 } from './sec-2-philosophy-logic-book-index-1';
import { paper as p126 } from './prep-2--agricultural-skills--spec-paper-1';
import { paper as p127 } from './prep-2--art-education--spec-paper-1';
import { paper as p128 } from './prep-2--christian-education--spec-paper-1';
import { paper as p129 } from './prep-2--family-management--spec-paper-1';
import { paper as p130 } from './prep-2--ict--spec-paper-1';
import { paper as p131 } from './prep-2--industry-skills--spec-paper-1';
import { paper as p132 } from './prep-2--islamic-education--spec-paper-1';
import { paper as p133 } from './prep-2--math--spec-paper-1';
import { paper as p134 } from './prep-2--music--spec-paper-1';
import { paper as p135 } from './prep-2--science--spec-paper-1';
import { paper as p136 } from './prep-2--social-studies--spec-paper-1';

import { paper as p137 } from './prep-1--agricultural-skills--spec-paper-1';
import { paper as p138 } from './prep-1--art-education--spec-paper-1';
import { paper as p139 } from './prep-1--christian-education--spec-paper-1';
import { paper as p140 } from './prep-1--family-management--spec-paper-1';
import { paper as p141 } from './prep-1--ict--spec-paper-1';
import { paper as p142 } from './prep-1--industry-skills--spec-paper-1';
import { paper as p143 } from './prep-1--islamic-education--spec-paper-1';
import { paper as p144 } from './prep-1--pure-math--spec-paper-1';
import { paper as p145 } from './prep-1--music--spec-paper-1';
import { paper as p146 } from './prep-1--science--spec-paper-1';
import { paper as p147 } from './prep-1--social-studies--spec-paper-1';

import { paper as p149 } from './sec-1--english-2--spec-paper-1';
import { paper as p150 } from './sec-1--french-1--spec-paper-1';
import { paper as p151 } from './sec-1--french-2--spec-paper-1';
import { paper as p152 } from './sec-1--italian--spec-paper-1';

import { paper as p153 } from './sec-1--english--spec-paper-1';
import { paper as p154 } from './sec-1--spanish--spec-paper-1';

import { paper as p155 } from './primary-6--science--spec-paper-1';

import { paper as p156 } from './sec-1--german-2--spec-paper-1';

import { paper as p157 } from './primary-6--social-studies--spec-paper-1';
import { paper as p158 } from './primary-6--math--spec-paper-1';
import { paper as p159 } from './primary-6--islamic-education--spec-paper-1';
import { paper as p160 } from './primary-6--christian-education--spec-paper-1';

import { paper as p161 } from './sec-2--spanish-2--spec-paper-1';

import { paper as p162 } from './prep-2--italian--spec-paper-1';

import { paper as p163 } from './prep-2--english--spec-paper-1';

import { paper as p164 } from './prep-1--english--spec-paper-1';
import { paper as p165 } from './primary-6--english--spec-paper-1';
import { paper as p166 } from './primary-5--english--spec-paper-1';
import { paper as p167 } from './primary-5--science--spec-paper-1';
import { paper as p168 } from './primary-5--social-studies--spec-paper-1';
import { paper as p169 } from './primary-5--math--spec-paper-1';
import { paper as p170 } from './primary-5--islamic-education--spec-paper-1';
import { paper as p171 } from './primary-5--christian-education--spec-paper-1';
import { paper as p172 } from './primary-4--english--spec-paper-1';
import { paper as p175, images as i175 } from './primary-3--english--spec-paper-1';
import { paper as p176, images as i176 } from './primary-2--english--spec-paper-1';
import { paper as p177 } from './primary-4--science--spec-paper-1';
import { paper as p178 } from './primary-4--social-studies--spec-paper-1';
import { paper as p179 } from './primary-4--math--spec-paper-1';
import { paper as p180 } from './primary-4--islamic-education--spec-paper-1';
import { paper as p181 } from './primary-4--christian-education--spec-paper-1';
import { paper as p182 } from './primary-3--math--spec-paper-1';
import { paper as p183 } from './primary-3--islamic-education--spec-paper-1';
import { paper as p184 } from './primary-3--christian-education--spec-paper-1';
import { paper as p185 } from './primary-2--math--spec-paper-1';
import { paper as p186, images as i186 } from './primary-1--english--spec-paper-1';
import { paper as p187 } from './primary-1--math--spec-paper-1';
import { paper as p188 } from './prep-3--english--spec-paper-1';
import { paper as p189 } from './prep-3--industry-skills--spec-paper-1';
import { paper as p190 } from './prep-3--islamic-religion--spec-paper-1';
import { paper as p206 } from './sec-3--applied-math--spec-paper-1';
import { paper as p217 } from './sec-3--chemistry--spec-paper-1';
import { paper as p218 } from './sec-3--history--spec-paper-2';
import { paper as p219 } from './sec-3--statistics--spec-paper-1';
import { paper as p222 } from './prep-3--christian-religion--spec-paper-1';
import { paper as p223 } from './primary-4--arabic--spec-paper-1';
import { paper as p224 } from './sec-2--chemistry--spec-paper-1';
import { paper as p225 } from './sec-1--integrated-science--spec-paper-1';
import { paper as p226 } from './sec-2--general-math--spec-paper-1';
import { paper as p228 } from './prep-3--german--spec-paper-1';
import { paper as p231 } from './prep-2--arabic--spec-paper-1';
import { paper as p232 } from './primary-5--arabic--spec-paper-1';
import { paper as p233 } from './prep-1--arabic--spec-paper-1';
import { paper as p234 } from './primary-6--arabic--spec-paper-1';
import { paper as p235 } from './primary-6--ict--spec-paper-1';
import { paper as p236 } from './primary-5--ict--spec-paper-1';
import { paper as p237 } from './primary-4--ict--spec-paper-1';
import { paper as p238 } from './sec-2--geography--spec-paper-1';
import { paper as p239 } from './prep-2--french-1--spec-paper-1';
import { paper as p240 } from './prep-2--french-2--spec-paper-1';
import { paper as p241 } from './prep-2--german-2--spec-paper-1';
import { paper as p242 } from './prep-2--spanish-2--spec-paper-1';
import { paper as p243 } from './sec-3--pure-math--spec-paper-2';
import { paper as p244 } from './sec-3--arabic--spec-paper-2';
import { paper as p245 } from './sec-3--french-1--official-model-2';
import { paper as p246 } from './sec-3--applied-math--spec-paper-2';
import { paper as p247 } from './sec-3--english-1--official-model-1';
import { paper as p248 } from './sec-3--english-1--official-model-2';
import { paper as p249 } from './sec-3--physics--spec-paper-2';
import { paper as p250 } from './sec-3--german-2--official-model-1';
import { paper as p251 } from './sec-3--german-2--official-model-2';
import { paper as p252 } from './sec-3--chemistry--spec-paper-2';
import { paper as p253 } from './sec-3--french-1--official-model-1';
import { paper as p254 } from './sec-3--biology--spec-paper-2';
import { paper as p255 } from './sec-3--statistics--spec-paper-2';
import { paper as p256 } from './sec-3--history--spec-paper-1';
import { paper as p221, images as i221 } from './primary-1--arabic--spec-paper-1';

import { paper as p374 } from './prep-1--agricultural-skills--spec-paper-2';
import { paper as p375 } from './prep-1--agricultural-skills--spec-paper-3';
import { paper as p376 } from './prep-1--arabic--spec-paper-2';
import { paper as p377 } from './prep-1--arabic--spec-paper-3';
import { paper as p378 } from './prep-1--art-education--spec-paper-2';
import { paper as p379 } from './prep-1--art-education--spec-paper-3';
import { paper as p380 } from './prep-1--christian-education--spec-paper-2';
import { paper as p381 } from './prep-1--christian-education--spec-paper-3';
import { paper as p382 } from './prep-1--english--spec-paper-2';
import { paper as p383 } from './prep-1--english--spec-paper-3';
import { paper as p384 } from './prep-1--family-management--spec-paper-2';
import { paper as p385 } from './prep-1--family-management--spec-paper-3';
import { paper as p386 } from './prep-1--ict--spec-paper-2';
import { paper as p387 } from './prep-1--ict--spec-paper-3';
import { paper as p388 } from './prep-1--islamic-education--spec-paper-2';
import { paper as p389 } from './prep-1--islamic-education--spec-paper-3';
import { paper as p390 } from './prep-1--music--spec-paper-2';
import { paper as p391 } from './prep-1--music--spec-paper-3';
import { paper as p392 } from './prep-1--pure-math--spec-paper-2';
import { paper as p393 } from './prep-1--pure-math--spec-paper-3';
import { paper as p394 } from './prep-1--science--spec-paper-2';
import { paper as p395 } from './prep-1--science--spec-paper-3';
import { paper as p396 } from './prep-1--social-studies--spec-paper-2';
import { paper as p397 } from './prep-1--social-studies--spec-paper-3';
import { paper as p398 } from './prep-3--arabic--spec-paper-1';
import { paper as p399 } from './prep-3--art-education--spec-paper-1';
import { paper as p400 } from './sec-2--english--spec-paper-2';
import { paper as p401 } from './sec-2--english-2--spec-paper-2';
import { paper as p402 } from './sec-2--french-1--spec-paper-2';
import { paper as p403 } from './sec-2--french-2--spec-paper-2';
import { paper as p404 } from './sec-2--german-2--spec-paper-1';
import { paper as p405 } from './sec-2--german-2--spec-paper-2';

const RAW: ModelPaper[] = [
    p0,
    p1,
    p2,
    p3,
    p4,
    p5,
    p6,
    p7,
    p8,
    p9,
    p10,
    p11,
    p12,
    p13,
    p14,
    p15,
    p16,
    p17,
    p18,
    p19,
    p20,
    p21,
    p22,
    p23,
    p24,
    p25,
    p26,
    p27,
    p28,
    p29,
    p30,
    p31,
    p32,
    p33,
    p34,
    p35,
    p36,
    p37,
    p38,
    p39,
    p40,
    p41,
    p42,
    p43,
    p44,
    p45,
    p46,
    p47,
    p48,
    p49,
    p50,
    p51,
    p52,
    p53,
    p54,
    p55,
    p56,
    p57,
    p58,
    p59,
    p60,
    p61,
    p62,
    p63,
    p64,
    p65,
    p66,
    p68,
    p67,
    p69,
    p70,
    p71,
    p72,
    p73,
    p74,
    p75,
    p76,
    p77,
    p78,
    p79,
    p80,
    p81,
    p82,
    p83,
    p84,
    p85,
    p86,
    p87,
    p88,
    p89,
    p90,
    p91,
    p92,
    p93,
    p94,
    p95,
    p96,
    p97,
    p98,
    p99,
    p100,
    p101,
    p102,
    p103,
    p104,
    p105,
    p106,
    p107,
    p108,
    p109,
    p110,
    p111,
    p112,
    p113,
    p114,
    p115,
    p116,
    p117,
    p118,
    p119,
    p120,
    p121,
    p122,
    p123,
    p124,
    p125,
    p126,
    p127,
    p128,
    p129,
    p130,
    p131,
    p132,
    p133,
    p134,
    p135,
    p136,
    p137,
    p138,
    p139,
    p140,
    p141,
    p142,
    p143,
    p144,
    p145,
    p146,
    p147,
    p149,
    p150,
    p151,
    p152,
    p153,
    p154,
    p155,
    p156,
    p157,
    p158,
    p159,
    p160,
    p161,
    p162,
    p163,
    p164,
    p165,
    p166,
    p167,
    p168,
    p169,
    p170,
    p171,
    p172,
    p175,
    p176,
    p177,
    p178,
    p179,
    p180,
    p181,
    p182,
    p183,
    p184,
    p185,
    p186,
    p187,
    p188,
    p189,
    p190,
    p206,
    p217,
    p218,
    p219,
    p231,
    p232,
    p233,
    p234,
    p235,
    p236,
    p237,
    p238,
    p239,
    p240,
    p241,
    p242,
    p243,
    p244,
    p245,
    p246,
    p247,
    p248,
    p249,
    p250,
    p251,
    p252,
    p253,
    p254,
    p255,
    p256,
    p228,
    p226,
    p225,
    p224,
    p223,
    p222,
    p221,
    p257,
    p258,
    p259,
    p260,
    p261,
    p262,
    p263,
    p264,
    p265,
    p300,
    p301,
    p302,
    p303,
    p304,
    p305,
    p306,
    p307,
    p320,
    p330,
    p340,
    p341,
    p342,
    p360,
    p361,
    p362,
    p370,
    p371,
    p372,
    p373,
    p374,
    p375,
    p376,
    p377,
    p378,
    p379,
    p380,
    p381,
    p382,
    p383,
    p384,
    p385,
    p386,
    p387,
    p388,
    p389,
    p390,
    p391,
    p392,
    p393,
    p394,
    p395,
    p396,
    p397,
    p398,
    p399,
    p400,
    p401,
    p402,
    p403,
    p404,
    p405,
    p406,
    p407,
    p408,
    p409,
    p410,
    p411,
    p412,
    p413,
    p414,
    p415,
    p416,
    p417,
    p418,
    p419,
    p420,
    p421,
    p422,
    p423,
    p424,
    p425,
    p426,
    p427,
    p428,
    p429,
    p430,
    p431,
    p432,
    p433,
    p434,
    p435,
    p436,
    p437,
    p438,
    p439,
    p440,
    p441,
    p442,
    p443,
    p444,
    p445,
    p446,
    p447,
    p448,
    p449,
    p450,
    p451,
    p452,
    p453,
    p454,
    p455,
    p456,
    p457,
    p458,
    p459,
    p460,
    p461,
    p462,
    p463,
    p464,
    p465,
    p466,
    p467,
    p468,
    p469,
    p470,
    p471,
    p472,
    p473,
    p474,
    p475,
    p476,
    p477,
    p478,
    p479,
    p480,
    p481,
    p482,
    p483,
    p484,
    p485,
    p486,
    p487,
    p488,
    p489,
    p490,
    p491,
    p492,
    p493,
    p494,
    p495,
    p496,
    p497,
    p498,
    p499,
    p500,
    p501,
    p502,
    p503,
    p504,
    p505,
    p506,
    p507,
    p508,
    p509,
    p510,
    p511,
    p512,
    p513,
    p514,
    p515,
    p516,
    p517,
    p518,
    p519,
    p520,
    p521,
    p522,
    p523,
    p524,
    p525,
    p526,
    p527,
    p528,
    p529,
    p530,
    p531,
    p532,
    p533,
    p534,
    p535,
    p536,
    p537,
    p538,
    p539,
    p540,
    p541,
    p542,
    p543,
    p544,
    p545,
    p546,
    p547,
    p548,
    p549,
    p550,
    p551,
    p552,
    p553,
    p554,
    p555,
    p556,
    p557,
    p558,
    p559,
    p560,
];

import { paper as p257 } from './prep-3--arabic--spec-paper-2';
import { paper as p258 } from './prep-3--christian-religion--spec-paper-2';
import { paper as p259 } from './prep-3--english--spec-paper-2';
import { paper as p260 } from './prep-3--french-1--spec-paper-2';
import { paper as p261 } from './prep-3--french-2--spec-paper-2';
import { paper as p262 } from './prep-3--islamic-religion--spec-paper-2';
import { paper as p263 } from './prep-3--math--spec-paper-2';
import { paper as p264 } from './prep-3--science--spec-paper-2';
import { paper as p265 } from './prep-3--social-studies--spec-paper-2';
import { paper as p300, images as i300 } from './prep-3--english-2--spec-paper-1';
import { paper as p301, images as i301 } from './prep-3--english-2--spec-paper-2';
import { paper as p302 } from './prep-2--english--spec-paper-2';
import { paper as p303 } from './prep-2--french-1--spec-paper-2';
import { paper as p304 } from './prep-2--french-2--spec-paper-2';
import { paper as p305 } from './prep-2--german-2--spec-paper-2';
import { paper as p306 } from './prep-2--italian--spec-paper-2';
import { paper as p307 } from './prep-2--spanish-2--spec-paper-2';
import { paper as p320 } from './prep-3--industry-skills--spec-paper-2';
import { paper as p330 } from './sec-2--arabic--spec-paper-2';
import { paper as p340 } from './sec-2--general-math--spec-paper-2';
import { paper as p341 } from './sec-2--pure-math--spec-paper-2';
import { paper as p342 } from './sec-2--applied-math--spec-paper-2';
import { paper as p360 } from './sec-2--history--spec-paper-2';
import { paper as p361 } from './sec-2--islamic-education--spec-paper-2';
import { paper as p362 } from './sec-2--christian-education--spec-paper-2';
import { paper as p370 } from './sec-2--geography--spec-paper-2';
import { paper as p371 } from './sec-2--psychology--spec-paper-2';
import { paper as p372 } from './sec-2--physics--spec-paper-2';
import { paper as p373 } from './sec-2--chemistry--spec-paper-2';
import { paper as p406 } from './sec-1--arabic--spec-paper-2';
import { paper as p407 } from './sec-1--islamic-education--spec-paper-2';
import { paper as p408 } from './sec-1--christian-education--spec-paper-2';
import { paper as p409 } from './sec-1--pure-math--spec-paper-2';
import { paper as p410 } from './sec-1--history--spec-paper-2';
import { paper as p411 } from './sec-1--integrated-science--spec-paper-2';
import { paper as p412 } from './sec-1--philosophy-logic--spec-paper-2';
import { paper as p413 } from './prep-2--agricultural-skills--spec-paper-2';
import { paper as p414 } from './prep-2--arabic--spec-paper-2';
import { paper as p415 } from './prep-2--art-education--spec-paper-2';
import { paper as p416 } from './prep-2--christian-education--spec-paper-2';
import { paper as p417 } from './prep-2--family-management--spec-paper-2';
import { paper as p418 } from './prep-2--ict--spec-paper-2';
import { paper as p419 } from './prep-2--islamic-education--spec-paper-2';
import { paper as p420 } from './prep-2--math--spec-paper-2';
import { paper as p421 } from './prep-2--music--spec-paper-2';
import { paper as p422 } from './prep-2--science--spec-paper-2';
import { paper as p423 } from './prep-2--social-studies--spec-paper-2';
import { paper as p424 } from './prep-3--agricultural-skills--spec-paper-1';
import { paper as p425 } from './prep-3--agricultural-skills--spec-paper-2';
import { paper as p426 } from './prep-3--agricultural-skills--spec-paper-3';
import { paper as p427 } from './prep-3--arabic--spec-paper-3';
import { paper as p428 } from './prep-3--art-education--spec-paper-2';
import { paper as p429 } from './prep-3--art-education--spec-paper-3';
import { paper as p430 } from './prep-3--christian-religion--spec-paper-3';
import { paper as p431 } from './prep-3--english--spec-paper-3';
import { paper as p432 } from './prep-3--family-management--spec-paper-1';
import { paper as p433 } from './prep-3--family-management--spec-paper-2';
import { paper as p434 } from './prep-3--family-management--spec-paper-3';
import { paper as p435 } from './prep-3--ict--spec-paper-1';
import { paper as p436 } from './prep-3--ict--spec-paper-2';
import { paper as p437 } from './prep-3--ict--spec-paper-3';
import { paper as p438 } from './prep-3--industry-skills--spec-paper-3';
import { paper as p439 } from './prep-3--islamic-religion--spec-paper-3';
import { paper as p440 } from './prep-3--math--spec-paper-3';
import { paper as p441 } from './prep-3--music--spec-paper-1';
import { paper as p442 } from './prep-3--music--spec-paper-2';
import { paper as p443 } from './prep-3--music--spec-paper-3';
import { paper as p444 } from './prep-3--science--spec-paper-3';
import { paper as p445 } from './prep-3--social-studies--spec-paper-3';
import { paper as p446 } from './sec-1--english--spec-paper-2';
import { paper as p447 } from './sec-1--english--spec-paper-3';
import { paper as p448 } from './sec-1--english-2--spec-paper-2';
import { paper as p449 } from './sec-1--english-2--spec-paper-3';
import { paper as p450 } from './sec-1--french-1--spec-paper-2';
import { paper as p451 } from './sec-1--french-1--spec-paper-3';
import { paper as p452 } from './sec-1--french-2--spec-paper-2';
import { paper as p453 } from './sec-1--french-2--spec-paper-3';
import { paper as p454 } from './sec-1--german-2--spec-paper-2';
import { paper as p455 } from './sec-1--german-2--spec-paper-3';
import { paper as p456 } from './sec-1--italian--spec-paper-2';
import { paper as p457 } from './sec-1--italian--spec-paper-3';
import { paper as p458 } from './sec-1--spanish--spec-paper-2';
import { paper as p459 } from './sec-1--spanish--spec-paper-3';
import { paper as p460 } from './sec-2--english--spec-paper-3';
import { paper as p461 } from './sec-2--english-2--spec-paper-3';
import { paper as p462 } from './sec-2--french-1--spec-paper-3';
import { paper as p463 } from './sec-2--french-2--spec-paper-3';
import { paper as p464 } from './sec-2--german-2--spec-paper-3';
import { paper as p465 } from './sec-2--italian--spec-paper-2';
import { paper as p466 } from './sec-2--italian--spec-paper-3';
import { paper as p467 } from './sec-2--spanish-2--spec-paper-2';
import { paper as p468 } from './sec-2--spanish-2--spec-paper-3';
import { paper as p469 } from './sec-1--programming-ai--spec-paper-2';
import { paper as p470 } from './prep-3--spanish-2--spec-paper-1';
import { paper as p471 } from './prep-3--german-2--spec-paper-2';
import { paper as p472 } from './prep-3--italian--spec-paper-2';
import { paper as p473 } from './prep-3--spanish-2--spec-paper-2';
import { paper as p474 } from './prep-2--ict--spec-paper-3';
import { paper as p475 } from './prep-2--islamic-education--spec-paper-3';
import { paper as p476 } from './prep-2--christian-education--spec-paper-3';
import { paper as p477 } from './prep-1--german-2--spec-paper-1';
import { paper as p478 } from './prep-1--italian--spec-paper-1';
import { paper as p479 } from './prep-1--spanish-2--spec-paper-1';
import { paper as p480 } from './prep-1--german-2--spec-paper-2';
import { paper as p481 } from './prep-1--italian--spec-paper-2';
import { paper as p482 } from './prep-1--spanish-2--spec-paper-2';
import { paper as p483 } from './prep-2--science--spec-paper-3';
import { paper as p484 } from './prep-2--social-studies--spec-paper-3';
import { paper as p485 } from './prep-2--math--spec-paper-3';
import { paper as p486 } from './prep-2--agricultural-skills--spec-paper-3';
import { paper as p487 } from './prep-1--french-2--spec-paper-1';
import { paper as p488 } from './prep-2--art-education--spec-paper-3';
import { paper as p489 } from './prep-2--family-management--spec-paper-3';
import { paper as p490 } from './prep-2--music--spec-paper-3';
import { paper as p491 } from './prep-2--arabic--spec-paper-3';
import { paper as p492 } from './prep-1--french-2--spec-paper-2';
import { paper as p493 } from './prep-1--french-1--spec-paper-1';
import { paper as p494 } from './prep-1--french-1--spec-paper-2';
import { paper as p495 } from './prep-2--industry-skills--spec-paper-2';
import { paper as p496 } from './prep-2--industry-skills--spec-paper-3';
import { paper as p497 } from './prep-1--industry-skills--spec-paper-2';
import { paper as p498 } from './prep-1--industry-skills--spec-paper-3';
import { paper as p499 } from './sec-1--christian-education--spec-paper-3';
import { paper as p500 } from './sec-1--philosophy-logic--spec-paper-3';
import { paper as p501 } from './sec-1--integrated-science--spec-paper-3';
import { paper as p502 } from './sec-1--pure-math--spec-paper-3';
import { paper as p503 } from './sec-1--history--spec-paper-3';
import { paper as p504 } from './sec-1--islamic-education--spec-paper-3';
import { paper as p505 } from './sec-1--arabic--spec-paper-3';
import { paper as p506 } from './sec-1--programming-ai--spec-paper-3';
import { paper as p507 } from './sec-2--applied-math--spec-paper-3';
import { paper as p508 } from './sec-2--chemistry--spec-paper-3';
import { paper as p509 } from './sec-2--physics--spec-paper-3';
import { paper as p510 } from './sec-2--pure-math--spec-paper-3';
import { paper as p511 } from './sec-2--arabic--spec-paper-3';
import { paper as p512 } from './sec-2--christian-education--spec-paper-3';
import { paper as p513 } from './sec-2--islamic-education--spec-paper-3';
import { paper as p514 } from './sec-2--citizenship--spec-paper-2';
import { paper as p515, images as i515 } from './primary-1--arabic--spec-paper-2';
import { paper as p516, images as i516 } from './primary-2--arabic--spec-paper-2';
import { paper as p517, images as i517 } from './primary-3--arabic--spec-paper-2';
import { paper as p518, images as i518 } from './primary-4--arabic--spec-paper-2';
import { paper as p519, images as i519 } from './primary-5--arabic--spec-paper-2';
import { paper as p520, images as i520 } from './primary-6--arabic--spec-paper-2';
import { paper as p521 } from './sec-2--geography--spec-paper-3';
import { paper as p522 } from './sec-2--history--spec-paper-3';
import { paper as p523 } from './sec-2--psychology--spec-paper-3';
import { paper as p524, images as i524 } from './primary-3--english--spec-paper-2';
import { paper as p525, images as i525 } from './primary-4--english--spec-paper-2';
import { paper as p526, images as i526 } from './primary-5--english--spec-paper-2';
import { paper as p527, images as i527 } from './primary-6--english--spec-paper-2';
import { paper as p528 } from './sec-3--pure-math--spec-paper-3';
import { paper as p529 } from './sec-3--applied-math--spec-paper-3';
import { paper as p530, images as i530 } from './primary-1--english--spec-paper-2';
import { paper as p531, images as i531 } from './primary-2--english--spec-paper-2';
import { paper as p532, images as i532 } from './primary-1--arabic--spec-paper-3';
import { paper as p533, images as i533 } from './primary-2--arabic--spec-paper-3';
import { paper as p534, images as i534 } from './primary-3--arabic--spec-paper-3';
import { paper as p535, images as i535 } from './primary-4--arabic--spec-paper-3';
import { paper as p536, images as i536 } from './primary-5--arabic--spec-paper-3';
import { paper as p537, images as i537 } from './primary-6--arabic--spec-paper-3';
import { paper as p538, images as i538 } from './primary-1--english--spec-paper-3';
import { paper as p539, images as i539 } from './primary-2--english--spec-paper-3';
import { paper as p540, images as i540 } from './primary-3--english--spec-paper-3';
import { paper as p541, images as i541 } from './primary-4--english--spec-paper-3';
import { paper as p542, images as i542 } from './primary-5--english--spec-paper-3';
import { paper as p543, images as i543 } from './primary-6--english--spec-paper-3';
import { paper as p544 } from './sec-3--statistics--spec-paper-3';
import { paper as p545 } from './sec-3--biology--spec-paper-3';
import { paper as p546 } from './sec-3--chemistry--spec-paper-3';
import { paper as p547 } from './sec-3--physics--spec-paper-3';
import { paper as p548, images as i548 } from './sec-3--arabic--spec-paper-3';
import { paper as p549, images as i549 } from './sec-3--history--spec-paper-3';
import { paper as p550, images as i550 } from './sec-3--geography--spec-paper-2';
import { paper as p551, images as i551 } from './sec-3--geography--spec-paper-3';
import { paper as p552, images as i552 } from './sec-3--geography--spec-paper-1';
import { paper as p553 } from './sec-3--islamic-education--spec-paper-2';
import { paper as p554 } from './sec-3--islamic-education--spec-paper-3';
import { paper as p555 } from './sec-3--christian-education--spec-paper-2';
import { paper as p556 } from './sec-3--christian-education--spec-paper-3';
import { paper as p557 } from './sec-3--psychology--spec-paper-2';
import { paper as p558 } from './sec-3--psychology--spec-paper-3';
import { paper as p559 } from './sec-3--national-education--spec-paper-2';
import { paper as p560 } from './sec-3--national-education--spec-paper-3';
export const MODEL_IMAGES: Record<string, string> = {
    ...i0,
    ...i1,
    ...i2,
    ...i3,
    ...i4,
    ...i5,
    ...i6,
    ...i7,
    ...i8,
    ...i9,
    ...i10,
    ...i11,
    ...i12,
    ...i13,
    ...i14,
    ...i15,
    ...i16,
    ...i17,
    ...i18,
    ...i19,
    ...i20,
    ...i175,
    ...i176,
    ...i186,
    ...i221,
    ...i300,
    ...i301,
    ...i515,
    ...i516,
    ...i517,
    ...i518,
    ...i519,
    ...i520,
    ...i524,
    ...i525,
    ...i526,
    ...i527,
    ...i530,
    ...i531,
    ...i548,
    ...i549,
    ...i550,
    ...i551,
    ...i552,
    ...i532,
    ...i533,
    ...i534,
    ...i535,
    ...i536,
    ...i537,
    ...i538,
    ...i539,
    ...i540,
    ...i541,
    ...i542,
    ...i543,

};

// الزمن وتوزيع الدرجات من ترويسة كل ورقة، بتتضاف على الورقة وقت التحميل.
export const PAPERS: ModelPaper[] = RAW.map((paper) => ({ ...paper, ...(PAPER_HEADERS[paper.id] || {}) }));
