// ****************************************
// INIT
// ****************************************

console.log("[EasyPTRE] Version " + GM_info.script.version);
// Check current website
var modeEasyPTRE = "ingame";
if (/ptre.chez.gg/.test(location.href)) {
    modeEasyPTRE = "ptre";
    console.log("[EasyPTRE] Mode PTRE");
} else if (/page=standalone/.test(location.href)) {
    // Empire, combat simulator...: no game time (serverTime) on these pages
    modeEasyPTRE = "standalone";
}

// Settings
const ptreMessageDisplayTime = 5*1000;
const ptreErrorMessageDisplayTime = 8*1000; // Errors and warnings stay longer
const ptreMaxToasts = 5;
const ptreMenuImageDisplayTime = 3*1000;
const ptrePushDelayMiliSec = 500;
const ptreVersionCheckTimeout = 6*60*60;
const ptreTechnosCheckTimeout = 3*60;
const ptreDataSharingDelay = 200;
const ptreImprovePageDelay = 200;
const ptreTargetListMaxSize = 300;
const ptreLogsRetentionDuration = 15*24*60*60;
const ptreLogsMaxEntries = 1000; // All universes
const ptreGlobalPTRESyncTimeout = 4*60*60; // Global sync (all data, both ways) on any page
const ptreMenuGlobalSyncTimeout = 15*60; // Global sync when opening the menu (Overview)
const ptreGlobalSyncRetryDelay = 15*60; // Min delay before retrying a failed Global sync
const ptreMinSyncCooldown = 60; // Min delay between 2 automatic syncs of the same kind
const ptreSyncPullTeamData = ['dnp', 'hot', 'galaxy_events', 'live', 'universe']; // Team data pulled by syncWithPTRE()
const ptreGarbageCollectionTimeout = 24*60*60;
const ptreInactiveUniverseFullPurgeDays = 365; // Other universes: all keys (except TK) are deleted after this inactivity
const ptreGalaxyStorageRetention = 7; // nb of days we keep planets infos
const ptreGalaxyFlushDelayMiliSec = 2*1000; // Galaxy storage is written after this idle delay
const ptreHttpTimeoutMiliSec = 15*1000;
const ptreBorderStyleHotList = "3px solid green"; // For player with recent Spy Report
const ptreBorderStyleGalaxyEvent = "3px solid orange"; // For galaxy position recently updated
const ptreBorderStyleDnpList = "3px solid red"; // For player part of the Do Not Probe list
// TODO: [LOW] Set ptreAGRTargetListMaxSize

// Consts
const ptreShipNames = {202:"Small Cargo",203:"Large Cargo",204:"Light Fighter",205:"Heavy Fighter",206:"Cruiser",207:"Battleship",208:"Colony Ship",209:"Recycler",210:"Espionage Probe",211:"Bomber",212:"Solar Satellite",213:"Destroyer",214:"Deathstar",215:"Battlecruiser",217:"Crawler",218:"Reaper",219:"Pathfinder"};
const ptreToolName = 'EasyPTRE';
const ptreID = "ptre-id";
const ptreMissingTKMessage = "NO PTRE TEAM KEY: Add a Team Key via EasyPTRE settings";

// Variables
var ogameVersion = "";
var server = -1;
var country = "";
var universe = -1;
var currentPlayerID = -1;
var currentPlayerName = "";
var currentPlanetID = -1;
var currentPlanetCoords = "";
var currentPlanetType = "";
var ptreCurrentView = null; // Set by each view before calling setupMainBox()
var ptreDisplayedView = null; // View displayed in the main box (managed by setupMainBox)
var ptrePreviousView = null; // Only the previous view is kept, not the whole history
var ptreKeepViewHistory = false; // true while refreshing the current view

var ptreGalaxyActivityCount = 0;
var ptreGalaxyEventCount = 0;
var ptreGalaxyInitMiliTS = 0;
var ptreGalaxyCache = {};
var ptreGalaxyPendingWrites = new Set(); // Galaxies updated in cache but not yet written to storage
var ptreGalaxyFlushTimer = null;
var ptrePushActivities = true;
var ptreSendGalaEvents = true;
var ptreCheckOGLorOGI = true; // Galaxy: OGL / OGI detection, until a tool (AGR / OGL / OGI) is found
var ptreDisplayGalaPopup = true;
var ptreEnableConsoleDebugValue = false;
var ptreLogsShowAllUniverses = false; // Logs menu: current universe only, or every universes

var ptrePageLoadClientMiliTS = 0; // Client timestamp (en ms)
var ptrePageLoadServerMiliTS = 0; // Server clock (en ms et TZ dependant)
var ptrePageLoadUnixTS = 0;
var ptreTimezoneDiffSec = 0;

