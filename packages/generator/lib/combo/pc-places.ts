import type { Entrance, Game } from '@ootmm/core';
import type { World } from '@ootmm/logic';

import { ENTRANCES, POOL, SCENES, WORLD } from '@ootmm/core';

export type PcSeedPlaceScene = {
  game: Game;
  scene: number;
};

export type PcSeedPlace = {
  id: string;
  game: Game;
  name: string;
  scenes: PcSeedPlaceScene[];
  instance?: number;
  room?: number;
  entrance?: number;
  doors?: PcSeedPlaceLink[];
  neighbours?: PcSeedPlaceLink[];
};

export type PcSeedPlaceLink = {
  entrance: string;
  to: string;
};

type SceneName = keyof typeof SCENES;

type DungeonPlace = {
  name: string;
  scenes: SceneName[];
  lair?: SceneName;
};

type KeyedPlace = {
  name: string;
  scene: SceneName;
  instance?: number;
  room?: number;
  entrance?: number;
};

const DUNGEON_PLACES: { [dungeon: string]: DungeonPlace } = {
  DT: { name: 'Deku Tree', scenes: ['OOT_DEKU_TREE'], lair: 'OOT_LAIR_GOHMA' },
  DC: { name: "Dodongo's Cavern", scenes: ['OOT_DODONGO_CAVERN'], lair: 'OOT_LAIR_KING_DODONGO' },
  JJ: { name: "Jabu-Jabu's Belly", scenes: ['OOT_INSIDE_JABU_JABU'], lair: 'OOT_LAIR_BARINADE' },
  Forest: { name: 'Forest Temple', scenes: ['OOT_TEMPLE_FOREST'], lair: 'OOT_LAIR_PHANTOM_GANON' },
  Fire: { name: 'Fire Temple', scenes: ['OOT_TEMPLE_FIRE'], lair: 'OOT_LAIR_VOLVAGIA' },
  Water: { name: 'Water Temple', scenes: ['OOT_TEMPLE_WATER'], lair: 'OOT_LAIR_MORPHA' },
  Spirit: { name: 'Spirit Temple', scenes: ['OOT_TEMPLE_SPIRIT'], lair: 'OOT_LAIR_TWINROVA' },
  Shadow: { name: 'Shadow Temple', scenes: ['OOT_TEMPLE_SHADOW'], lair: 'OOT_LAIR_BONGO_BONGO' },
  BotW: { name: 'Bottom of the Well', scenes: ['OOT_BOTTOM_OF_THE_WELL'] },
  IC: { name: 'Ice Cavern', scenes: ['OOT_ICE_CAVERN'] },
  GTG: { name: 'Gerudo Training Ground', scenes: ['OOT_GERUDO_TRAINING_GROUND'] },
  GF: { name: "Thieves' Hideout", scenes: ['OOT_THIEVES_HIDEOUT'] },
  Ganon: { name: "Ganon's Castle", scenes: ['OOT_INSIDE_GANON_CASTLE', 'OOT_INSIDE_GANON_CASTLE_COLLAPSING'] },
  Tower: { name: "Ganon's Tower", scenes: ['OOT_GANON_TOWER', 'OOT_GANON_TOWER_COLLAPSING', 'OOT_TOWER_COLLAPSE_EXTERIOR', 'OOT_LAIR_GANONDORF', 'OOT_GANON_BATTLE_ARENA'] },
  TCG: { name: 'Treasure Chest Game', scenes: ['OOT_TREASURE_SHOP'] },
  WF: { name: 'Woodfall Temple', scenes: ['MM_TEMPLE_WOODFALL'], lair: 'MM_LAIR_ODOLWA' },
  SH: { name: 'Snowhead Temple', scenes: ['MM_TEMPLE_SNOWHEAD'], lair: 'MM_LAIR_GOHT' },
  GB: { name: 'Great Bay Temple', scenes: ['MM_TEMPLE_GREAT_BAY'], lair: 'MM_LAIR_GYORG' },
  ST: { name: 'Stone Tower Temple', scenes: ['MM_TEMPLE_STONE_TOWER', 'MM_TEMPLE_STONE_TOWER_INVERTED'] },
  IST: { name: 'Stone Tower Temple', scenes: [], lair: 'MM_LAIR_TWINMOLD' },
  SSH: { name: 'Swamp Spider House', scenes: ['MM_SPIDER_HOUSE_SWAMP'] },
  OSH: { name: 'Ocean Spider House', scenes: ['MM_SPIDER_HOUSE_OCEAN'] },
  BtW: { name: 'Beneath the Well', scenes: ['MM_BENEATH_THE_WELL'] },
  ACoI: { name: 'Ancient Castle of Ikana', scenes: ['MM_CASTLE_IKANA', 'MM_LAIR_IKANA'] },
  SS: { name: 'Secret Shrine', scenes: ['MM_SECRET_SHRINE'] },
  PF: { name: "Pirates' Fortress", scenes: ['MM_PIRATE_FORTRESS_ENTRANCE', 'MM_PIRATE_FORTRESS_EXTERIOR', 'MM_PIRATE_FORTRESS_INTERIOR'] },
  Moon: { name: 'Clock Tower Roof', scenes: ['MM_CLOCK_TOWER_ROOFTOP'] },
};

const DUNGEON_PLACE_ALIASES: { [dungeon: string]: string } = { IST: 'ST', BtWE: 'BtW' };

