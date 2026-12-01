import React from 'react';
import { CATEGORIES } from './CategorySelector';
import './StudyMenu.css';

// 한자 파일 데이터 (급수별 대괄호 중첩 구조)
const KANJI_GROUPS = [
  [{ id: '9.txt', name: '9급' }],
  [
    { id: '8-1.txt', name: '8급 (1)' },
    { id: '8-2.txt', name: '8급 (2)' },
    { id: '8-3.txt', name: '8급 (3)' },
  ],
  [
    { id: '7-1.txt', name: '7급 (1)' },
    { id: '7-2.txt', name: '7급 (2)' },
    { id: '7-3.txt', name: '7급 (3)' },
    { id: '7-4.txt', name: '7급 (4)' },
    { id: '7-5.txt', name: '7급 (5)' },
  ],
  [
    { id: '6-1.txt', name: '6급 (1)' },
    { id: '6-2.txt', name: '6급 (2)' },
    { id: '6-3.txt', name: '6급 (3)' },
    { id: '6-4.txt', name: '6급 (4)' },
    { id: '6-5.txt', name: '6급 (5)' },
  ],
  [
    { id: '5-1.txt', name: '5급 (1)' },
    { id: '5-2.txt', name: '5급 (2)' },
    { id: '5-3.txt', name: '5급 (3)' },
    { id: '5-4.txt', name: '5급 (4)' },
    { id: '5-5.txt', name: '5급 (5)' },
  ],
  [
    { id: '4-1.txt', name: '4급 (1)' },
    { id: '4-2.txt', name: '4급 (2)' },
    { id: '4-3.txt', name: '4급 (3)' },
    { id: '4-4.txt', name: '4급 (4)' },
    { id: '4-5.txt', name: '4급 (5)' },
    { id: '4-6.txt', name: '4급 (6)' },
    { id: '4-7.txt', name: '4급 (7)' },
    { id: '4-8.txt', name: '4급 (8)' },
    { id: '4-9.txt', name: '4급 (9)' },
    { id: '4-10.txt', name: '4급 (10)' },
    { id: '4-11.txt', name: '4급 (11)' },
    { id: '4-12.txt', name: '4급 (12)' },
    { id: '4-13.txt', name: '4급 (13)' },
    { id: '4-14.txt', name: '4급 (14)' },
    { id: '4-15.txt', name: '4급 (15)' },
  ],
  [
    { id: 'total_987.txt', name: '9, 8, 7' },
    { id: 'total_6_1.txt', name: '6 - 1' },
    { id: 'total_6_2.txt', name: '6 - 2' },
    { id: 'total_5_1.txt', name: '5 - 1' },
    { id: 'total_5_2.txt', name: '5 - 2' },
    { id: 'total_4_1.txt', name: '4 - 1' },
    { id: 'total_4_2.txt', name: '4 - 2' },
    { id: 'total_4_3.txt', name: '4 - 3' },
    { id: 'confused1.txt', name: '헷갈려 1' },
    { id: 'confused2.txt', name: '헷갈려 2' },
    { id: 'confused3.txt', name: '260902' },
    { id: '60갑자.txt', name: '60갑자 (시험X)' },
    { id: '어조사.txt', name: '어조사 (시험X)' },
  ]
];

