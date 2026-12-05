import { describe, expect, it } from 'vitest';

import { SCENES } from '@ootmm/core';

import { generatePcSeed } from '../lib/combo/pc-seed';

const EVERY_CHECK = {
  goldSkulltulaTokens: 'all',
  housesSkulltulaTokens: 'all',
  shufflePotsOot: 'all',
  shufflePotsMm: 'all',
  shuffleCratesOot: 'all',
  shuffleCratesMm: 'all',
  shuffleBarrelsMm: 'all',
  shuffleGrassOot: 'all',
  shuffleGrassMm: 'all',
  shuffleRocksMm: 'all',
  shuffleTreesMm: 'all',
  shuffleBushMm: 'all',
  shuffleSoilMm: 'all',
  shuffleFreeRupeesOot: 'all',
  shuffleFreeRupeesMm: 'all',
  shuffleFreeHeartsOot: 'all',
  shuffleWonderItemsOot: 'all',
  shuffleSnowballsMm: 'all',
  scrubShuffleOot: true,
  scrubShuffleMm: true,
  cowShuffleOot: true,
  cowShuffleMm: true,
  shuffleHivesOot: true,
  shuffleHivesMm: true,
  shuffleRocksOot: true,
  shuffleTFGrassMm: true,
  shuffleTreesOot: true,
  shuffleBushOot: true,
  shuffleSoilOot: true,
  shuffleFreeHeartsMm: true,
  shuffleWonderItemsMm: true,
  shuffleButterfliesOot: true,
  shuffleButterfliesMm: true,
  shuffleRedBouldersOot: true,
  shuffleRedBouldersMm: true,
  shuffleFrogsRupeesOot: true,
  shuffleLotteryMm: true,
  shuffleIciclesOot: true,
  shuffleIciclesMm: true,
  shuffleRedIceOot: true,
  shuffleMaskTrades: true,
  shuffleMerchantsOot: true,
  shuffleMerchantsMm: true,
  pondFishShuffle: true,
  divingGameRupeeShuffle: true,
  fairyFountainFairyShuffleOot: true,
  fairyFountainFairyShuffleMm: true,
  fairySpotShuffleOot: true,
  eggShuffle: true,
  shopShuffleOot: 'full',
  shopShuffleMm: 'full',
  owlShuffle: 'anywhere',
  townFairyShuffle: 'anywhere',
  strayFairyChestShuffle: 'anywhere',
  strayFairyOtherShuffle: 'anywhere',
  silverRupeeShuffle: 'anywhere',
  erBoss: 'full',
  erDungeons: 'full',
  erMajorDungeons: true,
  erMinorDungeons: true,
  erGrottos: 'full',
} as const;

const KEYED_SCENES = new Set([
  `oot:${SCENES.OOT_GROTTOS}`,
  `oot:${SCENES.OOT_FAIRY_FOUNTAIN}`,
  `oot:${SCENES.OOT_GREAT_FAIRY_FOUNTAIN_UPGRADES}`,
  `oot:${SCENES.OOT_GREAT_FAIRY_FOUNTAIN_SPELLS}`,
  `oot:${SCENES.OOT_BAZAAR}`,
  `oot:${SCENES.OOT_SHOOTING_GALLERY}`,
  `mm:${SCENES.MM_GROTTOS}`,
  `mm:${SCENES.MM_FAIRY_FOUNTAIN}`,
]);

const BOSS_LAIRS = [
  `oot:${SCENES.OOT_LAIR_GOHMA}`, `oot:${SCENES.OOT_LAIR_KING_DODONGO}`, `oot:${SCENES.OOT_LAIR_BARINADE}`,
  `oot:${SCENES.OOT_LAIR_PHANTOM_GANON}`, `oot:${SCENES.OOT_LAIR_VOLVAGIA}`, `oot:${SCENES.OOT_LAIR_MORPHA}`,
  `oot:${SCENES.OOT_LAIR_TWINROVA}`, `oot:${SCENES.OOT_LAIR_BONGO_BONGO}`, `mm:${SCENES.MM_LAIR_ODOLWA}`,
  `mm:${SCENES.MM_LAIR_GOHT}`, `mm:${SCENES.MM_LAIR_GYORG}`, `mm:${SCENES.MM_LAIR_TWINMOLD}`,
];