const SCENE_PLACES: [string, SceneName[]][] = [
  ['Market', ['OOT_MARKET_CHILD_DAY', 'OOT_MARKET_CHILD_NIGHT', 'OOT_MARKET_ADULT', 'OOT_MARKET_ENTRANCE_CHILD_DAY', 'OOT_MARKET_ENTRANCE_CHILD_NIGHT', 'OOT_MARKET_ENTRANCE_ADULT', 'OOT_BACK_ALLEY_DAY', 'OOT_BACK_ALLEY_NIGHT']],
  ['Outside the Temple of Time', ['OOT_TEMPLE_OF_TIME_EXTERIOR_CHILD_DAY', 'OOT_TEMPLE_OF_TIME_EXTERIOR_CHILD_NIGHT', 'OOT_TEMPLE_OF_TIME_EXTERIOR_ADULT']],
  ["Know-It-All Brothers' House", ['OOT_KOKIRI_KNOW_IT_ALL']],
  ['House of Twins', ['OOT_KOKIRI_TWINS']],
  ["Mido's House", ['OOT_KOKIRI_MIDO']],
  ["Saria's House", ['OOT_KOKIRI_SARIA']],
  ["Carpenter Boss's House", ['OOT_CARPENTER_BOSS_HOUSE']],
  ['Back Alley House', ['OOT_BACK_ALLEY_HOUSE']],
  ["Dog Lady's House", ['OOT_BACK_ALLEY_HOUSE2']],
  ['Kokiri Shop', ['OOT_KOKIRI_SHOP']],
  ['Goron Shop', ['OOT_GORON_SHOP']],
  ['Zora Shop', ['OOT_ZORA_SHOP']],
  ['Kakariko Potion Shop', ['OOT_KAKARIKO_POTION_SHOP']],
  ['Market Potion Shop', ['OOT_MARKET_POTION_SHOP']],
  ['Bombchu Shop', ['OOT_BOMBCHU_SHOP']],
  ['Happy Mask Shop', ['OOT_HAPPY_MASK_SHOP']],
  ["Link's House", ['OOT_LINK_HOUSE']],
  ['Lon Lon Ranch Stables', ['OOT_STABLE']],
  ["Impa's House", ['OOT_IMPA_HOUSE']],
  ['Lakeside Laboratory', ['OOT_LABORATORY']],
  ["Carpenters' Tent", ['OOT_CARPENTER_TENT']],
  ["Gravekeeper's Hut", ['OOT_GRAVEKEEPER_HUT']],
  ['ReDead Grave', ['OOT_TOMB_REDEAD']],
  ['Shield Grave', ['OOT_TOMB_FAIRY']],
  ["Royal Family's Tomb", ['OOT_TOMB_ROYAL']],
  ['Temple of Time', ['OOT_TEMPLE_OF_TIME']],
  ['Chamber of the Sages', ['OOT_CHAMBER_OF_THE_SAGES']],
  ['Hyrule Castle', ['OOT_HYRULE_CASTLE', 'OOT_CASTLE_MAZE_DAY', 'OOT_CASTLE_MAZE_NIGHT']],
  ["Dampé's Grave and Windmill", ['OOT_TOMB_DAMPE_WINDMILL']],
  ['Fishing Pond', ['OOT_FISHING_POND']],
  ['Castle Courtyard', ['OOT_CASTLE_COURTYARD']],
  ['Bombchu Bowling Alley', ['OOT_BOMBCHU_BOWLING_ALLEY']],
  ['Lon Lon Ranch House', ['OOT_RANCH_HOUSE_SILO']],
  ['Guard House', ['OOT_GUARD_HOUSE']],
  ["Granny's Potion Shop", ['OOT_GRANNY_POTION_SHOP']],
  ['House of Skulltula', ['OOT_HOUSE_OF_SKULLTULA']],
  ['Hyrule Field', ['OOT_HYRULE_FIELD']],
  ['Kakariko Village', ['OOT_KAKARIKO_VILLAGE']],
  ['Graveyard', ['OOT_GRAVEYARD']],
  ["Zora's River", ['OOT_ZORA_RIVER']],
  ['Kokiri Forest', ['OOT_KOKIRI_FOREST']],
  ['Sacred Forest Meadow', ['OOT_SACRED_FOREST_MEADOW']],
  ['Lake Hylia', ['OOT_LAKE_HYLIA']],
  ["Zora's Domain", ['OOT_ZORA_DOMAIN']],
  ["Zora's Fountain", ['OOT_ZORA_FOUNTAIN']],
  ['Gerudo Valley', ['OOT_GERUDO_VALLEY']],
  ['Lost Woods', ['OOT_LOST_WOODS']],
  ['Desert Colossus', ['OOT_DESERT_COLOSSUS']],
  ["Gerudo's Fortress", ['OOT_GERUDO_FORTRESS']],
  ['Haunted Wasteland', ['OOT_HAUNTED_WASTELAND']],
  ['Death Mountain Trail', ['OOT_DEATH_MOUNTAIN_TRAIL']],
  ['Death Mountain Crater', ['OOT_DEATH_MOUNTAIN_CRATER']],
  ['Goron City', ['OOT_GORON_CITY']],
  ['Lon Lon Ranch', ['OOT_LON_LON_RANCH']],
  ["Outside Ganon's Castle", ['OOT_GANON_CASTLE_EXTERIOR']],
  ['Southern Swamp', ['MM_SOUTHERN_SWAMP', 'MM_SOUTHERN_SWAMP_CLEAR']],
  ['Magic Hags\' Potion Shop', ['MM_POTION_SHOP']],
  ['Moon', ['MM_MOON', 'MM_MOON_DEKU', 'MM_MOON_GORON', 'MM_MOON_LINK', 'MM_MOON_ZORA', 'MM_LAIR_MAJORA']],
  ['Beneath the Graveyard', ['MM_BENEATH_THE_GRAVEYARD']],
  ['Curiosity Shop', ['MM_CURIOSITY_SHOP']],
  ['Romani Ranch Barn and House', ['MM_RANCH_HOUSE_BARN']],
  ['Honey & Darling', ['MM_HONEY_DARLING']],
  ["Mayor's Residence", ['MM_MAYOR_HOUSE']],
  ['Ikana Canyon', ['MM_IKANA_CANYON']],
  ['Milk Bar', ['MM_MILK_BAR']],
  ['Treasure Chest Shop', ['MM_TREASURE_SHOP']],
  ['Path to Mountain Village', ['MM_PATH_MOUNTAIN_VILLAGE']],
  ['Deku Playground', ['MM_DEKU_PLAYGROUND']],
  ['Town Shooting Gallery', ['MM_SHOOTING_GALLERY']],
  ['Milk Road', ['MM_MILK_ROAD']],
  ['Swamp Shooting Gallery', ['MM_SHOOTING_GALLERY_SWAMP']],
  ['Pinnacle Rock', ['MM_PINNACLE_ROCK']],
  ['Astral Observatory', ['MM_OBSERVATORY']],
  ['Deku Palace', ['MM_DEKU_PALACE']],
  ['Mountain Smithy', ['MM_BLACKSMITH']],
  ['Termina Field', ['MM_TERMINA_FIELD']],
  ['Post Office', ['MM_POST_OFFICE']],
  ['Marine Research Lab', ['MM_LABORATORY']],
  ["Dampé's House", ['MM_DAMPE_HOUSE']],
  ['Goron Shrine', ['MM_GORON_SHRINE']],
  ['Zora Hall', ['MM_ZORA_HALL']],
  ['Trading Post', ['MM_TRADING_POST']],
  ['Romani Ranch', ['MM_ROMANI_RANCH']],
  ['Great Bay Coast', ['MM_GREAT_BAY_COAST']],
  ['Zora Cape', ['MM_ZORA_CAPE']],
  ['Lottery Shop', ['MM_LOTTERY']],
  ["Fisherman's Hut", ['MM_FISHERMAN_HUT']],
  ['Goron Shop', ['MM_GORON_SHOP']],
  ["Deku King's Chamber", ['MM_DEKU_KING_CHAMBER']],
  ['Road to Southern Swamp', ['MM_ROAD_SOUTHERN_SWAMP']],
  ['Doggy Racetrack', ['MM_DOG_RACETRACK']],
  ['Cucco Shack', ['MM_CUCCO_SHACK']],
  ['Ikana Graveyard', ['MM_IKANA_GRAVEYARD']],
  ['Woodfall', ['MM_WOODFALL']],
  ['Goron Village', ['MM_GORON_VILLAGE_WINTER', 'MM_GORON_VILLAGE_SPRING']],
  ['Waterfall Rapids', ['MM_WATERFALL_RAPIDS']],
  ['Zora Hall Rooms', ['MM_ZORA_HALL_ROOMS']],
  ['Goron Graveyard', ['MM_GORON_GRAVEYARD']],
  ["Sakon's Hideout", ['MM_SAKON_HIDEOUT']],
  ['Mountain Village', ['MM_MOUNTAIN_VILLAGE_WINTER', 'MM_MOUNTAIN_VILLAGE_SPRING']],
  ['Ghost Hut', ['MM_GHOST_HUT']],
  ['Deku Shrine', ['MM_DEKU_SHRINE']],
  ['Road to Ikana', ['MM_ROAD_IKANA']],
  ['Swordsman\'s School', ['MM_SWORDSMAN_SCHOOL']],
  ['Music Box House', ['MM_MUSIC_BOX_HOUSE']],
  ['Tourist Information', ['MM_TOURIST_INFORMATION']],
  ['Stone Tower', ['MM_STONE_TOWER', 'MM_STONE_TOWER_INVERTED']],
  ['Path to Snowhead', ['MM_PATH_SNOWHEAD']],
  ['Snowhead', ['MM_SNOWHEAD']],
  ['Twin Islands', ['MM_TWIN_ISLANDS_WINTER', 'MM_TWIN_ISLANDS_SPRING']],
  ['Stock Pot Inn', ['MM_STOCK_POT_INN']],
  ['Clock Tower', ['MM_CLOCK_TOWER_INTERIOR']],
  ['Woods of Mystery', ['MM_WOODS_MYSTERY']],
  ['Bomb Shop', ['MM_BOMB_SHOP']],
  ["Giants' Chamber", ['MM_GIANT_CHAMBER']],
  ['Gorman Track', ['MM_GORMAN_TRACK']],
  ['Goron Racetrack', ['MM_GORON_RACETRACK']],
  ['East Clock Town', ['MM_CLOCK_TOWN_EAST']],
  ['West Clock Town', ['MM_CLOCK_TOWN_WEST']],
  ['North Clock Town', ['MM_CLOCK_TOWN_NORTH']],
  ['South Clock Town', ['MM_CLOCK_TOWN_SOUTH']],
  ['Laundry Pool', ['MM_LAUNDRY_POOL']],
];