// 일본어 파일 데이터 (숫자 카테고리별 대괄호 중첩 구조 - KANJI_GROUPS와 동일 구조)
const JAPANESE_GROUPS = [
  // tmp
  [
    { id: 'tmp3.txt', name: '260910' },
    { id: 'tmp.txt', name: 'tmp 1' },
    { id: 'tmp2.txt', name: 'tmp 2' },
  ],
  [],
  [],
  // [],
  [
    { id: '0_이형용사.txt', name: 'い형용사' },
    { id: '0_나형용사.txt', name: 'な형용사' },
    { id: '0_동사.txt', name: '동사' },
    { id: '0_자동사타동사.txt', name: '자/타동사 예문' },
    { id: '0_자동사타동사2.txt', name: '자/타동사 단어' },
    { id: '0_N3문법_1.txt', name: 'N3 문법 1' },
    { id: '0_N3문법_2.txt', name: 'N3 문법 2' },
    { id: '0_N3문법_3.txt', name: 'N3 문법 3' },
    { id: '0_N3문법_4.txt', name: 'N3 문법 4' },
    { id: '0_N3문법_5.txt', name: 'N3 문법 5' },
  ],
  [],
  [],
  [
    { id: '5_N3_1_필수어휘_1.txt', name: 'N4 필수어휘 1' },
    { id: '5_N3_2_필수어휘_2.txt', name: 'N4 필수어휘 2' },
    { id: '5_N3_3_필수어휘_3.txt', name: 'N4 필수어휘 3' },
    { id: '5_N3_4_필수어휘_4.txt', name: 'N4 필수어휘 4' },
    { id: '5_N3_5_필수어휘_5.txt', name: 'N4 필수어휘 5' },
  ],
  [
    { id: '5_N3_6_청음탁음반탁음.txt', name: 'N3 청/탁/반탁음' },
    { id: '5_N3_7_장음단음.txt', name: 'N3 장/단음' },
    { id: '5_N3_8_촉음.txt', name: 'N3 촉음' },
    { id: '5_N3_9_음독여러개1.txt', name: 'N3 多음독 1' },
    { id: '5_N3_10_음독여러개2.txt', name: 'N3 多음독 2' },
    { id: '5_N3_11_음독여러개3.txt', name: 'N3 多음독 3' },
    { id: '5_N3_12_음독여러개4.txt', name: 'N3 多음독 4' },
    { id: '5_N3_13_훈독1.txt', name: 'N3 훈독 1' },
    { id: '5_N3_14_훈독2.txt', name: 'N3 훈독 2' },
    { id: '5_N3_15_훈독3.txt', name: 'N3 훈독 3' },
    { id: '5_N3_16_훈독4.txt', name: 'N3 훈독 4' },
    { id: '5_N3_17_훈독여러개.txt', name: 'N3 多훈독' },
  ],
  [
    { id: '5_N3_18_같은음독1.txt', name: 'N3 同음독 1' },
    { id: '5_N3_19_같은음독2.txt', name: 'N3 同음독 2' },
    { id: '5_N3_20_같은음독3.txt', name: 'N3 同음독 3' },
    { id: '5_N3_21_비슷한의미1.txt', name: 'N3 비슷한의미 1' },
    { id: '5_N3_22_비슷한의미2.txt', name: 'N3 비슷한의미 2' },
    { id: '5_N3_23_비슷한의미3.txt', name: 'N3 비슷한의미 3' },
    { id: '5_N3_24_닮은꼴1.txt', name: 'N3 닮은꼴 1' },
    { id: '5_N3_25_닮은꼴2.txt', name: 'N3 닮은꼴 2' },
    { id: '5_N3_26_닮은꼴3.txt', name: 'N3 닮은꼴 3' },
    { id: '5_N3_27_닮은꼴4.txt', name: 'N3 닮은꼴 4' },
    { id: '5_N3_28_닮은꼴5.txt', name: 'N3 닮은꼴 5' },
  ],
  [
    { id: '5_N3_29_명사1.txt', name: 'N3 명사 1' },
    { id: '5_N3_30_명사2.txt', name: 'N3 명사 2' },
    { id: '5_N3_31_명사3.txt', name: 'N3 명사 3' },
    { id: '5_N3_32_명사4.txt', name: 'N3 명사 4' },
    { id: '5_N3_33_명사5.txt', name: 'N3 명사 5' },
    { id: '5_N3_34_명사6.txt', name: 'N3 명사 6' },
    { id: '5_N3_35_명사7.txt', name: 'N3 명사 7' },
    { id: '5_N3_36_명사8.txt', name: 'N3 명사 8' },
    { id: '5_N3_37_명사9.txt', name: 'N3 명사 9' },
    { id: '5_N3_38_명사10.txt', name: 'N3 명사 10' },
    { id: '5_N3_39_동사1.txt', name: 'N3 동사 1' },
    { id: '5_N3_40_동사2.txt', name: 'N3 동사 2' },
    { id: '5_N3_41_동사3.txt', name: 'N3 동사 3' },
    { id: '5_N3_42_복합동사1.txt', name: 'N3 복합동사 1' },
    { id: '5_N3_43_복합동사2.txt', name: 'N3 복합동사 2' },
    { id: '5_N3_44_い형용사.txt', name: 'N3 い형용사' },
    { id: '5_N3_45_な형용사.txt', name: 'N3 な형용사' },
    { id: '5_N3_46_부사.txt', name: 'N3 부사' },
  ],
  [
    { id: '2_민나교재_1-10과.txt', name: '민나교재 1~10과' },
    { id: '2_민나교재_11-14과.txt', name: '민나교재 11~14과' },
    { id: '2_민나교재_15-17과.txt', name: '민나교재 15~17과' },
    { id: '2_민나교재_18-19과.txt', name: '민나교재 18~19과' },
  ],
  [
    { id: '3_민나문제_1-10과.txt', name: '민나문제 1~10과' },
    { id: '3_민나문제_11-19과.txt', name: '민나문제 11~19과' },
  ],
];