if (modeEasyPTRE == "ingame" || modeEasyPTRE == "standalone") {
    ptrePageLoadClientMiliTS = Date.now();
    ptrePageLoadUnixTS = Number(document.getElementsByName('ogame-timestamp')[0].content); // Unix Timestamp
    ogameVersion = document.getElementsByName('ogame-version')[0].content;
    console.log("[EasyPTRE] OGame version: " + ogameVersion);
    if (modeEasyPTRE == "ingame") {
        // Only get serverTime one time
        // this is NOT a UNIX timestamp
        ptrePageLoadServerMiliTS = serverTime.getTime();
        if (unsafeWindow.timeZoneDiffSeconds !== undefined) {
            ptreTimezoneDiffSec = Number(unsafeWindow.timeZoneDiffSeconds);
        }
        console.log("[EasyPTRE] UNIX TS: " + ptrePageLoadUnixTS + " | Server time: " + new Date(ptrePageLoadServerMiliTS).toLocaleString() + " (timestamp: " + ptrePageLoadServerMiliTS/1000 + ") | ptreTimezoneDiffSec: " + (ptreTimezoneDiffSec/3600) + " hours");
        //console.log("[EasyPTRE] Client time: " + new Date(ptrePageLoadClientMiliTS).toLocaleString() + " (timestamp: " + ptrePageLoadClientMiliTS/1000 + ")");
    } else {
        // No game time: IG timestamps (getIGCurrentTS) must not be used in standalone mode
        console.log("[EasyPTRE] Mode standalone | UNIX TS: " + ptrePageLoadUnixTS);
    }
    server = document.getElementsByName('ogame-universe')[0].content;
    var splitted = server.split('-');
    universe = splitted[0].slice(1);
    var splitted2 = splitted[1].split('.');
    country = splitted2[0];
    currentPlayerID = document.getElementsByName('ogame-player-id')[0].content;
    currentPlayerName = document.getElementsByName('ogame-player-name')[0].content;
    currentPlanetID = document.getElementsByName('ogame-planet-id')[0].content;
    currentPlanetCoords = document.getElementsByName('ogame-planet-coordinates')[0].content;
    currentPlanetType = document.getElementsByName('ogame-planet-type')[0].content;
    if (['', '0'].includes(String(GM_getValue(ptreID, '')))) {
        GM_setValue(ptreID, generateEPID());
    }
} else {
    // Website mode: get country and universe from the page meta tags
    country = document.getElementsByName('ptre-country')[0].content;
    universe = document.getElementsByName('ptre-universe')[0].content;
    const sitePtreID = document.getElementsByName('ptre-id')[0]?.content;
    if (sitePtreID && sitePtreID != '0') {
        GM_setValue(ptreID, sitePtreID);
    }
}

const ptrePerUniKeysPrefix = "ptre-" + country + "-" + universe + "-";// Do not change!

// GM keys (common to every universes)
const ptreLastAvailableVersion = "ptre-LastAvailableVersion";
const ptreLastAvailableVersionRefresh = "ptre-LastAvailableVersionRefresh";// Unix TS
const ptreLogsList = "ptre-Logs";// Unix TS
const ptreMainPanelPosition = "ptre-MainPanelPosition";// {left, top} in px, set when the panel is dragged
const ptreTranslateEnabledKey = "ptre-TranslateEnabled";
const ptreTranslateLangKey = "ptre-TranslateLang";
const ptreTranslateCacheKey = "ptre-TranslateCache";

// GM keys (specific to each universes)
// Suffixes also used to build keys of OTHER universes (GC cleanup)
const ptreLastGarbageCollectionKeySuffix = "LastGarbageCollection";
const ptreLastGarbageCollection = ptrePerUniKeysPrefix + ptreLastGarbageCollectionKeySuffix;// Unix TS, only written by the universe own GC
const ptreInactivitySinceKeySuffix = "InactivitySince";
const ptreInactivitySince = ptrePerUniKeysPrefix + ptreInactivitySinceKeySuffix;// Unix TS, written by another universe GC when activity is unknown
// Data keys (configuration values are stored in ptreConfig, see ptreConfigSchema)
const ptrePTREPlayerListJSON = ptrePerUniKeysPrefix + "PTREPlayerListJSON";
const ptreAGRPlayerListJSON = ptrePerUniKeysPrefix + "AGRPlayerListJSON";
const ptreAGRPrivatePlayerListJSON = ptrePerUniKeysPrefix + "AGRPrivatePlayerListJSON";
const ptreTechnosJSON = ptrePerUniKeysPrefix + "Technos";
const ptreDataToSync = ptrePerUniKeysPrefix + "DataToSync";
const ptreGalaxyData = ptrePerUniKeysPrefix + "GalaxyDataG"; // Object
const ptreBuddiesList = ptrePerUniKeysPrefix + "BuddiesList";
const ptreGalaxyEventsPos = ptrePerUniKeysPrefix + "GalaxyEventsPos"; // Array
const ptreHighlightedPlayers = ptrePerUniKeysPrefix + "HighlightedPlayers"; // Object

