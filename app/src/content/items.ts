// The library. Every item needs a real, checked source (see CLAUDE.md "Content rules").
// Science first (what was really found), then the spiritual reading, marked as a reading.

export type TopicId =
  | 'small-world'
  | 'consciousness'
  | 'mind-matter'
  | 'beyond-nature'
  | 'quantum'
  | 'hidden-world';

export type ItemType = 'article' | 'video' | 'quote' | 'experience' | 'link';

export type Topic = {
  id: TopicId;
  title: string;
  subtitle: string;
  code: string; // a short "error code" shown on the card, for the glitch look
};

export type Link = { label: string; url: string };

export type Item = {
  id: string;
  topic: TopicId;
  type: ItemType;
  title: string;
  teaser: string;
  quote?: string;
  original?: string; // the Hebrew / Aramaic source text, copied exactly (Sefaria)
  by?: string;
  body: string[];
  video?: Link;
  sources: Link[];
  // mind over matter / healing items: shows the "not medical advice" card
  health?: boolean;
};

export const topics: Topic[] = [
  {
    id: 'small-world',
    title: 'The 5% World',
    subtitle: 'What we see is a tiny part of what exists',
    code: 'ERR_0x05',
  },
  {
    id: 'consciousness',
    title: 'Consciousness First',
    subtitle: 'Mind is not made of matter - maybe matter is made of mind',
    code: 'ERR_MIND',
  },
  {
    id: 'mind-matter',
    title: 'Mind Over Matter',
    subtitle: 'When thought and belief change the body',
    code: 'ERR_BODY',
  },
  {
    id: 'beyond-nature',
    title: 'Beyond Nature',
    subtitle: 'Miracles, and a world that is never "just nature"',
    code: 'ERR_NATR',
  },
  {
    id: 'quantum',
    title: 'Quantum Glitches',
    subtitle: 'At the smallest scale, reality stops acting "real"',
    code: 'ERR_QBIT',
  },
  {
    id: 'hidden-world',
    title: 'The Hidden World',
    subtitle: 'Kabbalah: the world as a veil over the Infinite',
    code: 'ERR_VEIL',
  },
];