const JOAYO_GROUPS = [
  [
    { id: '1_좋아요下_01.txt', name: '下 - 1과' },
    { id: '1_좋아요下_02.txt', name: '下 - 2과' },
    { id: '1_좋아요下_03.txt', name: '下 - 3과' },
    { id: '1_좋아요下_04.txt', name: '下 - 4과' },
    { id: '1_좋아요下_05.txt', name: '下 - 5과' },
    { id: '1_좋아요下_06.txt', name: '下 - 6과' },
    { id: '1_좋아요下_07.txt', name: '下 - 7과' },
    { id: '1_좋아요下_08.txt', name: '下 - 8과' },
    { id: '1_좋아요下_09.txt', name: '下 - 9과' },
    { id: '1_좋아요下_10.txt', name: '下 - 10과' },
    { id: '1_좋아요下_11.txt', name: '下 - 11과' },
    { id: '1_좋아요下_12.txt', name: '下 - 12과' },
    { id: '1_좋아요下_13.txt', name: '下 - 13과' },
    { id: '1_좋아요下_14.txt', name: '下 - 14과' },
    { id: '1_좋아요下_15.txt', name: '下 - 15과' },
  ],
  [
    { id: '4_좋아요4_01.txt', name: '4 - 1과' },
    { id: '4_좋아요4_02.txt', name: '4 - 2과' },
    { id: '4_좋아요4_03.txt', name: '4 - 3과' },
    { id: '4_좋아요4_04.txt', name: '4 - 4과' },
    { id: '4_좋아요4_05.txt', name: '4 - 5과' },
    { id: '4_좋아요4_06.txt', name: '4 - 6과' },
    { id: '4_좋아요4_07.txt', name: '4 - 7과' },
    { id: '4_좋아요4_08.txt', name: '4 - 8과' },
    { id: '4_좋아요4_09.txt', name: '4 - 9과' },
    { id: '4_좋아요4_10.txt', name: '4 - 10과' },    
  ],
  [
    { id: '한자단어.txt', name: '한자 단어' },
  ],
];

const DARAKWON_N4_GROUPS = [
  [    
    { id: 'N4_1장_hard.txt', name: '1장 🤯' },
    { id: 'N4_2장_hard.txt', name: '2장 🤯' },
  ],
  [
    { id: 'N4_1장_문제1_1.txt', name: '1장 문제1-1' },
    { id: 'N4_1장_문제1_2.txt', name: '1장 문제1-2' },
    { id: 'N4_1장_문제1_3.txt', name: '1장 문제1-3' },
  ],
  [
    { id: 'N4_1장_문제2_1.txt', name: '1장 문제2-1' },
    { id: 'N4_1장_문제2_2.txt', name: '1장 문제2-2' },
    { id: 'N4_1장_문제2_3.txt', name: '1장 문제2-3' },
  ],[
    { id: 'N4_1장_문제3_1.txt', name: '1장 문제3-1' },
    { id: 'N4_1장_문제3_2.txt', name: '1장 문제3-2' },
    { id: 'N4_1장_문제3_3.txt', name: '1장 문제3-3' },
  ],
  [
    { id: 'N4_2장_1.txt', name: '2장 단어1' },
    { id: 'N4_2장_2.txt', name: '2장 단어2' },
    { id: 'N4_2장_3.txt', name: '2장 단어3' },
    { id: 'N4_2장_4.txt', name: '2장 단어4' },
    { id: 'N4_2장_5.txt', name: '2장 동사1' },
    { id: 'N4_2장_6.txt', name: '2장 동사2' },
    { id: 'N4_2장_7.txt', name: '2장 형용사' },
    { id: 'N4_2장_8.txt', name: '2장 부사' },
    { id: 'N4_2장_9.txt', name: '2장 외래어' },
    { id: 'N4_2장_10.txt', name: '2장 인사말' },
  ],
  [
    { id: 'N4_3장_접속사.txt', name: '3장 접속사' },
    { id: 'N4_3장_부사.txt', name: '3장 부사' },
  ],
];