const KEYED_PLACES: { [area: string]: KeyedPlace } = {
  'OOT Hyrule Field Grotto Near Market': { name: 'Hyrule Field Grotto Near Market', scene: 'OOT_GROTTOS', instance: 0x01 },
  'OOT Hyrule Field Southeast Grotto': { name: 'Hyrule Field Southeast Grotto', scene: 'OOT_GROTTOS', instance: 0x02 },
  'OOT Hyrule Field Open Grotto': { name: 'Hyrule Field Open Grotto', scene: 'OOT_GROTTOS', instance: 0x03 },
  'OOT Kakariko Generic Grotto': { name: 'Kakariko Grotto', scene: 'OOT_GROTTOS', instance: 0x04 },
  'OOT Zora River Open Grotto': { name: "Zora's River Open Grotto", scene: 'OOT_GROTTOS', instance: 0x05 },
  'OOT Kokiri Forest Storms Grotto': { name: 'Kokiri Forest Storms Grotto', scene: 'OOT_GROTTOS', instance: 0x06 },
  'OOT Lost Woods Generic Grotto': { name: 'Lost Woods Grotto', scene: 'OOT_GROTTOS', instance: 0x07 },
  'OOT Death Mountain Storms Grotto': { name: 'Death Mountain Trail Storms Grotto', scene: 'OOT_GROTTOS', instance: 0x08 },
  'OOT Death Mountain Crater Generic Grotto': { name: 'Death Mountain Crater Grotto', scene: 'OOT_GROTTOS', instance: 0x09 },
  'OOT Sacred Meadow Storms Grotto': { name: 'Sacred Forest Meadow Storms Grotto', scene: 'OOT_GROTTOS', instance: 0x0a },
  'OOT Zora River Storms Grotto': { name: "Zora's River Storms Grotto", scene: 'OOT_GROTTOS', instance: 0x0b },
  'OOT Gerudo Valley Storms Grotto': { name: 'Gerudo Valley Storms Grotto', scene: 'OOT_GROTTOS', instance: 0x0c },
  'OOT Desert Colossus Grotto': { name: 'Desert Colossus Grotto', scene: 'OOT_GROTTOS', instance: 0x0d },
  'OOT Lon Lon Ranch Grotto': { name: 'Lon Lon Ranch Grotto', scene: 'OOT_GROTTOS', instance: 0x0e },
  'OOT Goron City Grotto': { name: 'Goron City Grotto', scene: 'OOT_GROTTOS', instance: 0x0f },
  'OOT Death Mountain Crater Scrub Grotto': { name: 'Death Mountain Crater Scrub Grotto', scene: 'OOT_GROTTOS', instance: 0x10 },
  'OOT Lake Hylia Grotto': { name: 'Lake Hylia Grotto', scene: 'OOT_GROTTOS', instance: 0x11 },
  'OOT Hyrule Field Scrub Grotto': { name: 'Hyrule Field Scrub Grotto', scene: 'OOT_GROTTOS', room: 0x01 },
  'OOT ReDead Grotto': { name: 'Kakariko ReDead Grotto', scene: 'OOT_GROTTOS', room: 0x02 },
  'OOT Death Mountain Cow Grotto': { name: 'Death Mountain Trail Cow Grotto', scene: 'OOT_GROTTOS', room: 0x03 },
  'OOT Hyrule Field Grotto Near GV': { name: 'Hyrule Field Grotto Near Gerudo Valley', scene: 'OOT_GROTTOS', room: 0x04 },
  'OOT Octorok Grotto': { name: 'Gerudo Valley Octorok Grotto', scene: 'OOT_GROTTOS', room: 0x05 },
  'OOT Lost Woods Scrub Grotto': { name: 'Lost Woods Scrub Grotto', scene: 'OOT_GROTTOS', room: 0x06 },
  'OOT Wolfos Grotto': { name: 'Sacred Forest Meadow Wolfos Grotto', scene: 'OOT_GROTTOS', room: 0x07 },
  'OOT Hyrule Castle Grotto': { name: 'Hyrule Castle Grotto', scene: 'OOT_GROTTOS', room: 0x08 },
  'OOT Hyrule Field Tektite Grotto': { name: 'Hyrule Field Tektite Grotto', scene: 'OOT_GROTTOS', room: 0x0a },
  'OOT Deku Theater': { name: 'Deku Theater', scene: 'OOT_GROTTOS', room: 0x0b },
  'OOT Hyrule Field Grotto Near Kak': { name: 'Hyrule Field Grotto Near Kakariko', scene: 'OOT_GROTTOS', room: 0x0d },
  'OOT Sacred Meadow Fairy Grotto': { name: 'Sacred Forest Meadow Fairy Fountain', scene: 'OOT_FAIRY_FOUNTAIN', instance: 0x12 },
  'OOT Hyrule Field Fairy Grotto': { name: 'Hyrule Field Fairy Fountain', scene: 'OOT_FAIRY_FOUNTAIN', instance: 0x13 },
  'OOT Zora River Boulder Grotto': { name: "Zora's River Fairy Fountain", scene: 'OOT_FAIRY_FOUNTAIN', instance: 0x14 },
  'OOT Zora Domain Grotto': { name: "Zora's Domain Fairy Fountain", scene: 'OOT_FAIRY_FOUNTAIN', instance: 0x15 },
  'OOT Gerudo Fortress Grotto': { name: "Gerudo's Fortress Fairy Fountain", scene: 'OOT_FAIRY_FOUNTAIN', instance: 0x16 },
  'OOT Fairy Fountain Magic': { name: 'Death Mountain Trail Great Fairy Fountain', scene: 'OOT_GREAT_FAIRY_FOUNTAIN_UPGRADES', instance: 0x17 },
  'OOT Fairy Fountain Double Magic': { name: 'Death Mountain Crater Great Fairy Fountain', scene: 'OOT_GREAT_FAIRY_FOUNTAIN_UPGRADES', instance: 0x18 },
  'OOT Fairy Fountain Defense': { name: "Great Fairy Fountain Outside Ganon's Castle", scene: 'OOT_GREAT_FAIRY_FOUNTAIN_UPGRADES', instance: 0x19 },
  'OOT Fairy Fountain Farore': { name: "Zora's Fountain Great Fairy Fountain", scene: 'OOT_GREAT_FAIRY_FOUNTAIN_SPELLS', instance: 0x1a },
  'OOT Fairy Fountain Din': { name: 'Hyrule Castle Great Fairy Fountain', scene: 'OOT_GREAT_FAIRY_FOUNTAIN_SPELLS', instance: 0x1b },
  'OOT Fairy Fountain Nayru': { name: 'Desert Colossus Great Fairy Fountain', scene: 'OOT_GREAT_FAIRY_FOUNTAIN_SPELLS', instance: 0x1c },
  'OOT Market Bazaar': { name: 'Market Bazaar', scene: 'OOT_BAZAAR', entrance: 0x52c },
  'OOT Market Bazaar Items': { name: 'Market Bazaar', scene: 'OOT_BAZAAR', entrance: 0x52c },
  'OOT Kakariko Bazaar': { name: 'Kakariko Bazaar', scene: 'OOT_BAZAAR', entrance: 0x0b7 },
  'OOT Shooting Gallery Child': { name: 'Market Shooting Gallery', scene: 'OOT_SHOOTING_GALLERY', entrance: 0x16d },
  'OOT Shooting Gallery Adult': { name: 'Kakariko Shooting Gallery', scene: 'OOT_SHOOTING_GALLERY', entrance: 0x03b },
  'MM Path to Snowhead Grotto': { name: 'Path to Snowhead Grotto', scene: 'MM_GROTTOS', instance: 0x01 },
  'MM Ikana Valley Grotto': { name: 'Ikana Canyon Grotto', scene: 'MM_GROTTOS', instance: 0x02 },
  'MM Zora Cape Grotto': { name: 'Zora Cape Grotto', scene: 'MM_GROTTOS', instance: 0x03 },
  'MM Road to Ikana Grotto': { name: 'Road to Ikana Grotto', scene: 'MM_GROTTOS', instance: 0x04 },
  'MM Great Bay Grotto': { name: 'Great Bay Coast Grotto', scene: 'MM_GROTTOS', instance: 0x05 },
  'MM Ikana Graveyard Grotto': { name: 'Ikana Graveyard Grotto', scene: 'MM_GROTTOS', instance: 0x06 },
  'MM Twin Islands Ramp Grotto': { name: 'Twin Islands Ramp Grotto', scene: 'MM_GROTTOS', instance: 0x07 },
  'MM Pillar Grotto': { name: 'Termina Field Pillar Grotto', scene: 'MM_GROTTOS', instance: 0x08 },
  'MM Mountain Village Grotto': { name: 'Mountain Village Grotto', scene: 'MM_GROTTOS', instance: 0x09 },
  'MM Woods of Mystery Grotto': { name: 'Woods of Mystery Grotto', scene: 'MM_GROTTOS', instance: 0x0a },
  'MM Southern Swamp Grotto': { name: 'Southern Swamp Grotto', scene: 'MM_GROTTOS', instance: 0x0b },
  'MM Road to Southern Swamp Grotto': { name: 'Road to Southern Swamp Grotto', scene: 'MM_GROTTOS', instance: 0x0c },
  'MM Grass Grotto': { name: 'Termina Field Tall Grass Grotto', scene: 'MM_GROTTOS', instance: 0x0d },
  'MM Termina Field Cow Grotto': { name: 'Termina Field Cow Grotto', scene: 'MM_GROTTOS', instance: 0x0e },
  'MM Great Bay Cow Grotto': { name: 'Great Bay Coast Cow Grotto', scene: 'MM_GROTTOS', instance: 0x0f },
  'MM Ocean Gossip Grotto': { name: 'Termina Field Ocean Gossip Grotto', scene: 'MM_GROTTOS', room: 0x00 },
  'MM Swamp Gossip Grotto': { name: 'Termina Field Swamp Gossip Grotto', scene: 'MM_GROTTOS', room: 0x01 },
  'MM Canyon Gossip Grotto': { name: 'Termina Field Canyon Gossip Grotto', scene: 'MM_GROTTOS', room: 0x02 },
  'MM Mountain Gossip Grotto': { name: 'Termina Field Mountain Gossip Grotto', scene: 'MM_GROTTOS', room: 0x03 },
  'MM Lone Peak Shrine': { name: 'Lone Peak Shrine', scene: 'MM_GROTTOS', room: 0x05 },
  'MM Dodongo Grotto': { name: 'Termina Field Dodongo Grotto', scene: 'MM_GROTTOS', room: 0x07 },
  'MM Scrub Grotto': { name: 'Termina Field Scrub Grotto', scene: 'MM_GROTTOS', room: 0x09 },
  'MM Bio Baba Grotto': { name: 'Termina Field Bio Baba Grotto', scene: 'MM_GROTTOS', room: 0x0b },
  'MM Deku Palace Beans Grotto': { name: 'Deku Palace Bean Grotto', scene: 'MM_GROTTOS', room: 0x0c },
  'MM Deku Palace Beans Grotto Butterflies': { name: 'Deku Palace Bean Grotto', scene: 'MM_GROTTOS', room: 0x0c },
  'MM Peahat Grotto': { name: 'Termina Field Peahat Grotto', scene: 'MM_GROTTOS', room: 0x0d },
  'MM Twin Islands Frozen Grotto': { name: 'Twin Islands Frozen Grotto', scene: 'MM_GROTTOS', room: 0x0e },
  'MM Clock Town Fairy Fountain': { name: 'Clock Town Fairy Fountain', scene: 'MM_FAIRY_FOUNTAIN', room: 0x00 },
  'MM Woodfall Fairy Fountain': { name: 'Woodfall Fairy Fountain', scene: 'MM_FAIRY_FOUNTAIN', room: 0x01 },
  'MM Snowhead Fairy Fountain': { name: 'Snowhead Fairy Fountain', scene: 'MM_FAIRY_FOUNTAIN', room: 0x02 },
  'MM Great Bay Fairy Fountain': { name: 'Great Bay Fairy Fountain', scene: 'MM_FAIRY_FOUNTAIN', room: 0x03 },
  'MM Ikana Fairy Fountain': { name: 'Ikana Fairy Fountain', scene: 'MM_FAIRY_FOUNTAIN', room: 0x04 },
};