// ----------------------------------------
// Per-universe configuration
// Every value is stored in ONE object key: ptre-<country>-<universe>-Config
// Read / write it only via getConfig() / setConfig() / setConfigs() (11-maintenance.js)
// A field missing from the stored object has its default value
// Schema: name (field in the JSON), label (displayed to the user), type ('bool' | 'number' | 'string'),
//   default, min / max (numbers are clamped), ts ('ig' | 'unix': timestamp type, display only),
//   legacy (key suffix used before Config v2, only used by the migration, omitted for fields added after Config v2)
// ----------------------------------------
const ptreConfigKeySuffix = "Config";
const ptreConfigVersionKeySuffix = "ConfigVersion";
const ptreConfig = ptrePerUniKeysPrefix + ptreConfigKeySuffix;
const ptreConfigVersion = ptrePerUniKeysPrefix + ptreConfigVersionKeySuffix;
const ptreConfigVersionCurrent = 2;
const ptreConfigSchema = [
    // Team
    {name: 'teamKey',                       label: 'PTRE Team Key',                       type: 'string', default: '',    legacy: 'TK'},
    {name: 'teamName',                      label: 'Team Name',                           type: 'string', default: '',    legacy: 'TeamName'},
    {name: 'playerId',                      label: 'Player ID',                           type: 'number', default: -1,    legacy: 'PlayerID'},
    // Settings (EasyPTRE Settings menu)
    {name: 'improveAGRSpyTable',            label: 'Improve AGR Spy Table',               type: 'bool',   default: true,  legacy: 'ImproveAGRSpyTable'},
    {name: 'addBuddiesToFriendsAndPhalanx', label: 'Add Buddies to Friends & Phalanx feature', type: 'bool', default: true, legacy: 'AddBuddiesToFriendsAndPhalanx'},
    {name: 'enableGalaxyPopup',             label: 'Enable Galaxy Pop-up',                type: 'bool',   default: true,  legacy: 'EnableGalaxyPopup'},
    {name: 'toggleEventsOverview',          label: 'Toggle Events on Overview Page',      type: 'bool',   default: false, legacy: 'ToogleEventsOverview'},
    {name: 'enableSimulatorHelper',         label: 'Enable Simulator Helper',             type: 'bool',   default: true},
    {name: 'orionMilitaryTop',              label: 'Orion anomalies - Military top',      type: 'number', default: 30, min: 1, max: 200, legacy: 'OrionMilitaryTop'},
    {name: 'orionSystemRange',              label: 'Orion anomalies - Systems range',     type: 'number', default: 10, min: 0, max: 50,  legacy: 'OrionSystemRange'},
    {name: 'enableOrionHelper',             label: 'Enable Orion Helper',                 type: 'bool',   default: true},
    {name: 'orionMsuTarget',                label: 'Orion Helper - MSU/Li target',        type: 'number', default: 20, min: 1, max: 1000},
    {name: 'orionSortMsuLi',                label: 'Orion scanner - Sort by MSU/Li',      type: 'bool',   default: false},
    {name: 'orionSortMsu',                  label: 'Orion scanner - Sort by MSU',         type: 'bool',   default: false},
    {name: 'orionDeliveryFirst',            label: 'Orion scanner - Delivery missions first', type: 'bool', default: false},
    {name: 'enableBetaMode',                label: 'Enable Beta Mode',                    type: 'bool',   default: false, legacy: 'EnableBetaMode'},
    {name: 'enableConsoleDebug',            label: 'Enable Debug Mode',                   type: 'bool',   default: false, legacy: 'EnableConsoleDebug'},
    {name: 'enableMinerMode',               label: 'Enable Miner Mode',                   type: 'bool',   default: false, legacy: 'EnableMinerMode'},
    // Internal state
    {name: 'maxCounterSpyTsSeen',           label: 'Last counter-spy message pushed',     type: 'number', default: 0,     legacy: 'MaxCounterSpyTsSeen'},
    {name: 'lastGlobalSync',                label: 'Last Global Sync',                    type: 'number', default: 0, ts: 'ig',   legacy: 'LastGlobalSync'},
    {name: 'lastGlobalSyncAttempt',         label: 'Last Global Sync attempt',            type: 'number', default: 0, ts: 'ig'},
    {name: 'lastTeamDataSync',              label: 'Last Team Data Sync',                 type: 'number', default: 0, ts: 'ig',   legacy: 'LastSharedDataSync'},
    {name: 'lastUpdateCheck',               label: 'Last Live Update check',              type: 'number', default: 0, ts: 'ig',   legacy: 'LastUpdateCheck'},
    {name: 'checkForUpdateCooldown',        label: 'Live Update cooldown (sec, set by PTRE)', type: 'number', default: 0, legacy: 'CheckForUpdateCooldown'},
    {name: 'currentBackendUpdateTS',        label: 'Backend update TS (set by PTRE)',     type: 'number', default: 0,     legacy: 'CurrentBackendUpdateTS'},
    {name: 'galaxyAPIUpdateIGTS',           label: 'Last Public API Update',              type: 'number', default: 0, ts: 'ig',   legacy: 'ptreGalaxyAPIUpdateIGTS'},
    {name: 'lastTechnosRefresh',            label: 'Lifeforms researchs update',          type: 'number', default: 0, ts: 'ig',   legacy: 'LastTechnosRefresh'},
    {name: 'lastTechnosRefreshUnix',        label: 'Lifeforms researchs update (Unix)',   type: 'number', default: 0, ts: 'unix', legacy: 'LastTechnosRefreshUnix'}, // Usable on PTRE website context
    {name: 'buddiesListLastRefresh',        label: 'Buddies list last refresh',           type: 'number', default: 0, ts: 'ig',   legacy: 'BuddiesListLastRefresh'},
    {name: 'empireMoonLastRefresh',         label: 'Phalanx last update',                 type: 'number', default: 0, ts: 'ig',   legacy: 'EmpireMoonLastRefresh'},
];
const ptreConfigFields = Object.fromEntries(ptreConfigSchema.map(field => [field.name, field]));
// Keys of features removed from EasyPTRE: deleted by the Config v2 migration
const ptreObsoletePerUniKeySuffixes = ['GalaxyStorageVersion', 'CRSharingEnabled', 'CRPublicSharingEnabled', 'CRSharingSyncedSR', 'LastTargetsSync'];
const ptreObsoleteGlobalKeys = ['ptre-CheckForUpdateCooldown', 'ptre-LastGarbageCollection', 'GalaxyDataTEST', 'undefined'];

// ----------------------------------------
// Per-universe account data (read from game pages, not settings: not exported with the config)
// Every value is stored in ONE object key: ptre-<country>-<universe>-AccountData
// Read / write it only via getAccountData() / setAccountData() (11-maintenance.js)
// A field missing from the stored object has its default value
// ----------------------------------------
const ptreAccountData = ptrePerUniKeysPrefix + "AccountData";
const ptreAccountDataDefaults = {
    lithiumHourlyProd: -1,              // -1: unknown
    lithiumHourlyProdUpdate: 0,         // IG TS
    shipsCargo: {},                     // {shipId: cargo capacity per ship, bonuses included}
    shipsCargoUpdate: 0,                // IG TS
};