const DARAKWON_N3_GROUPS = [
  [
    { id: '0_tmp.txt', name: 'tmp' },
  ],
  [
    { id: 'N3_1장_문제1_1.txt', name: 'N3 1장 1-1' },
    { id: 'N3_1장_문제1_2.txt', name: 'N3 1장 1-2' },
    { id: 'N3_1장_문제1_hard.txt', name: '문제1 🥵' },
  ],
  [
    { id: 'N3_1장_문제2_1.txt', name: 'N3 1장 2-1' },
    { id: 'N3_1장_문제2_2.txt', name: 'N3 1장 2-2' },
    { id: 'N3_1장_문제2_hard.txt', name: '문제2 🥵' },
  ],
  [
    { id: 'N3_1장_문제3_1.txt', name: 'N3 1장 3-1' },
    { id: 'N3_1장_문제3_2.txt', name: 'N3 1장 3-2' },
    { id: 'N3_1장_문제3_hard.txt', name: '문제3 🥵' },
  ],
  [
    { id: 'N3_1장_문제4_1.txt', name: 'N3 1장 4-1' },
    { id: 'N3_1장_문제4_2.txt', name: 'N3 1장 4-2' },
    { id: 'N3_1장_문제4_hard.txt', name: '문제4 🥵' },
  ],
  [
    { id: 'N3_1장_문제5_1.txt', name: 'N3 1장 5-1' },
    { id: 'N3_1장_문제5_2.txt', name: 'N3 1장 5-2' },
    { id: 'N3_1장_문제5_hard.txt', name: '문제5 🥵' },
  ],
  [
    { id: 'N3_2장_1.txt', name: 'N3 2장 1' },
    { id: 'N3_2장_2.txt', name: 'N3 2장 2' },
    { id: 'N3_2장_3.txt', name: 'N3 2장 3' },
    { id: 'N3_2장_4.txt', name: 'N3 2장 4' },
    { id: 'N3_2장_5.txt', name: 'N3 2장 5' },
    { id: 'N3_2장_6.txt', name: 'N3 2장 6' },
    { id: 'N3_2장_7.txt', name: 'N3 2장 7' },
    { id: 'N3_2장_8.txt', name: 'N3 2장 8' },
    { id: 'N3_2장_9.txt', name: 'N3 2장 9' },
    { id: 'N3_2장_10.txt', name: 'N3 2장 10' },
    { id: 'N3_2장_11.txt', name: 'N3 2장 11' },
    { id: 'N3_2장_12.txt', name: 'N3 2장 12' },
    { id: 'N3_2장_13.txt', name: 'N3 2장 13' },
    { id: 'N3_2장_14.txt', name: 'N3 2장 14' },
    { id: 'N3_2장_15.txt', name: 'N3 2장 15' },
    { id: 'N3_2장_16.txt', name: 'N3 2장 16' },
    { id: 'N3_2장_17.txt', name: 'N3 2장 17' },
    { id: 'N3_2장_18.txt', name: 'N3 2장 18' },
    { id: 'N3_2장_19.txt', name: 'N3 2장 19' },
    { id: 'N3_2장_20.txt', name: 'N3 2장 20' },
  ],
];