const AREA_SCENES: { [area: string]: SceneName } = {
  'OOT Link\'s House': 'OOT_LINK_HOUSE',
  'OOT Impa House Front': 'OOT_IMPA_HOUSE',
  'OOT Impa House Back': 'OOT_IMPA_HOUSE',
  'OOT Lon Lon Ranch Stables': 'OOT_STABLE',
  'OOT Lon Lon Ranch Silo': 'OOT_RANCH_HOUSE_SILO',
  'OOT Kakariko Granny Shop': 'OOT_GRANNY_POTION_SHOP',
  'MM Stables': 'MM_RANCH_HOUSE_BARN',
  'MM Owl Snowhead': 'MM_SNOWHEAD',
  'MM Zora Cape Pot Game': 'MM_ZORA_CAPE',
};

const DOOR_AREA_SCENES: { [area: string]: SceneName } = {
  'OOT Market Entryway': 'OOT_MARKET_ENTRANCE_CHILD_DAY',
  'OOT Market Pot House': 'OOT_GUARD_HOUSE',
  'OOT Back Alley': 'OOT_BACK_ALLEY_DAY',
  'OOT Bombchu Bowling': 'OOT_BOMBCHU_BOWLING_ALLEY',
  'OOT Market Bombchu Shop': 'OOT_BOMBCHU_SHOP',
  'OOT Market Potion Shop': 'OOT_MARKET_POTION_SHOP',
  'OOT Market Mask Shop': 'OOT_HAPPY_MASK_SHOP',
  'OOT Temple of Time Entryway': 'OOT_TEMPLE_OF_TIME_EXTERIOR_CHILD_DAY',
  'OOT Gerudo Valley Tent': 'OOT_CARPENTER_TENT',
  'OOT Kakariko Carpenter House': 'OOT_CARPENTER_BOSS_HOUSE',
  'OOT Kakariko Balcony': 'OOT_KAKARIKO_VILLAGE',
  'OOT Kakariko Potion Shop Back': 'OOT_KAKARIKO_POTION_SHOP',
  'OOT Dampe House': 'OOT_GRAVEKEEPER_HUT',
  'OOT Near Fairy Fountain Din': 'OOT_HYRULE_CASTLE',
  'OOT Near Fairy Fountain Defense': 'OOT_GANON_CASTLE_EXTERIOR',
  'OOT Hyrule Castle Near Grotto': 'OOT_HYRULE_CASTLE',
  'MM Clock Town Near Clock Tower': 'MM_CLOCK_TOWN_SOUTH',
  'MM Clock Tower': 'MM_CLOCK_TOWER_INTERIOR',
  'MM Clock Town East SPI Roof': 'MM_CLOCK_TOWN_EAST',
  'MM Mayor\'s Residence': 'MM_MAYOR_HOUSE',
  'MM Astral Observatory Balcony': 'MM_TERMINA_FIELD',
  'MM Astral Observatory Telescope': 'MM_OBSERVATORY',
  'MM Curiosity Shop Telescope': 'MM_CURIOSITY_SHOP',
  'MM Pirate Fortress Telescope': 'MM_PIRATE_FORTRESS_INTERIOR',
  'MM Near Swamp Grotto': 'MM_SOUTHERN_SWAMP',
  'MM Near Deku Shrine': 'MM_DEKU_PALACE',
  'MM Deku Shrine': 'MM_DEKU_SHRINE',
  'MM Deku Palace Throne': 'MM_DEKU_KING_CHAMBER',
  'MM Deku Palace Near Cage': 'MM_DEKU_PALACE',
  'MM Deku Palace Near Beans Grotto': 'MM_DEKU_PALACE',
  'MM Deku Palace Near US Beans Grotto': 'MM_DEKU_PALACE',
  'MM Deku Palace Near JP Grotto Climb Left': 'MM_DEKU_PALACE',
  'MM Deku Palace Near JP Grotto Climb Right': 'MM_DEKU_PALACE',
  'MM Deku Palace Near JP Grotto Line Start': 'MM_DEKU_PALACE',
  'MM Deku Palace Corner Ledge Top': 'MM_DEKU_PALACE',
  'MM JP Grotto Climb Left': 'MM_DEKU_PALACE',
  'MM JP Grotto Climb Right': 'MM_DEKU_PALACE',
  'MM JP Grotto Line Start': 'MM_DEKU_PALACE',
  'MM JP Grotto Line End': 'MM_DEKU_PALACE',
  'MM Near Village Grotto': 'MM_MOUNTAIN_VILLAGE_WINTER',
  'MM Front of Lone Peak Shrine': 'MM_GORON_VILLAGE_WINTER',
  'MM Near Goron Race': 'MM_TWIN_ISLANDS_WINTER',
  'MM Ranch House': 'MM_RANCH_HOUSE_BARN',
  'MM Great Bay Coast Platform': 'MM_GREAT_BAY_COAST',
  'MM GBC Near Cow Grotto': 'MM_GREAT_BAY_COAST',
  'MM Fisher\'s Hut': 'MM_FISHERMAN_HUT',
  'MM Great Bay Near Fairy Fountain': 'MM_ZORA_CAPE',
  'MM Japas\' Room': 'MM_ZORA_HALL_ROOMS',
  'MM Tijo\'s Room': 'MM_ZORA_HALL_ROOMS',
  'MM Ikana Canyon': 'MM_IKANA_CANYON',
  'MM Ikana Valley Near Secret Shrine': 'MM_IKANA_CANYON',
  'MM Ikana Spring Water Cave': 'MM_IKANA_CANYON',
};