export const items: Item[] = [
  // ---------- The 5% World ----------
  {
    id: 'five-percent',
    topic: 'small-world',
    type: 'article',
    title: 'You can see only 5% of the universe',
    teaser: 'Everything you have ever touched is a small minority of what is out there.',
    body: [
      'Stars, planets, oceans, your own body - all of it is made of "ordinary matter". According to the measurements of the Planck space telescope (2013), ordinary matter is only about 5% of the universe.',
      'About 27% is "dark matter": we know it is there because of its pull on galaxies, but nobody has ever seen it. About 68% is "dark energy", a mystery that pushes the universe apart faster and faster.',
      'So the world of things we can see and measure directly is a thin layer over something far bigger that we cannot see.',
      'A spiritual reading: if 95% of the physical universe is already invisible, it is not strange to say that what is truly real is mostly hidden from our eyes.',
    ],
    sources: [
      { label: 'Wikipedia: Dark energy', url: 'https://en.wikipedia.org/wiki/Dark_energy' },
      { label: 'Wikipedia: Planck (spacecraft)', url: 'https://en.wikipedia.org/wiki/Planck_(spacecraft)' },
    ],
  },
  {
    id: 'empty-matter',
    topic: 'small-world',
    type: 'article',
    title: 'Solid things are almost empty',
    teaser: 'If an atom were a stadium, its nucleus would be a small marble in the middle.',
    body: [
      'An atom is tens of thousands of times wider than its nucleus (up to about 100,000 times), where almost all of its mass sits. The rest is "empty" space with electrons that behave more like clouds of probability than like little balls.',
      'Your hand does not go through the table because of electric forces between electrons, not because anything is "solid" in the way it feels.',
      'Our eyes also catch only a tiny slice of reality: visible light is a very narrow band of the electromagnetic spectrum. Radio, X-rays, infrared and more are all around us, unseen.',
      'A spiritual reading: the senses show us a useful picture, not the whole truth. The "solid world" is an interface.',
    ],
    sources: [
      { label: 'Wikipedia: Atomic nucleus', url: 'https://en.wikipedia.org/wiki/Atomic_nucleus' },
      { label: 'Wikipedia: Visible spectrum', url: 'https://en.wikipedia.org/wiki/Visible_spectrum' },
    ],
  },

  // ---------- Consciousness First ----------
  {
    id: 'planck-consciousness',
    topic: 'consciousness',
    type: 'quote',
    title: 'The father of quantum theory on consciousness',
    teaser: 'Max Planck, Nobel Prize in Physics 1918.',
    quote:
      'I regard consciousness as fundamental. I regard matter as derivative from consciousness.',
    by: 'Max Planck, interview in The Observer, 25 January 1931',
    body: [
      'Max Planck started quantum physics in 1900. Late in his life he said that consciousness comes first, and matter comes from it - the opposite of what most people assume.',
    ],
    sources: [{ label: 'Wikipedia: Max Planck', url: 'https://en.wikipedia.org/wiki/Max_Planck' }],
  },
  {
    id: 'eddington-mind-stuff',
    topic: 'consciousness',
    type: 'quote',
    title: 'The world is made of "mind-stuff"',
    teaser: 'Arthur Eddington, the astronomer who confirmed Einstein’s relativity in 1919.',
    quote: 'The stuff of the world is mind-stuff.',
    by: 'Arthur Eddington, The Nature of the Physical World (1928)',
    body: [
      'Eddington led the 1919 eclipse expedition that confirmed Einstein’s theory of gravity. In his book he argued that physics only describes the "pointer readings" of reality, and that what is underneath them is closer to mind than to matter.',
    ],
    sources: [
      { label: 'Wikipedia: Arthur Eddington', url: 'https://en.wikipedia.org/wiki/Arthur_Eddington' },
    ],
  },
  {
    id: 'near-death-lancet',
    topic: 'consciousness',
    type: 'experience',
    title: 'Clear awareness while the heart had stopped',
    teaser: 'A study of 344 cardiac arrest survivors in The Lancet.',
    body: [
      'Dutch cardiologist Pim van Lommel and his team followed 344 patients who were brought back to life after cardiac arrest, in 10 hospitals. 62 of them (18%) reported a near-death experience: peace, light, meeting people who had died, seeing their life again.',
      'In the paper, a nurse tells of a patient brought in unconscious, without a pulse. The nurse took out his dentures to put in a breathing tube. More than a week later the patient saw that nurse again, recognized him at once, said that the nurse knew where his dentures were, and described the cart they had been put on - things he could not have seen with his eyes closed and no pulse.',
      'Critics answer that a single story like this is hard to check. But it is told in a serious medical journal, by the people who were there.',
      'Science does not yet agree how to explain such reports. The team wrote that current ideas about the brain cannot easily explain clear awareness at a time when the brain is not working.',
      'A spiritual reading: consciousness may not be produced by the brain, but received through it - like music through a radio.',
    ],
    sources: [
      {
        label: 'van Lommel et al., The Lancet, 2001',
        url: 'https://doi.org/10.1016/S0140-6736(01)07100-8',
      },
      { label: 'Wikipedia: Pim van Lommel', url: 'https://en.wikipedia.org/wiki/Pim_van_Lommel' },
    ],
  },

  // ---------- Mind Over Matter ----------
  {
    id: 'placebo-surgery',
    topic: 'mind-matter',
    type: 'article',
    title: 'The surgery that did not happen - and still worked',
    teaser: 'Fake knee surgery helped as much as the real one.',
    health: true,
    body: [
      'In a famous study in The New England Journal of Medicine (2002), 180 people with knee pain were split into groups. Some got real knee surgery. Others got only small cuts in the skin, without any real operation - and did not know it.',
      'Over two years, the people with the fake surgery reported as much relief, and walked as well, as those with the real surgery.',
      'This is the placebo effect: what a person believes and expects can change what they feel in their body, in a measurable way.',
      'A spiritual reading: the mind is not a passenger in the body. It takes part in what the body does.',
    ],
    sources: [
      { label: 'Moseley et al., NEJM, 2002', url: 'https://doi.org/10.1056/NEJMoa013259' },
      { label: 'Wikipedia: Placebo', url: 'https://en.wikipedia.org/wiki/Placebo' },
    ],
  },
  {
    id: 'tummo-monks',
    topic: 'mind-matter',
    type: 'article',
    title: 'Monks who warm their bodies with the mind',
    teaser: 'Harvard researchers measured it with thermometers.',
    health: true,
    body: [
      'In 1982 a team led by Herbert Benson of Harvard published in Nature measurements of Tibetan monks who practice "g Tum-mo", a heat meditation. During the meditation, the temperature of their fingers and toes went up by as much as 8.3°C.',
      'A later study (Kozhevnikov and team, 2013) found that a forceful-breathing form of this practice, together with visualization, can raise the body\u2019s temperature up to 38.3\u00b0C - the range of a slight fever.',
      'A spiritual reading: focused attention can reach parts of the body that we were told work "on their own".',
    ],
    sources: [
      { label: 'Benson et al., Nature, 1982', url: 'https://doi.org/10.1038/295234a0' },
      { label: 'Wikipedia: Tummo', url: 'https://en.wikipedia.org/wiki/Tummo' },
    ],
  },
  {
    id: 'wim-hof-immune',
    topic: 'mind-matter',
    type: 'video',
    title: 'Training the "automatic" immune system',
    teaser: 'A study in PNAS: trained people reacted less to a bacterial toxin.',
    health: true,
    body: [
      'For a long time, the immune system was thought to be out of our conscious control. In 2014, researchers in the Netherlands (Kox and team, PNAS) trained 12 young, healthy men for 10 days in a method of breathing, cold exposure and meditation taught by Wim Hof.',
      'Then all volunteers were injected with a bacterial toxin that causes flu-like symptoms. The trained group had fewer symptoms and much lower levels of inflammation markers than the untrained group.',
      'Important: such breathing exercises can cause fainting. Never practice them in water, while driving, or without guidance.',
    ],
    video: {
      label: 'Search YouTube: Wim Hof immune system study',
      url: 'https://www.youtube.com/results?search_query=wim+hof+immune+system+study+radboud',
    },
    sources: [{ label: 'Kox et al., PNAS, 2014', url: 'https://doi.org/10.1073/pnas.1322174111' }],
  },

  // ---------- Beyond Nature ----------
  {
    id: 'ramban-no-nature',
    topic: 'beyond-nature',
    type: 'quote',
    title: 'There is no "nature" - only hidden miracles',
    teaser: 'The Ramban, 13th century.',
    quote:
      'A person has no share in the Torah of Moses until he believes that all our affairs and everything that happens to us are miracles - there is no "nature" or "way of the world" in them at all.',
    by: 'Ramban (Nachmanides), commentary on Exodus 13:16 (free translation)',
    original:
      '\u05e9\u05d0\u05d9\u05df \u05dc\u05d0\u05d3\u05dd \u05d7\u05dc\u05e7 \u05d1\u05ea\u05d5\u05e8\u05ea \u05de\u05e9\u05d4 \u05e8\u05d1\u05d9\u05e0\u05d5 \u05e2\u05d3 \u05e9\u05e0\u05d0\u05de\u05d9\u05df \u05d1\u05db\u05dc \u05d3\u05d1\u05e8\u05d9\u05e0\u05d5 \u05d5\u05de\u05e7\u05e8\u05d9\u05e0\u05d5 \u05e9\u05db\u05dc\u05dd \u05e0\u05e1\u05d9\u05dd \u05d0\u05d9\u05df \u05d1\u05d4\u05dd \u05d8\u05d1\u05e2 \u05d5\u05de\u05e0\u05d4\u05d2\u05d5 \u05e9\u05dc \u05e2\u05d5\u05dc\u05dd',
    body: [
      'The Ramban teaches that open miracles, like the splitting of the sea, are there to show us something about the everyday world too: what we call "nature" is a miracle that repeats itself so often that we stop noticing it.',
    ],
    sources: [
      { label: 'Ramban on Exodus 13:16 (Sefaria)', url: 'https://www.sefaria.org/Ramban_on_Exodus.13.16' },
    ],
  },
  {
    id: 'vinegar-burns',
    topic: 'beyond-nature',
    type: 'experience',
    title: 'The vinegar that burned all night',
    teaser: 'A story from the Talmud about who really makes the laws of nature.',
    original: '\u05de\u05d9 \u05e9\u05d0\u05de\u05e8 \u05dc\u05e9\u05de\u05df \u05d5\u05d9\u05d3\u05dc\u05d5\u05e7, \u05d4\u05d5\u05d0 \u05d9\u05d0\u05de\u05e8 \u05dc\u05d7\u05d5\u05de\u05e5 \u05d5\u05d9\u05d3\u05dc\u05d5\u05e7',
    body: [
      'The Talmud tells of Rabbi Chanina ben Dosa. One Friday evening he saw that his daughter was sad: by mistake she had filled the Shabbat lamp with vinegar instead of oil.',
      'He told her: "My daughter, why should it matter to you? The One who told oil to burn will tell vinegar to burn." The lamp burned the whole Shabbat, until they took light from it for Havdalah.',
      'The point of the story: oil burns not because of an independent "law", but because it was told to. The same word can tell vinegar.',
    ],
    sources: [{ label: 'Talmud, Taanit 25a (Sefaria)', url: 'https://www.sefaria.org/Taanit.25a' }],
  },

  // ---------- Quantum Glitches ----------
  {
    id: 'double-slit',
    topic: 'quantum',
    type: 'video',
    title: 'The double-slit experiment',
    teaser: 'One particle, two paths - until you measure it.',
    body: [
      'Shoot single electrons, one at a time, at a wall with two narrow slits. On the screen behind, a pattern slowly builds up that only waves can make - as if every electron went through both slits at once.',
      'But when you place a detector to find out which slit each electron goes through, the wave pattern disappears and the electrons behave like simple particles.',
      'To be precise: "observing" here means measuring - any interaction that records the path, not necessarily a human looking. Physicists still argue about what this means.',
      'A spiritual reading: at its base, reality is not a set of fixed things but possibilities, and something about knowing and measuring turns them into a definite world.',
    ],
    video: {
      label: 'Search YouTube: double slit experiment explained',
      url: 'https://www.youtube.com/results?search_query=double+slit+experiment+explained',
    },
    sources: [
      { label: 'Wikipedia: Double-slit experiment', url: 'https://en.wikipedia.org/wiki/Double-slit_experiment' },
    ],
  },
  {
    id: 'entanglement-nobel',
    topic: 'quantum',
    type: 'link',
    title: 'Nobel Prize 2022: reality is not "local"',
    teaser: 'Two particles stay connected, no matter how far apart.',
    body: [
      'Einstein called it "spooky action at a distance": two "entangled" particles behave as one system. Measure one, and you know the result of the other at once, even across great distances.',
      'In 2022, Alain Aspect, John Clauser and Anton Zeilinger won the Nobel Prize in Physics for experiments that showed this connection is real, and that it cannot be explained by hidden information the particles carried from the start.',
      'A spiritual reading: under the surface of separate things, the world is deeply one.',
    ],
    sources: [
      {
        label: 'The Nobel Prize in Physics 2022',
        url: 'https://www.nobelprize.org/prizes/physics/2022/summary/',
      },
      { label: 'Wikipedia: Quantum entanglement', url: 'https://en.wikipedia.org/wiki/Quantum_entanglement' },
    ],
  },

  // ---------- The Hidden World ----------
  {
    id: 'olam-helem',
    topic: 'hidden-world',
    type: 'article',
    title: 'Olam = hiding',
    teaser: 'In Hebrew, the word for "world" comes from the word for "concealment".',
    body: [
      'Hasidic teachings point out that the Hebrew word for world, "olam" (עולם), comes from the same root as "he’elem" (העלם) - hiding, concealment.',
      'Kabbalah teaches that before creation there was only the Infinite Light. For a world to exist, the light was "contracted" and hidden (tzimtzum), so that it would seem as if there is something besides it.',
      'So the world is not the opposite of the Divine - it is the Divine in hiding. The "glitches" in this app are places where the hiding wears thin.',
    ],
    sources: [{ label: 'Wikipedia: Tzimtzum', url: 'https://en.wikipedia.org/wiki/Tzimtzum' }],
  },
  {
    id: 'ein-od-milvado',
    topic: 'hidden-world',
    type: 'quote',
    title: 'There is none else',
    teaser: 'Ein od milvado - a verse at the heart of Jewish mysticism.',
    quote: 'There is none else besides Him.',
    by: 'Deuteronomy 4:35',
    body: [
      'The Baal Shem Tov and his students read this verse in its simplest, most radical sense: not only that there is no other god, but that there is nothing else at all. Everything that seems to exist on its own is a revelation of the One.',
    ],
    sources: [{ label: 'Deuteronomy 4:35 (Sefaria)', url: 'https://www.sefaria.org/Deuteronomy.4.35' }],
  },
];

export const typeLabel: Record<ItemType, string> = {
  article: 'ARTICLE',
  video: 'VIDEO',
  quote: 'QUOTE',
  experience: 'EXPERIENCE',
  link: 'LINK',
};

export const getTopic = (id: string) => topics.find((t) => t.id === id);
export const getItem = (id: string) => items.find((i) => i.id === id);
export const itemsOf = (topic: string) => items.filter((i) => i.topic === topic);

// The same item for the whole day, a different one the next day.
export function glitchOfTheDay(date = new Date()): Item {
  const day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000,
  );
  return items[day % items.length];
}
