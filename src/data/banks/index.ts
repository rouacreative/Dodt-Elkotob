import type { Bank } from '../types';

import { bank as b0 } from './am2s-t1';
import { bank as b1 } from './am3s-t1';
import { bank as b2 } from './ar1-t1';
import { bank as b3 } from './ar1s-t1';
import { bank as b4 } from './ar2-t1';
import { bank as b5 } from './ar2s-t1';
import { bank as b6 } from './ar3-t1';
import { bank as b7 } from './ar3p-t1';
import { bank as b8 } from './ar3s-t1';
import { bank as b9 } from './ar4-t1-u1';
import { bank as b10 } from './ar5-t1';
import { bank as b11 } from './ar6-t1';
import { bank as b12 } from './arabic2p-t1';
import { bank as b13 } from './arp1-t1';
import { bank as b14 } from './bio3s-t1';
import { bank as b15 } from './ch5-t1';
import { bank as b16 } from './chem2s-t1';
import { bank as b17 } from './chem3s-t1';
import { bank as b18 } from './chr1p-t1';
import { bank as b19 } from './chr4-t1';
import { bank as b20 } from './christ1s-t1';
import { bank as b21 } from './christ2p-t1';
import { bank as b22 } from './christ2s-t1';
import { bank as b23 } from './christ3s-t1';
import { bank as b24 } from './christ6-t1';
import { bank as b25 } from './christian2-t1';
import { bank as b26 } from './christian3-t1';
import { bank as b27 } from './christian3p-t1';
import { bank as b28 } from './citizenship2s-t1';
import { bank as b29 } from './de1s-t1';
import { bank as b30 } from './de2s-t1';
import { bank as b31 } from './de3s-t1';
import { bank as b32 } from './edm1p-t1';
import { bank as b33 } from './en1-t1';
import { bank as b34 } from './en2-t1';
import { bank as b35 } from './en3-t1';
import { bank as b36 } from './en4-t1';
import { bank as b37 } from './en5-t1';
import { bank as b38 } from './en6-t1';
import { bank as b39 } from './eng1p-t1';
import { bank as b40 } from './eng1s-t1';
import { bank as b41 } from './eng2p-t1';
import { bank as b42 } from './eng2s-t1';
import { bank as b43 } from './eng3p-t1';
import { bank as b44 } from './eng3s-t1';
import { bank as b45 } from './eng3s2-t1';
import { bank as b46 } from './es1s-t1';
import { bank as b47 } from './es2s-t1';
import { bank as b48 } from './es3s-t1';
import { bank as b49 } from './esl1p-t1';
import { bank as b50 } from './esl1s-t1';
import { bank as b51 } from './esl2p-t1';
import { bank as b52 } from './esl2s-t1';
import { bank as b53 } from './esl3p-t1';
import { bank as b54 } from './fam4-t1';
import { bank as b55 } from './fam5-t1';
import { bank as b56 } from './fam6-t1';
import { bank as b57 } from './farm2p-t1';
import { bank as b58 } from './farm4-t1';
import { bank as b59 } from './farm5-t1';
import { bank as b60 } from './farm6-t1';
import { bank as b61 } from './fr1s-t1';
import { bank as b62 } from './fr2s-t1';
import { bank as b63 } from './fr3s-t1';
import { bank as b64 } from './fr3s2-t1';
import { bank as b65 } from './fsl1s-t1';
import { bank as b66 } from './fsl2s-t1';
import { bank as b67 } from './geo3s-t1';
import { bank as b68 } from './geodev2s-t1';
import { bank as b69 } from './gm2s-t1';
import { bank as b70 } from './history1s-t1';
import { bank as b71 } from './history2s-t1';
import { bank as b72 } from './history3s-t1';
import { bank as b73 } from './ict1p-t1';
import { bank as b74 } from './ict1s-t1';
import { bank as b75 } from './ict2p-t1';
import { bank as b76 } from './ict2s-t1';
import { bank as b77 } from './ict3p-t1';
import { bank as b78 } from './ict3s-t1';
import { bank as b79 } from './ict4-t1';
import { bank as b80 } from './ict5-t1';
import { bank as b81 } from './ict6-t1';
import { bank as b82 } from './ind1p-t1';
import { bank as b83 } from './ind2p-t1';
import { bank as b84 } from './is6-t1';
import { bank as b85 } from './isl1p-t1';
import { bank as b86 } from './isl1s-t1';
import { bank as b87 } from './isl2p-t1';
import { bank as b88 } from './isl2s-t1';
import { bank as b89 } from './isl3s-t1';
import { bank as b90 } from './isl4-t1';
import { bank as b91 } from './islamic2-t1';
import { bank as b92 } from './islamic3-t1';
import { bank as b93 } from './islamic3p-t1';
import { bank as b94 } from './islamic5-t1';
import { bank as b95 } from './it1s-t1';
import { bank as b96 } from './it2s-t1';
import { bank as b97 } from './it3s-t1';
import { bank as b98 } from './ita2p-t1';
import { bank as b99 } from './jpn1p-t1';
import { bank as b100 } from './lib1p-t1';
import { bank as b101 } from './lib2p-t1';
import { bank as b102 } from './lib4-t1';
import { bank as b103 } from './lib5-t1';
import { bank as b104 } from './lib6-t1';
import { bank as b105 } from './ma5-t1';
import { bank as b106 } from './math1-t1';
import { bank as b107 } from './math1p-t1';
import { bank as b108 } from './math1s-t1';
import { bank as b109 } from './math2-t1';
import { bank as b110 } from './math2p-t1';
import { bank as b111 } from './math3-t1';
import { bank as b112 } from './math3p-t1';
import { bank as b113 } from './math6-t1';
import { bank as b114 } from './media3p-t1';
import { bank as b115 } from './media6-t1';
import { bank as b116 } from './mt4-t1';
import { bank as b117 } from './nat3s-t1';
import { bank as b118 } from './phil1s-t1';
import { bank as b119 } from './phy2s-t1';
import { bank as b120 } from './phy3s-t1';
import { bank as b121 } from './pm2s-t1';
import { bank as b122 } from './pms3-t1';
import { bank as b123 } from './psy2s-t1';
import { bank as b124 } from './psy3s-t1';
import { bank as b125 } from './rc1-t1';
import { bank as b126 } from './rel1-t1';
import { bank as b127 } from './sc5-t1';
import { bank as b128 } from './sc6-t1';
import { bank as b129 } from './sci1p-t1';
import { bank as b130 } from './sci1s-t1';
import { bank as b131 } from './sci2p-t1';
import { bank as b132 } from './sci3prep-t1-l1';
import { bank as b133 } from './science4-t1';
import { bank as b134 } from './so5-t1';
import { bank as b135 } from './soc1p-t1';
import { bank as b136 } from './soc2p-t1';
import { bank as b137 } from './soc3p-t1';
import { bank as b138 } from './soc4-t1';
import { bank as b139 } from './soc6-t1';
import { bank as b140 } from './st3s-t1';
import { bank as b141 } from './th5-t1';
import { bank as b142 } from './thr1p-t1';
import { bank as b143 } from './thr3p-t1';
import { bank as b144 } from './thr4-t1';
import { bank as b145 } from './art3p-t1';
import { bank as b146 } from './fr3p-t1';