const LINK_AREA_SCENES: { [area: string]: SceneName[] } = {
  'OOT Market Castle Entry': ['OOT_HYRULE_CASTLE', 'OOT_GANON_CASTLE_EXTERIOR'],
  'OOT Hyrule Castle Courtyard': ['OOT_CASTLE_COURTYARD'],
  'MM Swamp Canopy Front': ['MM_SOUTHERN_SWAMP'],
  'MM Near Swamp Spider House': ['MM_SOUTHERN_SWAMP'],
  'MM Woods of Mystery Lost': ['MM_WOODS_MYSTERY'],
  'MM Near Romani Ranch': ['MM_MILK_ROAD'],
  'MM Behind Gorman Fence': ['MM_MILK_ROAD'],
  'MM Gorman Track Back': ['MM_GORMAN_TRACK'],
};

const LINK_AREA_DUNGEONS: { [area: string]: string } = {
  'OOT Ganon Castle Stairs': 'Ganon',
};

const DOOR_EXIT_TYPES: ReadonlySet<string> = new Set(['grotto-exit', 'indoors-exit', 'grave-exit', 'indoors-link']);
const DOORS_WITHOUT_EXIT: ReadonlySet<string> = new Set(['MM_SAKON_HIDEOUT']);
const UNLINKED_TYPES: ReadonlySet<string> = new Set(['boss', 'spawn-child', 'spawn-adult', 'wallmaster', 'none']);
const FIXED_DOORS: [string, string][] = [['OOT Back Alley', 'OOT Dog Lady House']];
const FIXED_NEIGHBOURS: [string, string][] = [['OOT Hyrule Castle', 'OOT Hyrule Castle Courtyard'], ['OOT Hyrule Castle Courtyard', 'OOT Hyrule Castle']];
const OUTER_TYPES: ReadonlySet<string> = new Set(['overworld', 'overworld-pf', 'region', 'region-exit', 'region-extra', 'region-shortcut', 'dungeon-exit']);

