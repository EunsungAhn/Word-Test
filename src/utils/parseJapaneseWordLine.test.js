import { parseJapaneseWordLine } from './parseJapaneseWordLine';

test('reads the same Japanese word with or without a number column', () => {
  const word = { word: '破裂', furigana: 'はれつ', meaning: '파열' };
  expect(parseJapaneseWordLine('16\t破裂\tはれつ\t파열')).toEqual({ num: '16', ...word });
  expect(parseJapaneseWordLine('破裂\tはれつ\t파열')).toEqual({ num: '', ...word });
  expect(parseJapaneseWordLine('斡旋\tあっせん\t알선')).toEqual({ num: '', word: '斡旋', furigana: 'あっせん', meaning: '알선' });
});