const HACKERS_N3_GROUPS = [
  [
    { id: 'p00-tmp.txt', name: 'tmp' },
    { id: 'p00-hard.txt', name: 'hard' },
  ],
  [],
  [],
  [
    { id: 'p32-33.txt', name: 'p32-33' },
    { id: 'p34-35.txt', name: 'p34-35' },
    { id: 'p36-37.txt', name: 'p36-37' },
    { id: 'p38-39.txt', name: 'p38-39' },
    { id: 'p40-41.txt', name: 'p40-41' },
    { id: 'p42-43.txt', name: 'p42-43' },
    { id: 'p44-45.txt', name: 'p44-45' },
    { id: 'p46-47.txt', name: 'p46-47' },
    { id: 'p00-hard1.txt', name: 'hard1' },
  ],
  [
    { id: 'p62-63.txt', name: 'p62-63' },
    { id: 'p64-65.txt', name: 'p64-65' },
    { id: 'p66-67.txt', name: 'p66-67' },
    { id: 'p68-69.txt', name: 'p68-69' },
    { id: 'p70-71.txt', name: 'p70-71' },
    { id: 'p72-73.txt', name: 'p72-73' },
    { id: 'p00-hard2.txt', name: 'hard2' },
  ],
  [
    { id: 'p88-89.txt', name: 'p88-89' },
    { id: 'p90-91.txt', name: 'p90-91' },
    { id: 'p92-93.txt', name: 'p92-93' },
    { id: 'p94-95.txt', name: 'p94-95' },
    { id: 'p96-97.txt', name: 'p96-97' },
    { id: 'p98-99.txt', name: 'p98-99' },
    { id: 'p100-101.txt', name: 'p100-101' },
    { id: 'p00-hard3.txt', name: 'hard3' },
  ],
  [
    { id: 'p116-117.txt', name: 'p116-117' },
    { id: 'p118-119.txt', name: 'p118-119' },
    { id: 'p120-121.txt', name: 'p120-121' },
    { id: 'p122-123.txt', name: 'p122-123' },
    { id: 'p124-125.txt', name: 'p124-125' },
    { id: 'p00-hard4.txt', name: 'hard4' },
  ],
  [
    { id: 'p140-141.txt', name: 'p140-141' },
    { id: 'p142-143.txt', name: 'p142-143' },
    { id: 'p144-145.txt', name: 'p144-145' },
    { id: 'p146-147.txt', name: 'p146-147' },
    { id: 'p148-149.txt', name: 'p148-149' },
    { id: 'p150-151.txt', name: 'p150-151' },
    { id: 'p00-hard5.txt', name: 'hard5' },
  ],
];