export const WHOLE_GAME_AREAS: ReadonlySet<string> = new Set(['OOT EGGS', 'MM Oath to Order']);

const KEYED_SCENES: ReadonlySet<SceneName> = new Set(Object.values(KEYED_PLACES).map(p => p.scene));

export type PcSeedPlaceTable = {
  places: PcSeedPlace[];
  checkPlaces: Map<string, string[]>;
};

function sceneGame(scene: SceneName): Game {
  return scene.startsWith('OOT_') ? 'oot' : 'mm';
}

function sceneRef(scene: SceneName): PcSeedPlaceScene {
  return { game: sceneGame(scene), scene: SCENES[scene] };
}

function keyedPlaceId(place: KeyedPlace): string {
  const key = place.instance !== undefined ? `i${place.instance}` : place.room !== undefined ? `r${place.room}` : `e${place.entrance}`;
  return `${place.scene}:${key}`;
}

function dungeonPlaceId(dungeon: string): string {
  return `dungeon:${DUNGEON_PLACE_ALIASES[dungeon] ?? dungeon}`;
}

function lairOwner(world: World, dungeon: string): string {
  const owners = new Set<string>();
  for (const area of world.dungeonsBossAreas[dungeon] ?? []) {
    const owner = world.areas[area].dungeon;
    if (owner) {
      owners.add(DUNGEON_PLACE_ALIASES[owner] ?? owner);
    }
  }
  if (owners.size !== 1) {
    throw new Error(`Boss lair of ${dungeon} has ${owners.size} owning dungeons`);
  }
  return [...owners][0];
}

