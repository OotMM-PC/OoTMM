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

function behindDoors(places: any[], id: string): string[] {
  const byId = new Map<string, any>(places.map(place => [place.id, place]));
  const seen = new Set<string>();
  const queue = [id];
  while (queue.length > 0) {
    for (const link of byId.get(queue.pop()!).doors ?? []) {
      if (link.to !== id && !seen.has(link.to)) {
        seen.add(link.to);
        queue.push(link.to);
      }
    }
  }
  return [...seen].sort();
}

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

  it("lists the grottos, interiors and graves behind each area's doors", async () => {
    const artifact = JSON.parse(await generatePcSeed({ seed: 'wide-area-default', settings: {} }));
    const byName = new Map<string, any>(artifact.places.map((place: any) => [place.name, place]));
    const names = new Map<string, string>(artifact.places.map((place: any) => [place.id, place.name]));
    const included = (name: string) => behindDoors(artifact.places, byName.get(name).id).map(id => names.get(id));
    const neighbours = (name: string) => [...new Set<string>((byName.get(name).neighbours ?? []).map((link: any) => names.get(link.to)))].sort();

    expect(included('Hyrule Field')).toEqual(expect.arrayContaining([
      'Hyrule Field Fairy Fountain', 'Hyrule Field Grotto Near Market', 'Hyrule Field Southeast Grotto', 'Hyrule Field Open Grotto',
      'Hyrule Field Scrub Grotto', 'Hyrule Field Tektite Grotto', 'Hyrule Field Grotto Near Kakariko', 'Hyrule Field Grotto Near Gerudo Valley',
    ]));
    expect(included('Hyrule Field')).toHaveLength(8);
    expect(included('Market')).toEqual(expect.arrayContaining([
      'Back Alley House', "Dog Lady's House", 'Market Bazaar', 'Bombchu Bowling Alley', 'Bombchu Shop', 'Guard House',
      'Market Potion Shop', 'Market Shooting Gallery', 'Treasure Chest Game',
    ]));
    expect(included('Market')).not.toContain('Happy Mask Shop');
    expect(included('Market')).not.toContain('Temple of Time');
    expect(included('Graveyard')).toEqual(expect.arrayContaining(['Shield Grave', 'ReDead Grave', "Royal Family's Tomb", "Dampé's Grave and Windmill"]));
    expect(included('Termina Field').filter((name: string) => name.startsWith('Termina Field'))).toHaveLength(11);
    expect(included('Termina Field')).toContain('Astral Observatory');
    expect(included('East Clock Town')).toEqual(expect.arrayContaining(['Stock Pot Inn', 'Astral Observatory', "Mayor's Residence"]));
    expect(included('Ikana Graveyard')).toEqual(expect.arrayContaining(['Beneath the Graveyard', "Dampé's House"]));
    expect(included('Goron Village')).toEqual(expect.arrayContaining(['Goron Shrine', 'Goron Shop']));

    const includedIds = new Set<string>(artifact.places.flatMap((place: any) => (place.doors ?? []).map((link: any) => link.to)));
    for (const id of includedIds) {
      expect(id === 'dungeon:TCG' || !id.startsWith('dungeon:')).toBe(true);
    }
    expect([...includedIds].filter(id => byName.get(names.get(id)).doors).map(id => names.get(id))).toEqual(['Goron Shrine']);
    expect(byName.get("Dog Lady's House").doors).toBeUndefined();
    expect(byName.get('Market').doors).toContainEqual({ entrance: '', to: 'OOT_BACK_ALLEY_HOUSE2' });

    expect(neighbours('Hyrule Field')).toEqual(["Gerudo Valley", 'Kakariko Village', 'Lake Hylia', 'Lon Lon Ranch', 'Lost Woods', 'Market', "Zora's River"].sort());
    expect(neighbours('Kokiri Forest')).toEqual(['Deku Tree', 'Lost Woods'].sort());
    expect(neighbours('Deku Tree')).toEqual(['Kokiri Forest']);
    expect(neighbours('Termina Field')).toEqual([
      'East Clock Town', 'North Clock Town', 'South Clock Town', 'West Clock Town', 'Great Bay Coast', 'Milk Road',
      'Path to Mountain Village', 'Road to Ikana', 'Road to Southern Swamp',
    ].sort());
    expect(neighbours('Market')).toEqual(['Hyrule Castle', 'Hyrule Field', "Outside Ganon's Castle", 'Outside the Temple of Time'].sort());
    expect(neighbours('Woods of Mystery')).toEqual(['Southern Swamp']);
    expect(neighbours("Ganon's Castle")).toEqual(["Ganon's Tower", "Outside Ganon's Castle"].sort());
    expect(neighbours('Ancient Castle of Ikana')).toEqual(['Beneath the Well', 'Ikana Canyon'].sort());
    expect(neighbours('Hyrule Castle')).toEqual(['Castle Courtyard', 'Market'].sort());
    expect(byName.get('Hyrule Field').neighbours.find((link: any) => link.to === 'OOT_KAKARIKO_VILLAGE').entrance).toBe('OOT_KAKARIKO_FROM_FIELD');
  });

  it("follows the seed's shuffled entrances, across games", async () => {
    const settings = { erGrottos: 'full', erIndoors: 'full', erIndoorsMajor: true, erIndoorsExtra: true } as const;
    const artifact = JSON.parse(await generatePcSeed({ seed: 'wide-area-er', settings }));
    const names = new Map<string, string>(artifact.places.map((place: any) => [place.id, place.name]));
    const included = (name: string) => behindDoors(artifact.places, artifact.places.find((place: any) => place.name === name).id).map(id => names.get(id));

    expect(included('Hyrule Field')).toEqual([
      'Path to Snowhead Grotto', 'Ikana Graveyard Grotto', 'Termina Field Scrub Grotto', 'Death Mountain Crater Scrub Grotto',
      'Hyrule Field Tektite Grotto', 'Hyrule Field Grotto Near Kakariko', 'Kakariko ReDead Grotto', 'Shield Grave',
    ]);
    expect(included('Market')).toEqual([
      'Mountain Smithy', 'Ikana Fairy Fountain', 'Ghost Hut', "Mayor's Residence", "Magic Hags' Potion Shop", 'Stock Pot Inn',
      'Waterfall Rapids', "Dog Lady's House", 'Kokiri Shop',
    ]);
  });

  it("links each area to the areas its shuffled region exits lead to", async () => {
    const artifact = JSON.parse(await generatePcSeed({ seed: 'wide-area-regions', settings: { erRegions: 'full' } }));
    const field = artifact.places.find((place: any) => place.id === 'OOT_HYRULE_FIELD');
    const mapped = new Map<string, string>(artifact.entrances.map((e: any) => [e.from, e.to]));
    const links = field.neighbours.filter((link: any) => link.entrance !== 'OOT_MARKET_ENTRANCE_FROM_FIELD');

    expect(links.map((link: any) => link.entrance).sort()).toEqual([
      'OOT_GERUDO_VALLEY_FROM_FIELD', 'OOT_KAKARIKO_FROM_FIELD', 'OOT_LAKE_HYLIA_FROM_FIELD', 'OOT_LON_LON_RANCH_FROM_FIELD',
      'OOT_LOST_WOODS_BRIDGE_FROM_FIELD', 'OOT_ZORA_RIVER_FROM_FIELD',
    ]);
    expect(links.some((link: any) => mapped.get(link.entrance) !== link.entrance)).toBe(true);
    expect(field.doors.every((link: any) => !String(link.to).startsWith('dungeon:'))).toBe(true);
  });
});