describe('pc seed places', () => {
  it('places every check of a fully shuffled seed exactly where it is', async () => {
    const artifact = JSON.parse(await generatePcSeed({ seed: 'pc-places-every-check', settings: EVERY_CHECK }));
    const places = new Map<string, any>(artifact.places.map((place: any) => [place.id, place]));
    const placement = (name: string) => artifact.placements.find((p: any) => p.checkName === name);
    const placeOf = (name: string) => placement(name).checkPlaces.map((id: string) => places.get(id));

    expect(artifact.placements.length).toBeGreaterThan(4500);
    for (const p of artifact.placements) {
      expect(typeof p.checkRegion).toBe('string');
      if (p.checkPlaces === undefined) {
        expect(['OOT Hatch Chicken', 'OOT Hatch Pocket Cucco', 'MM Oath to Order']).toContain(p.checkName);
        continue;
      }
      expect(p.checkPlaces.length).toBeGreaterThan(0);
      p.checkPlaces.forEach((id: string) => expect(places.has(id)).toBe(true));
    }

    const keys = new Set<string>();
    for (const place of places.values()) {
      for (const scene of place.scenes) {
        const sceneKey = `${scene.game}:${scene.scene}`;
        const key = `${sceneKey}:${place.instance ?? '-'}:${place.room ?? '-'}:${place.entrance ?? '-'}`;
        expect(keys.has(key)).toBe(false);
        keys.add(key);
        const keyed = place.instance !== undefined || place.room !== undefined || place.entrance !== undefined;
        expect(keyed).toBe(KEYED_SCENES.has(sceneKey));
      }
    }

    for (const lair of BOSS_LAIRS) {
      const owners = [...places.values()].filter(place => place.scenes.some((s: any) => `${s.game}:${s.scene}` === lair));
      expect(owners).toHaveLength(1);
      expect(owners[0].id.startsWith('dungeon:')).toBe(true);
    }

    expect(placeOf('OOT Kokiri Forest Cow').map(p => p.name)).toEqual(["Link's House"]);
    expect(placeOf('OOT Kakariko Potion Shop Buy Blue Potion').map(p => p.name)).toEqual(["Granny's Potion Shop"]);
    expect(placeOf('OOT Spirit Temple Mirror Shield').map(p => p.name)).toEqual(['Desert Colossus']);
    expect(placeOf('MM Snowhead Owl Statue').map(p => p.name)).toEqual(['Snowhead']);
    expect(placeOf('MM Zora Cape Pot Game 1').map(p => p.name)).toEqual(['Zora Cape']);
    expect(placeOf('OOT Kokiri Forest Storms Grotto')[0]).toMatchObject({ instance: 0x06, scenes: [{ game: 'oot', scene: SCENES.OOT_GROTTOS }] });
    expect(placeOf('MM Termina Field Cow Front')[0]).toMatchObject({ instance: 0x0e });
    expect(placeOf('MM Great Bay Coast Cow Front')[0]).toMatchObject({ instance: 0x0f });
    expect(placeOf('OOT Market Bazaar Item 1')[0]).toMatchObject({ name: 'Market Bazaar', entrance: 0x52c });
    expect(placeOf('OOT Kakariko Bazaar Item 1')[0]).toMatchObject({ name: 'Kakariko Bazaar', entrance: 0x0b7 });
    expect(placeOf('MM Termina Field Gossip Stones HP').map(p => p.room)).toEqual([0, 1, 2, 3]);
    expect(placeOf('MM Stone Tower Temple Inverted Entrance Chest')[0].id).toBe('dungeon:ST');
  });
});