type StaticArea = { scenes: Set<SceneName>; region?: string };

function staticAreas(): Map<string, StaticArea> {
  const sceneOf = new Map<string, SceneName>();
  for (const [game, entries] of Object.entries(POOL)) {
    for (const entry of entries as { location: string; scene: string }[]) {
      sceneOf.set(`${game.toUpperCase()} ${entry.location}`, `${game.toUpperCase()}_${entry.scene}` as SceneName);
    }
  }
  const areas = new Map<string, StaticArea>();
  for (const [world, files] of Object.entries(WORLD)) {
    const prefix = world.startsWith('mm') ? 'MM' : 'OOT';
    for (const fileAreas of Object.values(files as { [file: string]: { [area: string]: { region?: string; locations?: object } } })) {
      for (const [area, data] of Object.entries(fileAreas)) {
        const entry = areas.get(`${prefix} ${area}`) ?? { scenes: new Set<SceneName>() };
        if (data.region && data.region !== 'NONE') {
          entry.region = `${prefix}_${data.region}`;
        }
        for (const location of Object.keys(data.locations ?? {})) {
          const scene = sceneOf.get(`${prefix} ${location}`);
          if (scene) {
            entry.scenes.add(scene);
          }
        }
        areas.set(`${prefix} ${area}`, entry);
      }
    }
  }
  return areas;
}

function entranceType(key: string): string {
  return ENTRANCES[key as Entrance].type;
}

function isDoor(key: string): boolean {
  const reverse = ENTRANCES[key as Entrance].reverse;
  return DOORS_WITHOUT_EXIT.has(key) || (reverse !== undefined && DOOR_EXIT_TYPES.has(entranceType(reverse)));
}

function isDoorExit(key: string): boolean {
  return DOOR_EXIT_TYPES.has(entranceType(key)) || [...DOORS_WITHOUT_EXIT].some(door => ENTRANCES[door as Entrance].reverse === key);
}

function isLinked(key: string): boolean {
  const type = entranceType(key);
  return !UNLINKED_TYPES.has(type) && !type.startsWith('one-way');
}

type PlaceLinks = { doors: PcSeedPlaceLink[]; neighbours: PcSeedPlaceLink[] };