// Config v2 migration: must run before any getConfig()
migrateConfigToV2();
if (modeEasyPTRE == "ingame") {
    setConfig('playerId', currentPlayerID);
}

// Images
var imgPTRE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAB1FBMVEUAAEAAAEE1IjwvHTsEA0GBTCquYhxbNjINCUAFBEEqGjwyIDsAAUAYED+kXR++aBS7aBaKUCctHDwTDUBDKTeBSymwYxuYVyQPCkA8JTm4Zxi7ZxW9aBSrYR2fWyG+aRS8ZxS2Zhg6JDlqPzC+aRW8ZxV1RCwBAkEMCEGUVSW8aBSlXh8bET8oGj27aBdNLzZSMjW8aBaHTigGBUEXDz5kOS1qOymbWCG9aRayZBt0QihnOisiFj0PCj9FKjdKLDVIKzVGKjZHKjZILDYXDz8BAUENCD4OCD4KBj8OCT4MCD8CAkEiFj6MUSadWB+fWR2NUSYVDj8HBUBqPzGJTyeYViGeWB6fWR8+JzkFA0AWDj4kFz2ITiazZBl2RSwIBkASDD8ZED5hOTCwYhqbWSIHBD80IDodEz4PCT8kFjsKB0AhFDwTDD8DA0E1IToQCTybVh6pYB6ETSlWNDQrGzwHBUEjFj1PMDV+SSqoXhwfETmdVhyxZBuWViRrPy8DAkFjOzGPUiarXhgeETm9aBWiXCB9SSp4RiyeWiG1ZRm9aRW8aBWrXhmdVxysXhgPCT2UVCKzZRyxZByyZRyiXB8dEDoDAkAhFj4oGj4kGD4GBED///9i6fS4AAAAAWJLR0Sb79hXhAAAAAlwSFlzAAAOwgAADsIBFShKgAAAAAd0SU1FB+YMAw4EFzatfRkAAAE3SURBVCjPY2AgDBhxSzEx45JkYWVj5wDq5eTi5kGT4uXjFxAUEhYRFROXQLNJUkpaWkZWTkpeQVEJ1WRGZRVpaWlVGSChoqaOIqWhCRIFAy1tHRQpXTFVmJS0nj6yiYwGhnAZaX4jY7iEiamZuYUAHBhaWlnbQKVs7ewdHEHAyQlC2Tu7wM1jdHVzd3PzYGT08HRz8/JmRLbMh9XXzz8gMCg4JDQsPALFY5FR0TGxcfEMCYlJySnRcOHUtHROoLqMzCywouwcxlzePDewVH5BYVFxCQfUAsbSsvIKvsoqiFS1vLxhTW2dpEu9q3BeQyOboTx/UzNUqgUUfCpSrW3tHZ1d/MBw6e5BkgIBGXl5aEhiSCEAXKqXXxUNyPRBpPonTJyEBiZPmQqWmjZ9BgaYOYuIRIgVAABizF3wXn23IAAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxNDowNDoxNyswMDowMEeHM70AAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTQ6MDQ6MTcrMDA6MDA22osBAAAAAElFTkSuQmCC';
var imgPTRESaveOK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABg1BMVEUSFhoRFBn///+03f9fdpECAwQAAAACAgMAAAAhKTElLTYlLTYkLTYlLTYhKTEeJS0gJzAgJzAeJS0WGyEcIyscIysWGyEWGyEWGyEVGh8UGR8UGR8UGR4UGR8TGB0TGB0QFBgQFBgKDA8TGB0TGB0JDA4LDhETFx0TFxwLDhEJCw0OERUQFBkRFRkQFBgNERUICw0cIioaICcZICcZHyYZHiYZISUYJiQYJyMXMCAPZg0NdAgNdggNdAkNdQgNdwcTShcPZA4TTBYMfQUURRkVOxwVPBwSUhQMegYSUBUNeQcTSxcYJSQNcwkXMSAYKiIZHScZHCcTSBgUQBsWMiAXLCIVPRwUQBoNegcWNh4VPxsNcgkZHicMfAYURxgRWxEYKCMQYw4ObAsObQsRWBIZIiUVPRsZICYYJCQSURURWhESURQMfgUQYQ8WMSAXKiIWMx8PagwPaQwXKyIUQxkURhgUQhoYKSIWMh8OcgkOcQoXMiAPZQ4TTRYYHSQXHST////VYAyAAAAAMXRSTlMAAAAAAAAAAAFIs+HlsUVh6uhePOXjOJqUx8HMxcXHwZmTO+TiN2Dp6F1GseDl4K9EdwVsxAAAAAFiS0dEAmYLfGQAAAAJcEhZcwAACxIAAAsSAdLdfvwAAAAHdElNRQfmDAMOAyYoMuvkAAABm0lEQVQoz22S61vTMBSHI6gMUbmIIiL3myIojCxZ1zQMaLPBegmKwyFKYWBhAkWHclmBf510K2UD3k/nyfv8niTnHAAijU+ant6i6dnzyANQ19wyFb3DVGtbPXjRPg1DYoJKFX35CnRExQnCGMcDcOBeg05hpIRMFEWRBXSGJivuDeiCECVm5+ZVjQm0VHphMVNWb32lG8ykFud8iX3WDP1LOhMqrLBl8lXcz1OJrIFjK9+S1you+6klkcqtat9xbC1D8bWizPyx8NNHXac65JocD1XW3tiskN/ahpxVqV8cOgHi2zUqu7NbCPmtVysm7e0X1ssU9vek6rvYAXW5gxByHO7SgxplUvfwTz6f3/x76FJTozWpon30T1XV/3ZRpG6ULLpRdGzXPT62nSJZvnmGaNQJsXKnhFJ6lrPICVNwVXuJhaRSqWRKyCImM/RAIc87F0MJUOfPPQ9B2A16/FF6BjEMuYwhSk8SY+gFfRf+AujhBohCR8Jc9IOBQXgvQ8OgbmT08q64fPf+IXgUGfswPnGLj58mHzdcAcEAo6hY/dQmAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDE0OjAzOjMyKzAwOjAwtUYAHgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxNDowMzozMiswMDowMMQbuKIAAAAASUVORK5CYII=';
var imgPTREOK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAACEFBMVEXO6eHO6ODP7ejL07/KyrHQ9fTO597O593O6+TO6eDP8/HFqXy6YArFroXO7ObP7unO6N/P8/DN4tbO6uPP7ujAh0e6Xwm6Xge/gj/P8vDP7+rP8u/N4NPHtpG+eTLBklnP8O3O59/M3My8bB27ZhS7ahm6YQu7ZhPKz7nCmmW8byK8axvM28zP8e7IvZy7aRi7ZxW7ZBC7ZRG8ahrGsYnP8u7CmGK7aBa7aBe6YQy/gkDO6uK9eC+6Yw+7Zxa7ZBHKzra6XgbDoXDFq3+7aRm9dizO5tzAhkbIwKDP8e3O5t29dSq7ZRK6Yg29dy7L1MDKzrfJx6zJya/KzLTKy7PKzLPKzbXKy7LJyK3N5NnP7+vQ8/HQ+frQ+PnQ9/fQ9vbQ9/bP8OzJxKjAiEnBjlLBk1rEonHGtY+/gT7AiUrBj1TAjE/Fr4XP7efP7ObL1cLFrYPGtI24VQC4UQDO7OW5VwC3TwDCl2HQ9/jL1cHAi07BkljM28vJx6u/hUXDm2fIwqTN49fO6+XN5tzFqX3M2ce9dCq5XAO9cyjBkVbL1sTM3c7Iv5++eTHK0Lq+fjm6XwjEpXfJyrHN5dvL077GsIjAi028biC6YAnL0r2+fDa7ZxS6Yg7Cll7Iv57DoG6+fTi7aRfL0ry6Ygy+fTe9dy+5XAS6Yw7K0bvIwqPHuJTHupjHupfHu5jN4dT///8mUFEXAAAAAWJLR0SvzmyjMQAAAAlwSFlzAAAOwwAADsMBx2+oZAAAAAd0SU1FB+YMAw4AFMvI6acAAAHoSURBVCjPY2AAAUYmZhZWBjYQi52Bg5MBCbBxcfPw8vGzC7BxCDIICSNLCYiIiolLMEtKScvIyskrKCJkGPmUlFVU1dR5NTS1xHm0dfgYEebp6onpG+irqxmKG+kbi5tIsiGkTM3E9Q0MzC3M9c0NLCytELo4rdltbM0NYMDOXkNKAKZJysEQIWOg7+gkyQ53urOjC0LKwtDVjQMsYS3MyORuqW+OAPpqHp6MQM9Ze4l62/jYGiIDX2U5P39+oLaAwKDgkNCQkJDQsDAQIzQ8OCQiKBIUJlIKUdExsXHxCfFR/KwgRhxrVGIiOLQEvESSrJJTUlPS2PjTMzKzUrNzctnBrmdjE8jLLyjUKirOyC0JLeC1LS0rlwYGNDD8PT052DmkKyqrqmty2aSiK2rr6oUYGKKkhRnYChoaPXWb3Dj4E3MZGQTYmnNFuLh02RxaWhkY29o7OmW7+HT5Ob3YFNkY+D35u3s0e23F+hgY+219JohbZEycNFnXM1FSeMrUadNniNsaaM9kYJzlq6+vP9vScY7r3Hm18xeoOPL46OtbqCxcBJKyAAWcvrmtOM9iR18DfX1QUCNJAYG5/kILfSgbTQoFqOgDpZbY6ltgAjtVoDOWLlvuiwnUbFcwcK5ctXoNFrB2HQBKf5KDmlHLoAAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxMzo1OTo1NyswMDowMDoXHO0AAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTM6NTk6NTcrMDA6MDBLSqRRAAAAAElFTkSuQmCC';
var imgPTREKO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABfVBMVEXEDxjEDhjCLR/CKR3EDxnEEhq+UB28YxnAPh7EFxvEExrDJh3CKx7DHRy9Xxq7aBS7aBa+VBzCKB3DGhzBMx68ZBi9WhzEGBvEDRjCMB67Zxe7ZxW7aBW8Yhm9XRu7ZhfCLh7ARR67aRW/Sh3EEBnEFhu+WBzDHhzDJR28ZBnBOB7BOh6+UxzDHBvAQBq/Qhi9Wxq7aRa8ZRm/Rxm/QRnDIhzBNR3BNB3BMx3BNR7DHBzDFhnEFRnEFBnEFhnDIh2/UB69Wxi8Wxe+VRzDGxvARh+9WRq9Wxe9XBnCMR7EEhnDIxy+Uhu8ZRe/Sx3EFBrDGRvDHRvAQB28Yxi9WxvDIx3EExnCKx3DHxzDFxrDIhvEFRrDIBvDGhvEERrCLB3DFxi9WRe8YRq+UR3BPB7CJx3EDBjEDhm/Th28XxjDHRjDFhi8WRW9WRzARh7CLx7EERnAQh6+Vhy8YBW9Xhq9XBu8ZhjDHRe9Vxm8Zhq8ZRrDJh/DJh7DJB7///+TS0aXAAAAAWJLR0R+P7hBcwAAAAlwSFlzAAAWJQAAFiUBSVIk8AAAAAd0SU1FB+YMAw4FCdW5cTsAAAE5SURBVCjPY2AgAjDilGFiZgFLMmIoYWVj5+BkZGTk4uZBN42Xj19AUEhYhE1UTBxVn4SklLS0jKyclIy0vAKqFIuikjQQyICwsgqKlKoaSBQMZPjUkbUxamhKw4GAFpIUo4S2AEJKRocLJseoq6dvYCiAAEbGJqYQSUZxETNzCxAwh1JmllYwfRISKtZAYMPIaGttbWenIiGBsI3R3kHQ0cnZhctVx83dwxNJgpHBS9fbx9fPnyEgMCg4JJQRFpBh4RFcjBISkVHRIFVeMbGMcbzx1mCphMSk5JRUTpY0RpBUur+pVgZfZhZYX3aOjIyAaG5evlWBinB4YRG7gIxMMVwK5FElqZIMv9IyGXCIoUiBZGVkYCGJLoUEcEvJFJdDpCoqq9BBCURXgX11DRqorg2DhQYmwJ8wAVajTZNVjYEMAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDE0OjA1OjA1KzAwOjAw83BJNAAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxNDowNTowNSswMDowMIIt8YgAAAAASUVORK5CYII=';
var imgAddPlayer = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAMAAAC6V+0/AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABIFBMVEV+oLt6mrRcdotVbYFMXm5ZcIJcdIhcdYlcdYhcdIhZcIJLXm1GWWhZcYVZcYVGWGdQZ3lQZnhRaHtRaHpRZ3pQZ3lQZ3lPZnlRaHpPZXdOZXZDVmVCVWQpNT9IXG1HXGwpND4nMjs8TVtFWWlGWmpFWWo8TVomMTpdd4xcdotbdYpkfI9lfI9cdoqSoa3b3uLb3+KUo65whZbp6+z////r7e5xhpdadIp+kJ/29/f4+PmAkqH3+PhYc4h8j55+kaBYcoiYprH4+fn5+fqaqLKVo67q7O1lfY/d4eRmfZDe4eSXpbDs7e/5+vpyh5ecqbNXcohxhpbr7O7s7u9zh5hac4fg4+Xg4+aZp7JddotZc4dZcodnfpBnfpFcdYpZcobNc5NHAAAAKHRSTlMAAAAAOrnq7Ozstzk11NMzqKTY09rV2tXa2NOnozTU0jI6t+rs7LY38nTtTwAAAAFiS0dENKmx6f0AAAAJcEhZcwAACxIAAAsSAdLdfvwAAAAHdElNRQfmDAMNMw+3gPsiAAAA/0lEQVQY022QeVPCMBDF1wuKJ4qANwqiEI1HXU3axBa5oYAH4H18/29hk8wwMMP+s29/s0leHsD8QiRqWVY0FtMtsrg0A8srhaIqcnZOtCisrkFcqyK9uLy6pkavw4bZs28Qb+/MbgI2dWfcQXQF00NyHMpxSBi79xT0S4wRA6nNufdQRqxUPc5tqiCp1R3HCRliORT1GklCqtHEiWo20pBqtSdhu5UOjwcdV8qKmrtSup2A6Id6QvjV8NLuoy9Ej44slYylp5GlKea3pn1z2wTy/ILYH5hAdmB3aKILXt/eP7T83IP9gy+z+/3zq8Vf5hBmj7K5Y1X5vG65k9O5fzTlR68NJU1NAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDEzOjUxOjA3KzAwOjAwYSBSfQAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxMzo1MTowNyswMDowMBB96sEAAAAASUVORK5CYII=';
var imgSupPlayer = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAMAAAC6V+0/AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAvVBMVEV+oLt6mrRcdotVbYFMXm5ZcIJcdIhcdYlcdYhZcIJLXm1GWWhZcYVZcYVGWGdQZ3lQZnhRaHtRaHpRZ3pQZ3lQZ3lPZnlRaHpPZXdOZXZDVmVCVWQpNT9IXG1HXGwpND4nMjs8TVtFWWlGWmo8TVomMTpdd4xcdotbdYpadIpcdopwhZZ+kJ+Vo67q7O329/dlfY/d4eT///9mfZDe4eSXpbDs7e/4+Pn3+Phyh5eAkqFac4dZc4dZcodZcoZxO/KfAAAAJnRSTlMAAAAAOrnq7Oy3OTXU0zOopNjT2tXa1drY06ejNNTSMjq36uy2N8+M6pEAAAABYktHRDJA0kzIAAAACXBIWXMAAAsSAAALEgHS3X78AAAAB3RJTUUH5gwDDgk1VmNCsAAAAJNJREFUGNN1ztcOgkAURdFjA3sF7KKoMA6CIE1s//9ZtoTMOLAfV3JzD1CtSXI9S5YazRJabdPiMjtd9CyhPgYiDjESUSlEcmAiP6T2kcmmHySOe2JyHaJA9fwzl+9pUIOQxzDQ3udRnFyykjgi30fplSmlxZNyxo/zcCLiFLPbv93nWCwfvD1XOsrrjbFlMnb7ygvg8zvdxWLNowAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxNDowOTo0OCswMDowMAzRxoAAAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTQ6MDk6NDgrMDA6MDB9jH48AAAAAElFTkSuQmCC';

