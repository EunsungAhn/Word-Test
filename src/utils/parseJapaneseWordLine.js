// Accept both 番号\t単語\t読み\t意味 and 単語\t読み\t意味.
export function parseJapaneseWordLine(line) {
  const columns = line.replace(/^\uFEFF/, '').split('\t').map(value => value.trim());
  const numbered = /^\d+$/.test(columns[0]);
  const offset = numbered ? 1 : 0;
  return {
    num: numbered ? columns[0] : '',
    word: columns[offset] || '',
    furigana: columns[offset + 1] || '',
    meaning: columns[offset + 2] || '',
  };
}
