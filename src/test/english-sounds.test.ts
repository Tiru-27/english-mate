import { describe, expect, it } from "vitest";

import { ENGLISH_SOUND_LETTERS, TELUGU_CONSONANTS, TELUGU_VOWELS } from "@/data/englishSounds";

describe("English sounds through Telugu learning content", () => {
  it("covers every English letter with three examples and pronunciation guidance", () => {
    expect(ENGLISH_SOUND_LETTERS).toHaveLength(26);
    expect(new Set(ENGLISH_SOUND_LETTERS.map((item) => item.letter)).size).toBe(26);
    expect(ENGLISH_SOUND_LETTERS.filter((item) => item.type === "vowel")).toHaveLength(5);
    expect(ENGLISH_SOUND_LETTERS.filter((item) => item.type === "consonant")).toHaveLength(21);

    for (const item of ENGLISH_SOUND_LETTERS) {
      expect(item.examples).toHaveLength(3);
      expect(item.mouthGuide.length).toBeGreaterThan(0);
      expect(item.soundNotes.length).toBeGreaterThan(0);
      expect(item.teluguSounds.length).toBeGreaterThan(0);
    }
  });

  it("documents common multiple sounds and Telugu reference letters", () => {
    const soundFor = (letter: string) =>
      ENGLISH_SOUND_LETTERS.find((item) => item.letter === letter);

    expect(soundFor("A")?.examples.map((example) => example.sound)).toEqual([
      "short A /æ/ (అ్యా)",
      "long A /eɪ/ (ఏ)",
      "A /ɑː/ (ఆ)",
    ]);
    expect(soundFor("C")?.teluguSounds).toContain("స్ (స)");
    expect(soundFor("C")?.teluguSounds).toContain("క్ (క)");
    expect(soundFor("G")?.examples[2]?.sound).toContain("soft G");
    expect(soundFor("W")?.soundNotes).toContain("different from V");
    expect(TELUGU_VOWELS).toContain("అః");
    expect(TELUGU_CONSONANTS).toContain("ఱ");
    expect(TELUGU_CONSONANTS).toContain("క్ష");
  });
});