// PTRE URLs
var galaxyContentLinkTest = "https:\/\/"+server+"\/game\/index.php?page=ingame&component=galaxy&action=fetchGalaxyContent&ajax=1&asJson=1";
var urlToScriptMetaInfos = 'https://openuserjs.org/meta/GeGe_GM/EasyPTRE.meta.js';
var ptreCommonUrlParams = '?tool=' + ptreToolName + '&country=' + country + '&univers=' + universe;
var ptreEasyPTREUrlParams = ptreCommonUrlParams + '&version=' + GM_info.script.version + '&current_player_id=' + currentPlayerID + '&ptre_id=' + GM_getValue(ptreID, '');
// Common endpoints (with OGL / OGI / EasyPTRE)
var urlPTREImportSR = 'https://ptre.chez.gg/scripts/oglight_import.php?tool=' + ptreToolName;
var urlPTREPushActivity = 'https://ptre.chez.gg/scripts/oglight_import_player_activity.php' + ptreCommonUrlParams;
var urlPTREGetPlayerInfos = 'https://ptre.chez.gg/scripts/oglight_get_player_infos.php' + ptreCommonUrlParams;
var urlPTREPushGalaUpdate = 'https://ptre.chez.gg/scripts/api_galaxy_import_infos.php' + ptreCommonUrlParams;
var urlPTREGetRanks = 'https://ptre.chez.gg/scripts/api_get_ranks.php' + ptreCommonUrlParams;
// EasyPTRE specific endpoints
var urlPTRESyncDataV2 = 'https://ptre.chez.gg/scripts/api_sync_data_v2.php' + ptreEasyPTREUrlParams; // Every data sync (see syncWithPTRE)
var urlPTREGetPhalanxInfos = 'https://ptre.chez.gg/scripts/api_get_phalanx_infos.php' + ptreEasyPTREUrlParams;
var urlPTREGetGEEInfos = 'https://ptre.chez.gg/scripts/api_get_gee_infos_v2.php' + ptreEasyPTREUrlParams;
var urlPTREGetXpdEvents = 'https://ptre.chez.gg/scripts/api_get_xpd_events.php' + ptreEasyPTREUrlParams;
var urlcheckForPTREUpdate = 'https://ptre.chez.gg/scripts/api_check_updates.php' + ptreEasyPTREUrlParams;
var urlPTREIngameAction = 'https://ptre.chez.gg/scripts/api_ingame_action.php' + ptreEasyPTREUrlParams;
var urlPTREIngamePopUp = 'https://ptre.chez.gg/scripts/api_ingame_popup.php' + ptreEasyPTREUrlParams;
var urlPTREGetOrionInfos = 'https://ptre.chez.gg/scripts/api_get_orion_infos.php' + ptreEasyPTREUrlParams;