function placeLinks(world: World, places: Map<string, PcSeedPlace>, sceneToPlace: Map<SceneName, string>): Map<string, PlaceLinks> {
  const statics = staticAreas();
  const directPlaces = (area: string): string[] => {
    const keyed = KEYED_PLACES[area];
    if (keyed) {
      return [keyedPlaceId(keyed)];
    }
    const dungeon = LINK_AREA_DUNGEONS[area] ?? world.areas[area]?.dungeon;
    if (dungeon && places.has(dungeonPlaceId(dungeon))) {
      return [dungeonPlaceId(dungeon)];
    }
    const listed = LINK_AREA_SCENES[area];
    const scene = AREA_SCENES[area] ?? DOOR_AREA_SCENES[area];
    const scenes = listed ?? (scene ? [scene] : [...statics.get(area)?.scenes ?? []]);
    const ids = new Set(scenes.map(s => sceneToPlace.get(s)).filter(id => id !== undefined));
    if (!listed && ids.size > 1) {
      throw new Error(`PC seed export has checks in more than one place for area ${area}`);
    }
    return [...ids];
  };

  const regionPlaces = new Map<string, Set<string>>();
  for (const [area, data] of statics) {
    const ids = data.region && world.areas[area] ? directPlaces(area) : [];
    if (ids.length === 1) {
      regionPlaces.set(data.region!, (regionPlaces.get(data.region!) ?? new Set()).add(ids[0]));
    }
  }

  const areaPlaces = (area: string): string[] => {
    const direct = directPlaces(area);
    if (direct.length > 0) {
      return direct;
    }
    const region = statics.get(area)?.region;
    const ids = region ? regionPlaces.get(region) : undefined;
    return ids?.size === 1 ? [...ids] : [];
  };

  const endPlaces = (area: string, entrance: string): string[] => {
    const ids = areaPlaces(area);
    if (ids.length === 0) {
      throw new Error(`PC seed export has no place for area ${area} of ${entrance}`);
    }
    return ids;
  };

  const outer = new Set<string>();
  for (const [key, entrance] of Object.entries(ENTRANCES)) {
    if (OUTER_TYPES.has(entrance.type) && world.areas[entrance.from]) {
      endPlaces(entrance.from, key).forEach(id => outer.add(id));
    }
  }

  const links = new Map<string, PlaceLinks>();
  const seen = new Set<string>();
  const add = (kind: keyof PlaceLinks, from: string, to: string, entrance: string) => {
    const key = `${kind}|${from}|${to}|${entrance}`;
    if (from === to || seen.has(key) || (kind === 'doors' && outer.has(to))) {
      return;
    }
    seen.add(key);
    const entry = links.get(from) ?? { doors: [], neighbours: [] };
    entry[kind].push({ entrance, to });
    links.set(from, entry);
  };

  for (const [key, entrance] of Object.entries(ENTRANCES)) {
    if (!world.areas[entrance.from] || !isLinked(key)) {
      continue;
    }
    const target = world.entranceOverrides.get(key) ?? key;
    const destination = ENTRANCES[target as Entrance];
    if (!isLinked(target) || !world.areas[destination.to] || (isDoorExit(key) && isDoorExit(target))) {
      continue;
    }
    const kind = isDoor(key) && isDoor(target) ? 'doors' : 'neighbours';
    for (const from of endPlaces(entrance.from, key)) {
      for (const to of endPlaces(destination.to, target)) {
        add(kind, from, to, key);
      }
    }
  }

  for (const [kind, pairs] of [['doors', FIXED_DOORS], ['neighbours', FIXED_NEIGHBOURS]] as const) {
    for (const [from, to] of pairs) {
      if (world.areas[from] && world.areas[to]) {
        for (const a of endPlaces(from, to)) {
          for (const b of endPlaces(to, from)) {
            add(kind, a, b, '');
          }
        }
      }
    }
  }

  const byTarget = (a: PcSeedPlaceLink, b: PcSeedPlaceLink) => a.to.localeCompare(b.to) || a.entrance.localeCompare(b.entrance);
  for (const entry of links.values()) {
    entry.doors.sort(byTarget);
    entry.neighbours.sort(byTarget);
  }
  return links;
}

export function makePcSeedPlaces(world: World): PcSeedPlaceTable {
  const places = new Map<string, PcSeedPlace>();
  const sceneToPlace = new Map<SceneName, string>();

  for (const [dungeon, data] of Object.entries(DUNGEON_PLACES)) {
    if (DUNGEON_PLACE_ALIASES[dungeon]) {
      continue;
    }
    const id = dungeonPlaceId(dungeon);
    places.set(id, { id, game: sceneGame(data.scenes[0]), name: data.name, scenes: data.scenes.map(sceneRef) });
    data.scenes.forEach(scene => sceneToPlace.set(scene, id));
  }

  for (const [dungeon, data] of Object.entries(DUNGEON_PLACES)) {
    if (!data.lair) {
      continue;
    }
    const id = dungeonPlaceId(lairOwner(world, dungeon));
    places.get(id)!.scenes.push(sceneRef(data.lair));
    sceneToPlace.set(data.lair, id);
  }

  for (const [name, scenes] of SCENE_PLACES) {
    const id = scenes[0];
    places.set(id, { id, game: sceneGame(scenes[0]), name, scenes: scenes.map(sceneRef) });
    scenes.forEach(scene => sceneToPlace.set(scene, id));
  }

  for (const place of Object.values(KEYED_PLACES)) {
    const id = keyedPlaceId(place);
    if (!places.has(id)) {
      places.set(id, {
        id,
        game: sceneGame(place.scene),
        name: place.name,
        scenes: [sceneRef(place.scene)],
        instance: place.instance,
        room: place.room,
        entrance: place.entrance,
      });
    }
  }

  const checkAreas = new Map<string, string[]>();
  for (const [area, data] of Object.entries(world.areas)) {
    for (const location of Object.keys(data.locations)) {
      if (world.checks[location]) {
        checkAreas.set(location, [...(checkAreas.get(location) ?? []), area]);
      }
    }
  }

  const checkPlaces = new Map<string, string[]>();
  for (const [location, areas] of checkAreas) {
    if (areas.some(area => WHOLE_GAME_AREAS.has(area))) {
      continue;
    }
    const ids = new Set<string>();
    for (const area of areas) {
      const keyed = KEYED_PLACES[area];
      if (keyed) {
        ids.add(keyedPlaceId(keyed));
        continue;
      }
      const scene = AREA_SCENES[area] ?? world.checks[location].scene as SceneName;
      if (KEYED_SCENES.has(scene)) {
        throw new Error(`PC seed export has no grotto or fountain place for ${location} in ${area}`);
      }
      const id = sceneToPlace.get(scene);
      if (!id) {
        throw new Error(`PC seed export has no place for ${location} in scene ${scene}`);
      }
      ids.add(id);
    }
    checkPlaces.set(location, [...ids].sort());
  }

  for (const [id, { doors, neighbours }] of placeLinks(world, places, sceneToPlace)) {
    const place = places.get(id)!;
    if (doors.length > 0) {
      place.doors = doors;
    }
    if (neighbours.length > 0) {
      place.neighbours = neighbours;
    }
  }

  return {
    places: [...places.values()].sort((a, b) => a.id.localeCompare(b.id)),
    checkPlaces,
  };
}