export const banks: Bank[] = [
    b0,
    b1,
    b2,
    b3,
    b4,
    b5,
    b6,
    b7,
    b8,
    b9,
    b10,
    b11,
    b12,
    b13,
    b14,
    b15,
    b16,
    b17,
    b18,
    b19,
    b20,
    b21,
    b22,
    b23,
    b24,
    b25,
    b26,
    b27,
    b28,
    b29,
    b30,
    b31,
    b32,
    b33,
    b34,
    b35,
    b36,
    b37,
    b38,
    b39,
    b40,
    b41,
    b42,
    b43,
    b44,
    b45,
    b46,
    b47,
    b48,
    b49,
    b50,
    b51,
    b52,
    b53,
    b54,
    b55,
    b56,
    b57,
    b58,
    b59,
    b60,
    b61,
    b62,
    b63,
    b64,
    b65,
    b66,
    b67,
    b68,
    b69,
    b70,
    b71,
    b72,
    b73,
    b74,
    b75,
    b76,
    b77,
    b78,
    b79,
    b80,
    b81,
    b82,
    b83,
    b84,
    b85,
    b86,
    b87,
    b88,
    b89,
    b90,
    b91,
    b92,
    b93,
    b94,
    b95,
    b96,
    b97,
    b98,
    b99,
    b100,
    b101,
    b102,
    b103,
    b104,
    b105,
    b106,
    b107,
    b108,
    b109,
    b110,
    b111,
    b112,
    b113,
    b114,
    b115,
    b116,
    b117,
    b118,
    b119,
    b120,
    b121,
    b122,
    b123,
    b124,
    b125,
    b126,
    b127,
    b128,
    b129,
    b130,
    b131,
    b132,
    b133,
    b134,
    b135,
    b136,
    b137,
    b138,
    b139,
    b140,
    b141,
    b142,
    b143,
    b144,
    b145,
    b146,
];