// Load debug value once
ptreEnableConsoleDebugValue = getConfig('enableConsoleDebug');

// ****************************************
// MAIN EXEC
// OGame pages
// ****************************************

if (modeEasyPTRE == "ingame") {
    // Run on EVERY pages (Empire page is in standalone mode)
    consoleDebug("[INIT] Any page detected");
    setTimeout(improvePageAny, ptreImprovePageDelay);

    // Global Sync (no need to run it if only browsing pages)
    const globalSyncDue = isGlobalSyncDue(ptreGlobalPTRESyncTimeout);
    if (globalSyncDue) {
        setTimeout(globalPTRESync, 3000);
    }

    // Check for new script version only (no need to run it if only browsing pages)
    setTimeout(updateLastAvailableVersion, 4000);

    // Prepare next Backend Check
    // This is not enabled by default (checkForUpdateCooldown <= 0)
    // It only check if update is needed, it does not do the update
    setTimeout(runAutoCheckForPTREUpdate, 5000);

    // Run garbage collector
    if (getCurrentUnixTS() > (Number(GM_getValue(ptreLastGarbageCollection, 0)) + ptreGarbageCollectionTimeout)) {
        setTimeout(runGarbageCollection, 6000);
    }

    // SPECIFIC PAGES
    if (/component=overview/.test(location.href)) {
        // Toggle events on Overview page
        if (getConfig('toggleEventsOverview')) {
            toggleEvents();
        }
    } else if (/component=galaxy/.test(location.href)) {
        // Galaxy page: Set routines
        consoleDebug("[INIT] Galaxy page detected");
        setTimeout(improvePageGalaxy, ptreImprovePageDelay);
        // Get latest Team data (DNP / Hot / galaxy events) before browsing:
        // icons are colored when systems are displayed, and re-colored when sync answers
        // Not needed if a Global sync is starting (it gets the same data)
        if (globalSyncDue) {
            consoleDebug("[INIT] Team data sync skipped (Global sync starting)");
        } else if (getConfig('teamKey') != '' && getIGCurrentTS() > (getConfig('lastTeamDataSync') + ptreMinSyncCooldown)) {
            syncWithPTRE({pull: ptreSyncPullTeamData});
        } else {
            consoleDebug("[INIT] Team data sync skipped (" + ptreMinSyncCooldown + "-sec cooldown)");
        }
    } else if (/component=messages/.test(location.href)) {
        // Message page: Add PTRE send SR button
        consoleDebug("[INIT] Message page detected");
        setTimeout(improvePageMessages, ptreImprovePageDelay);
    } else if (/page=ingame&component=fleetdispatch/.test(location.href)) {
        // Save fleeters techs in order to send it to simulator from PTRE pages
        // Huge QOL to not add them manually
        consoleDebug("[INIT] Fleet page detected");
        setTimeout(improvePageFleet, ptreImprovePageDelay);
    } else if (/page=ingame&component=facilities/.test(location.href)) {
        // Capture Phalanx level
        consoleDebug("[INIT] Facilities page detected");
        setTimeout(improvePageFacilities, ptreImprovePageDelay);
    } else if (/page=ingame&component=buddies/.test(location.href)) {
        // Buddies Page
        consoleDebug("[INIT] Buddies page detected");
        setTimeout(improvePageBuddies, ptreImprovePageDelay);
    } else if (/page=ingame&component=orion/.test(location.href)) {
        // Orion page: tabs are loaded with AJAX, improvePageOrion handles them all
        consoleDebug("[INIT] Orion page detected");
        setTimeout(improvePageOrion, ptreImprovePageDelay);
    }
}