const JPT1000_VOL1_GROUPS = [
  [
    { id: 'p52.txt', name: '1-1 (p52)' },
    { id: 'p53.txt', name: '1-2 (p53)' },
    { id: 'p54.txt', name: '1-3 (p54)' },
    { id: 'p55.txt', name: '1-4 (p55)' },
    { id: 'p56.txt', name: '1-5 (p56)' },
    { id: 'p57.txt', name: '1-6 (p57)' },
    { id: 'p58.txt', name: '1-7 (p58)' },
    { id: 'p59.txt', name: '1-8 (p59)' },
    { id: 'hard1.txt', name: 'hard 1' },
  ],
  [
    { id: 'p109.txt', name: '2-1 (p109)' },
    { id: 'p110.txt', name: '2-2 (p110)' },
    { id: 'p111.txt', name: '2-3 (p111)' },
    { id: 'p112.txt', name: '2-4 (p112)' },
    { id: 'p113.txt', name: '2-5 (p113)' },
    { id: 'p114.txt', name: '2-6 (p114)' },
    { id: 'p115.txt', name: '2-7 (p115)' },
    { id: 'p116.txt', name: '2-8 (p116)' },
    { id: 'hard2.txt', name: 'hard 2' },
  ],
  [
    { id: 'p166.txt', name: '3-1 (p166)' },
    { id: 'p167.txt', name: '3-2 (p167)' },
    { id: 'p168.txt', name: '3-3 (p168)' },
    { id: 'p169.txt', name: '3-4 (p169)' },
    { id: 'p170.txt', name: '3-5 (p170)' },
    { id: 'p171.txt', name: '3-6 (p171)' },
    { id: 'p172.txt', name: '3-7 (p172)' },
    { id: 'p173.txt', name: '3-8 (p173)' },
    { id: 'hard3.txt', name: 'hard 3' },
  ],
  [
    { id: 'p225.txt', name: '4-1 (p225)' },
    { id: 'p226.txt', name: '4-2 (p226)' },
    { id: 'p227.txt', name: '4-3 (p227)' },
    { id: 'p228.txt', name: '4-4 (p228)' },
    { id: 'p229.txt', name: '4-5 (p229)' },
    { id: 'p230.txt', name: '4-6 (p230)' },
    { id: 'p231.txt', name: '4-7 (p231)' },
    { id: 'p232.txt', name: '4-8 (p232)' },
    { id: 'hard4.txt', name: 'hard 4' },
  ],
  [
    { id: 'p281.txt', name: '5-1 (p281)' },
    { id: 'p282.txt', name: '5-2 (p282)' },
    { id: 'p283.txt', name: '5-3 (p283)' },
    { id: 'p284.txt', name: '5-4 (p284)' },
    { id: 'p285.txt', name: '5-5 (p285)' },
    { id: 'p286.txt', name: '5-6 (p286)' },
    { id: 'p287.txt', name: '5-7 (p287)' },
    { id: 'p288.txt', name: '5-8 (p288)' },
    { id: 'hard5.txt', name: 'hard 5' },
  ],
  [
    { id: 'p290.txt', name: '1자 한자 (1)' },
    { id: 'p291.txt', name: '1자 한자 (2)' },
    { id: 'p292.txt', name: '2자 한자 (1)' },
    { id: 'p293.txt', name: '2자 한자 (2)' },
    { id: 'p294.txt', name: '빈출 동사 (1)' },
    { id: 'p295.txt', name: '빈출 동사 (2)' },
    { id: 'p296.txt', name: '빈출 복합 동사' },
    { id: 'p297.txt', name: '빈출 부사 (1)' },
    { id: 'p298.txt', name: '빈출 부사 (2)' },
    { id: 'p299.txt', name: '빈출 가타카나어 (1)' },
    { id: 'p300.txt', name: '빈출 가타카나어 (2)' },
    { id: 'p301.txt', name: '빈출 い형용사 (1)' },
    { id: 'p302.txt', name: '빈출 い형용사 (2)' },
    { id: 'p303.txt', name: '빈출 な형용사 (1)' },
    { id: 'p304.txt', name: '빈출 な형용사 (2)' },
    { id: 'p305.txt', name: '빈출 의성어·의태어' },
    { id: 'p306.txt', name: '빈출 문법표현 - N3·N4·N5' },
    { id: 'p307.txt', name: '빈출 문법표현 - N2 (1)' },
    { id: 'p308.txt', name: '빈출 문법표현 - N2 (2)' },
    { id: 'p309.txt', name: '빈출 문법표현 - N2 (3)' },
    { id: 'p310.txt', name: '빈출 문법표현 - N2 (4)' },
    { id: 'p311.txt', name: '빈출 문법표현 - N1 (1)' },
    { id: 'p312.txt', name: '빈출 문법표현 - N1 (2)' },
    { id: 'p313.txt', name: '빈출 문법표현 - N1 (3)' },
    { id: 'p314.txt', name: '빈출 표현 (1)' },
    { id: 'p315.txt', name: '빈출 표현 (2)' },
    { id: 'p316.txt', name: '빈출 표현 (3)' },
    { id: 'p317.txt', name: '빈출 표현 (4)' },
    { id: 'p318.txt', name: '빈출 표현 (5)' },
    { id: 'p319.txt', name: '빈출 표현 (6)' },
    { id: 'p320.txt', name: '빈출 표현 (7)' },
    { id: 'p321.txt', name: '빈출 표현 (8)' },
    { id: 'p322.txt', name: '빈출 표현 (9)' },
    { id: 'p323.txt', name: '빈출 표현 (10)' },
    { id: 'p324.txt', name: '빈출 표현 (11)' },
  ],
];












// TOEIC 파일 데이터
const TOEIC_FILES = Array.from({ length: 30 }, (_, i) => ({
  id: `day_${i + 1}.txt`,
  name: `Day ${i + 1}`
}));