// ****************************************
// MAIN EXEC
// OGame standalone pages (no game time)
// Empire page: nothing must run on it
// ****************************************

if (modeEasyPTRE == "standalone") {
    if (/component=combatsim/.test(location.href)) {
        consoleDebug("[INIT] Combat simulator page detected");
        setTimeout(improvePageCombatSim, ptreImprovePageDelay);
    }
}

if (modeEasyPTRE == "ingame" || modeEasyPTRE == "standalone") {
    setTimeout(initPTRETranslator, ptreImprovePageDelay);
}

// ****************************************
// MAIN EXEC
// PTRE pages only
// ****************************************

if (modeEasyPTRE == "ptre") {
    // Remove EasyPTRE notification from PTRE website
    if (document.getElementById("easyptre_install_notification")) {
        document.getElementById("easyptre_install_notification").remove();
    }

    // Display Lifeforms research on PTRE Lifeforms page
    if (/ptre.chez.gg\/\?page=lifeforms_researchs/.test(location.href)){
        if (universe != 0) {
            console.log("[EasyPTRE] [LF] PTRE Lifeforms page detected: "+country+"-"+universe);
            const json = GM_getValue(ptreTechnosJSON, '');
            if (json != '') {
                const tab = parsePlayerResearchs(json, "tab");
                const lastRefreshUnix = getConfig('lastTechnosRefreshUnix');
                const lastRefreshLabel = '<div>Last EasyPTRE update: ' + getUnixTSLabel(lastRefreshUnix) + '</div>';
                document.getElementById("tech_from_easyptre").innerHTML = lastRefreshLabel + tab;
                console.log("[EasyPTRE] [LF] Updating lifeforms page");
            } else {
                console.log("[EasyPTRE] [LF] No lifeforms data saved");
            }
        }
    }

    // Update PTRE Spy Report Pages
    if (/ptre.chez.gg\/\?iid/.test(location.href)){
        console.log("[EasyPTRE] [SR] PTRE Spy Report page detected: "+country+"-"+universe);
        const json = GM_getValue(ptreTechnosJSON, '');
        if (json != '') {
            const linkElement = document.getElementById("simulate_link");
            let hrefValue = linkElement.getAttribute("href");
            var prefill = parsePlayerResearchs(json, "prefill");
            hrefValue = hrefValue.replace("replaceme", prefill);
            linkElement.setAttribute("href", hrefValue);
            document.getElementById("simulator_comment").innerHTML = "Your researches has been detected by EasyPTRE and will be sent to the simulator";
            console.log("[EasyPTRE] [SR] Updating simulator link");
        } else {
            console.log("[EasyPTRE] [SR] No lifeforms data saved");
        }
    }

    // Simulate landing page - inject local techs into prefill + show tech preview
    if (/ptre\.chez\.gg\/scripts\/simulate\.php/.test(location.href)) {
        var landingMeta = document.querySelector('meta[name="ptre-simulate-landing"]');
        if (landingMeta) {
            console.log("[EasyPTRE] [SIM] Simulate landing page detected: "+country+"-"+universe);
            const srKey = document.querySelector('meta[name="ptre-sr-key"]').content;
            const simUrlBase = document.querySelector('meta[name="ptre-simulator-url-base"]').content;
            const techsJSON = GM_getValue(ptreTechnosJSON, '');
            const techsDiv = document.getElementById('ptre-detected-techs');
            const updateDiv = document.getElementById('ptre-last-update');
            const continueBtn = document.getElementById('ptre-continue-btn');

            if (techsJSON != '') {
                try {
                    const prefill = parsePlayerResearchs(techsJSON, 'prefill');
                    if (continueBtn) {
                        continueBtn.href = simUrlBase + '/en?SR_KEY=' + srKey + '#prefill=' + prefill;
                    }
                    if (updateDiv) {
                        updateDiv.innerHTML = 'Last EasyPTRE update: ' + getUnixTSLabel(getConfig('lastTechnosRefreshUnix'));
                    }
                    if (techsDiv) {
                        techsDiv.innerHTML = parsePlayerResearchs(techsJSON, 'tab');
                    }
                    console.log("[EasyPTRE] [SIM] Prefill built from local techs ("+country+"-"+universe+")");
                } catch (e) {
                    console.error("[EasyPTRE] [SIM] Failed to build prefill", e);
                }
            } else {
                if (techsDiv) {
                    var fleetUrl = 'https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=fleetdispatch';
                    techsDiv.innerHTML = '<div class="ptre-warning">'
                        + '&#9888; EasyPTRE is installed, but no lifeform data cached for <b>'+country+'-'+universe+'</b>.<br>'
                        + 'Visit your <a href="'+fleetUrl+'" target="_blank" style="color: var(--clr-primary);">ingame Fleet page</a> for that universe to pre-fill the simulator with your researches.'
                        + '</div>';
                }
                console.log("[EasyPTRE] [SIM] No local techs cached for "+country+"-"+universe);
            }
        }
    }
}