const GROUPS = {
  japanese: JAPANESE_GROUPS, 
  joayo: JOAYO_GROUPS,
  hackers_n3: HACKERS_N3_GROUPS, 
  darakwon_n3: DARAKWON_N3_GROUPS,
  darakwon_n4: DARAKWON_N4_GROUPS, 
  jpt1000_vol1: JPT1000_VOL1_GROUPS,
  
  kanji: KANJI_GROUPS, 
  toeic: [TOEIC_FILES],
};
const GROUP_LABELS = {
  jpt1000_vol1: ['최신기출 1', '최신기출 2', '최신기출 3', '최신기출 4', '최신기출 5', '빈출 어휘 및 표현'],
  japanese: ['개인 메모', '', '', '기초 어휘 · 문법', '', '', 'N4 필수어휘', 'N3 읽기', 'N3 비슷한 단어', 'N3 품사별 어휘', '민나 교재', '민나 문제'],
  kanji: ['9급', '8급', '7급', '6급', '5급', '4급', '모아보기 · 복습'],
  joayo: ['좋아요 下', '좋아요 4', '한자 단어'],
  hackers_n3: ['개인 복습', '', '', '32–47쪽 · 복습', '62–73쪽 · 복습', '88–101쪽 · 복습', '116–125쪽 · 복습', '140–151쪽 · 복습'],
  darakwon_n3: ['개인 메모', '1장 · 문제 1', '1장 · 문제 2', '1장 · 문제 3', '1장 · 문제 4', '1장 · 문제 5', '2장 어휘'],
  darakwon_n4: ['집중 복습', '1장 · 문제 1', '1장 · 문제 2', '1장 · 문제 3', '2장 어휘', '3장 어휘'],
  toeic: ['매일의 어휘'],
};

function DaySelector({ category, onSelectFile, onBack }) {
  const groups = GROUPS[category] || [];
  const title = CATEGORIES.find((item) => item.id === category)?.name || '단어장';
  const visibleGroups = groups.map((files, index) => ({
    index, files,
  })).filter((group) => group.files.length > 0);
  const count = visibleGroups.reduce((total, group) => total + group.files.length, 0);

  return (
    <main className="study-menu">
      <div className="sm-shell">
        <header className="sm-top"><button className="sm-back" onClick={onBack}>← 전체 단어장</button></header>
        <section className="sm-intro sm-list-intro">
          <p className="sm-eyebrow">WORD COLLECTION</p>
          <h1>{title}</h1>
        </section>
        <div className="sm-section-heading"><h2>학습 목록</h2><span aria-live="polite">{count}개의 단어장</span></div>
        <div className="sm-groups">
          {category === 'jpt_1000_vol1' && count === 0 && <p className="sm-description">아직 등록된 단어장이 없습니다.</p>}
          {visibleGroups.map(({ index, files }) => (
            <section className="sm-group" key={index} aria-labelledby={`group-${index}`}>
              <h3 id={`group-${index}`}>{GROUP_LABELS[category]?.[index] || `학습 ${index + 1}`}</h3>
              <div className="sm-files">
                {files.map((file) => <button className="sm-file" key={file.id} onClick={() => onSelectFile(file.id, file.name)}><span>{file.name}</span><span className="sm-arrow" aria-hidden="true">→</span></button>)}
              </div>
            </section>
          ))}
        </div>
        <footer className="sm-footer">서두르지 않고, 한 단어씩.</footer>
      </div>
    </main>
  );
}

// id로 매핑된 name을 꺼내주는 헬퍼 함수
export function getFileName(category, fileId) {
  if (category === 'kanji') {
    for (const group of KANJI_GROUPS) {
      const found = group.find((f) => f.id === fileId);
      if (found) return found.name;
    }
  } else if (category === 'japanese') {
    for (const group of JAPANESE_GROUPS) {
      const found = group.find((f) => f.id === fileId);
      if (found) return found.name;
    }
  } else if (category === 'toeic') {
    const found = TOEIC_FILES.find((f) => f.id === fileId);
    if (found) return found.name;
  }
  return fileId;
}

export default DaySelector;