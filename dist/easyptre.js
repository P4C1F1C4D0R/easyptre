// ==UserScript==
// @name         EasyPTRE
// @namespace    https://openuserjs.org/users/GeGe_GM
// @version      0.23.2
// @description  Plugin to use PTRE's features with AGR / OGL / OGI. Check https://ptre.chez.gg/
// @author       GeGe_GM
// @license      MIT
// @copyright    2022, GeGe_GM
// @match        https://*.ogame.gameforge.com/game/*
// @match        https://ptre.chez.gg/*
// @updateURL    https://openuserjs.org/meta/GeGe_GM/EasyPTRE.meta.js
// @downloadURL  https://openuserjs.org/install/GeGe_GM/EasyPTRE.user.js
// @icon         https://ptre.chez.gg/img/easyptre/easyptre_icon_mini.png
// @run-at       document-end
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_xmlhttpRequest
// @connect      www.tampermonkey.net
// @connect      ogame.gameforge.com
// @connect      ptre.chez.gg
// @connect      openuserjs.org
// @connect      translate.googleapis.com
// @supportURL   https://discord.gg/WsJGC9G
// ==/UserScript==

// ****************************************
// Build date: Thu Dec 10 17:08:25 CET 2026
// ****************************************

// Generated from CHANGELOG.md by scripts/changelog-to-html.js
const ptreChangelogHTML = "<div class=\"ptreSubTitle\">Unreleased (next version)</div>- [Added] Optional live translation of the EasyPTRE interface with Google Translate (globe button in the panel header, &quot;Translation&quot; section in Settings). Disabled by default<div><hr></div><div class=\"ptreSubTitle\">0.23.2 (2026-12-05)</div>- [Added] Orion scanner: sort missions by MSU/Li or by MSU, and display delivery missions first (in the scanner tab)<br>- [Changed] Settings: saved automatically, no more SAVE button<br>- [Changed] Settings: rework Orion parameters<div class=\"ptreSubTitle\">0.23.1 (2026-12-04)</div>- [Added] Orion scanner and missions: danger badge on each anomaly (military top players in the system or within the systems range), hover or click it to display the anomaly details<br>- [Added] Orion: allies (yourself, your alliance members and your PTRE Team members with shared phalanx) are ignored in the danger level<div class=\"ptreSubTitle\">0.23.0 (2026-12-04)</div>- [Added] Menu: Previous button, to go back to the previous view<br>- [Changed] Sync: rework sync mechanism<br>- [Changed] PTRE Targets: Hot targets (recently spied by the Team) are listed with PTRE targets<div><hr></div><div class=\"ptreSubTitle\">0.22.1 (2026-12-03)</div>- [Added] Orion missions: transporters needed on delivery missions (Small and Large Cargo)<br>- [Added] Combat simulator (anomaly waves): EasyPTRE Orion Helper box, to keep only one ship type of your loaded fleet with a chosen amount<br>- [Changed] Orion: tab detection refactored, every tab is handled without page reload<br>- [Fixed] Orion scanner: MSU/Li badge tooltips were not always displayed<div class=\"ptreSubTitle\">0.22.0 (2026-12-01)</div>- [Added] Orion scanner: MSU per Lithium badge on each mission, colored according to a target set in the settings (default: 20, 0 = disabled)<br>- [Added] Configuration export / import<br>- [Added] Logs export<br>- [Changed] Configuration of each universe is now stored in a single key (<code>ptre-&lt;country&gt;-&lt;universe&gt;-Config</code>). It is migrated automatically the first time each universe is played with this version<br>- [Fixed] Orion: PTRE button was also displayed on our own coords on missions tab, it is now only displayed on the anomaly coords<div><hr></div><div class=\"ptreSubTitle\">0.21.1 (2026-11-25)</div>- [Changed] Galaxy toolbar: more compact, stats on their own line, pop-up legend displayed on hover or click<br>- [Fixed] OGInfinity was sometimes detected too late on the galaxy page: activities and galaxy events were sent by both EasyPTRE and OGI<div class=\"ptreSubTitle\">0.21.0 (2026-11-22)</div>- [Changed] Redesigned EasyPTRE panel: cleaner layout, adapts to small screens, can be moved (drag the title, double-click to reset), closes with Escape<br>- [Changed] New notifications: colored by type (success, warning, error), can be closed, stay displayed while hovered<br>- [Changed] Galaxy toolbar, galaxy pop-up and Orion pop-up redesigned with the same look<div><hr></div><div class=\"ptreSubTitle\">0.20.0 (2026-11-22)</div>- [Added] Inactive universes are automatically cleaned: galaxy data after 7 days of inactivity, every key (except Team Key) after 1 year<br>- [Added] TM Keys menu: option to also delete the Team Key when purging a universe<br>- [Added] Changelog is now available on <a href=\"https://github.com/ogame-paye-ton-re/easyptre/blob/master/CHANGELOG.md\" target=\"_blank\">GitHub</a><br>- [Changed] All calls to PTRE now use a single HTTP client: an error message is displayed instead of an endless &quot;Loading...&quot; when PTRE cannot be reached<br>- [Changed] Galaxy storage is written after 2 seconds of inactivity instead of after each system<br>- [Changed] Live check is paused while the OGame tab is hidden<br>- [Changed] Notifications: each message is removed independently<br>- [Removed] jQuery library<br>- [Removed] OGame V12 compatibility code<div><hr></div><div class=\"ptreSubTitle\">0.19.1 (2026-11-06)</div>- [Fixed] Orion: PTRE button moved to the lithium cost cell on scanner page<div class=\"ptreSubTitle\">0.19.0 (2026-11-06)</div>- [Added] Orion: PTRE button on scanner and missions anomalies, showing players of the system and the military top X within Y systems (settings)<div><hr></div><div class=\"ptreSubTitle\">0.18.1 (2026-11-05)</div>- [Fixed] Lifeform researches not saved anymore from fleet page (OGame changed the fleet API tooltip format)<div class=\"ptreSubTitle\">0.18.0 (2026-08-06)</div>- [Added] Integrate Fight Events module from <a href=\"https://www.expedetector.eu\" target=\"_blank\">Expedetector.eu</a><div><hr></div><div class=\"ptreSubTitle\">0.17.1 (2026-08-06)</div>- [Fixed] Missing menu reload for GEE and F&amp;P<div class=\"ptreSubTitle\">0.17.0 (2026-08-02)</div>- [Added] Full rework of the Galaxy Events Explorer (GEE)<br>- [Changed] Integrate Friends &amp; Phalanx to main menu<br>- [Changed] Rework menu icons<div><hr></div><div class=\"ptreSubTitle\">0.16.0 (2026-07-28)</div>- [Changed] Phalanx list sorted by coordinates<br>- [Fixed] OGame V13 compatibility (should still work on V12)<br>- [Fixed] Lifeform researches are now auto-injected into the simulator when you open a PTRE spy report link (from Discord / Website)<div><hr></div><div class=\"ptreSubTitle\">0.15.1 (2026-04-05)</div>- [Changed] Add pop-up button legend<br>- [Fixed] Disable galaxy pop-up button when no Team Key<div class=\"ptreSubTitle\">0.15.0 (2026-03-29)</div>- [Added] Ingame notes menu<br>- [Added] Improve Phalanx update (all at once)<br>- [Added] Move galaxy pop-up feature from Beta to release<br>- [Added] Setting to disable galaxy pop-up<br>- [Added] Tampermonkey Keys management menu<br>- [Changed] Refacto menus and design<br>- [Fixed] Galaxy pop-up conflict with OGLight<div><hr></div><div class=\"ptreSubTitle\">0.14.3 (2026-03-25)</div>- [Fixed] Add openuserjs.org to connect list<div class=\"ptreSubTitle\">0.14.2 (2026-03-22)</div>- [Added] In-memory cache during galaxy browsing<br>- [Added] Little alert when Team Key is missing or EasyPTRE is not up-to-date<br>- [Fixed] Timestamp management<br>- [Fixed] Several code cleaning and optimizations<div class=\"ptreSubTitle\">0.14.0 (2026-01-13)</div>- [Changed] Global code refacto and polish<div><hr></div><div class=\"ptreSubTitle\">0.13.3 (2026-01-13)</div>- [Fixed] Several bugfix and polish<div class=\"ptreSubTitle\">0.13.0 (2026-01-07)</div>- [Added] Sync galaxy events and recent targets from PTRE<br>- [Added] Highlight galaxy events and targets in galaxy view (beta)<br>- [Added] Improve galaxy pop-up (beta)<br>- [Added] Send debris fields alongside activities<br>- [Changed] Improve galaxy info storage<div><hr></div><div class=\"ptreSubTitle\">0.12.2 (2026-01-03)</div>- [Added] Ingame shared notes, linked to targets (beta)<div class=\"ptreSubTitle\">0.12.0 (2026-01-02)</div>- [Added] Improve galaxy view with recent targets highlighting and ranks (beta)<br>- [Added] Do Not Probe feature (beta)<br>- [Added] Setting: Toggle events on Overview page<br>- [Added] Setting: Miner mode (if you want to help your Team without every UX improvements)<br>- [Added] Setting: Beta mode (to get Tech Preview features in advance)<br>- [Added] Logs system (for debug)<br>- [Changed] Refacto targets display<br>- [Changed] A lot of background improvements<div><hr></div><div class=\"ptreSubTitle\">0.11.4 (2025-10-21)</div>- [Fixed] Phalanx purge and update<div class=\"ptreSubTitle\">0.11.3 (2025-10-20)</div>- [Added] Manual update procedure<br>- [Changed] Improve update visibility<div class=\"ptreSubTitle\">0.11.2 (2024-11-10)</div>- [Fixed] Galaxy pushs<div class=\"ptreSubTitle\">0.11.1 (2024-10-23)</div>- [Added] Buddies in Friends &amp; Phalanx feature<br>- [Added] Filters in Friends &amp; Phalanx feature<div class=\"ptreSubTitle\">0.11.0 (2024-10-21)</div>- [Added] Friends &amp; Phalanx feature<div><hr></div><div class=\"ptreSubTitle\">0.10.4 (2024-10-19)</div>- [Added] Changelog feature<br>- [Fixed] Some minor CSS issues<div class=\"ptreSubTitle\">0.10.3 (2024-10-18)</div>- [Added] Manage moon ID and relocation related to phalanx sharing<br>- [Changed] Rework global design<div class=\"ptreSubTitle\">0.10.2 (2024-10-17)</div>- [Fixed] Counter-spy timestamp after V12 update<div class=\"ptreSubTitle\">0.10.1 (2024-09-16)</div>- [Added] Allow removing Team Key from settings<div class=\"ptreSubTitle\">0.10.0 (2024-09-09)</div>- [Added] Galaxy events tracking and sharing (same feature as OGL/OGI but for AGR)<br>- [Added] Share Phalanx level with PTRE Team (AGR/OGL/OGI)<br>- [Added] PTRE Toolbar in galaxy view (AGR/OGL/OGI)<br>- [Added] New button to fetch events from Galaxy Event Explorer (AGR/OGL/OGI)<br>- [Added] New button to fetch closest friend Phalanx (AGR/OGL/OGI)<br>- [Added] Save lifeform researches to PTRE in order to send them from website to simulator (AGR/OGL/OGI)<br>- [Changed] Rework buttons and UI<div><hr></div><div class=\"ptreSubTitle\">0.8.0 (2024-06-28)</div>- [Added] Send counter spy messages as activities<br>- [Fixed] AGR spy table customization (following message page rework)<br>- [Fixed] Send spy report button in message page (following message page rework)<div><hr></div><div class=\"ptreSubTitle\">0.7.6 (2024-01-09)</div>- [Added] Import AGR custom lists to PTRE tracking list (in addition of basic lists)<br>- [Changed] Improve notification system (keep 5 sec history)<div class=\"ptreSubTitle\">0.7.5 (2023-12-25)</div>- [Added] Display target top fleet directly into EasyPTRE panel<br>- [Added] Help menu<div class=\"ptreSubTitle\">0.7.4 (2023-11-30)</div>- [Added] Sync AGR/PTRE targets list with teammates via PTRE (non-mandatory)<br>- [Added] Private targets list management system (in order to not share)<br>- [Added] Debug mode option<br>- [Added] Script will check, once a day, for updates and display a label<br>- [Fixed] Pushing activities when refreshing same system<br>- [Fixed] Remove AGR &quot;Traders&quot; from targets lists (&quot;Friends&quot; were already removed)<br>- [Fixed] Galaxy page detection (depending on from where player clicks)<br>- [Fixed] Add scrollbar to targets list<br>- [Fixed] Move EasyPTRE panel to right side in order to not overlap with AGR";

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

// ****************************************
// Add PTRE styles
// Every color / size used by EasyPTRE is a --ptre-* variable (OGame look)
// ****************************************
GM_addStyle(`
:root {
    --ptre-success: #99CC00;
    --ptre-error: #D43635;
    --ptre-warning: #D29D00;
    --ptre-vacation: aqua;
    --ptre-title: #6f9fc8;
    --ptre-accent: #299f9b;
    --ptre-bg: #171d22;
    --ptre-bg-dark: #101518;
    --ptre-border: #2a3540;
    --ptre-border-dark: black;
    --ptre-cell: #12171C;
    --ptre-cell-alt: #0d1014;
    --ptre-cell-highlight: #1031a0;
    --ptre-radius: 8px;
    --ptre-radius-small: 6px;
}
.ptreSuccess {
    color: var(--ptre-success);
}
.ptreError {
    color: var(--ptre-error);
}
.ptreWarning {
    color: var(--ptre-warning);
}
.ptreVacation {
    color: var(--ptre-vacation);
}
.ptreBold {
    font-weight: bold;
}
.ptreSmall {
    font-size: 8pt;
    font-weight: normal;
}
.ptreCategoryTitle {
    color: var(--ptre-title);
    font-weight: bold;
    margin: 10px;
}
.ptreSubTitle {
    color: var(--ptre-title);
    margin: 10px;
}
.ptreNotificationTitle {
    color: var(--ptre-title);
    font-weight: bold;
}
.ptre_ship {
    background-image: url('https://gf3.geo.gfsrv.net/cdn84/3b19b4263662f5a383524052047f4f.png');
    background-repeat: no-repeat;
    height: 28px;
    width: 28px;
    display: block;
}
.ptre_ship_202 {
    background-position: 0 0;
}
.ptre_ship_203 {
    background-position: -28px 0;
}
.ptre_ship_204 {
    background-position: -56px 0;
}
.ptre_ship_205 {
    background-position: -84px 0;
}
.ptre_ship_206 {
    background-position: -112px 0;
}
.ptre_ship_207 {
    background-position: -140px 0;
}
.ptre_ship_208 {
    background-position: -168px 0;
}
.ptre_ship_209 {
    background-position: -196px 0;
}
.ptre_ship_210 {
    background-position: -224px 0;
}
.ptre_ship_211 {
    background-position: -252px 0;
}
.ptre_ship_212 {
    background-position: -280px 0;
}
.ptre_ship_213 {
    background-position: -308px 0;
}
.ptre_ship_214 {
    background-position: -336px 0;
}
.ptre_ship_215 {
    background-position: -364px 0;
}
.ptre_ship_217 {
    background-position: -448px 0;
}
.ptre_ship_218 {
    background-position: -392px 0;
}
.ptre_ship_219 {
    background-position: -420px 0;
}
/* EasyPTRE buttons only (OGame / other tools buttons are not affected), :where() keeps a low specificity */
:where(#ptreMainWrapper, .ptrePopup, #ptreGalaxyToolBar, #ptreTopRightMenuButton) .button,
:where(.ptreButton) {
    padding: 0px;
}
/* ---------- UI helpers (13-ui.js) ---------- */
.ptreTable {
    width: 100%;
    border-collapse: separate;
    border-spacing: 2px;
}
.ptreTable th, .ptreTable td {
    padding: 3px 6px;
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius-small);
    background-color: var(--ptre-cell-alt);
    font-weight: normal;
    vertical-align: middle;
}
.ptreTable th {
    background-color: var(--ptre-cell);
    color: var(--ptre-title);
    text-align: center;
}
.ptreTable tbody tr:nth-child(even) td {
    background-color: var(--ptre-cell);
}
.ptreTable tbody tr.ptreRowHighlight td {
    background-color: var(--ptre-cell-highlight);
}
.ptreNoteTextarea {
    width: 100%;
    min-height: 60px;
    box-sizing: border-box;
}
.ptreAlign-left {
    text-align: left;
}
.ptreAlign-center {
    text-align: center;
}
.ptreAlign-right {
    text-align: right;
}
.ptreInfoTable td:last-child {
    width: 35%;
}
.ptreSection {
    margin-bottom: 14px;
}
.ptreSectionHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
}
.ptreSectionHeader .ptreCategoryTitle {
    margin: 0;
}
.ptreSectionActions {
    display: flex;
    gap: 4px;
}
.ptreButton {
    cursor: pointer;
}
.ptreList {
    margin: 4px 0 4px 20px;
    padding: 0;
}
ol.ptreList {
    list-style: decimal;
}
ul.ptreList {
    list-style: disc;
}
.ptreColumns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
    text-align: center;
}
.ptreColumn .ptreTable {
    margin-bottom: 6px;
}
.ptreColumn .ptreSubTitle {
    margin: 0 0 6px 0;
}
.ptreMonospace {
    font-family: monospace;
    white-space: pre;
}
.ptreLoading {
    text-align: center;
    padding: 20px;
    color: var(--ptre-warning);
}
.ptreSpinner {
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-right: 8px;
    vertical-align: middle;
    border: 2px solid var(--ptre-title);
    border-top-color: transparent;
    border-radius: 50%;
    animation: ptreSpin 0.8s linear infinite;
}
@keyframes ptreSpin {
    to { transform: rotate(360deg); }
}
.ptreMessageBlock {
    padding: 6px 10px;
    margin: 6px 0;
    border-left: 3px solid var(--ptre-title);
    border-radius: var(--ptre-radius-small);
    background-color: var(--ptre-bg-dark);
}
.ptreMessageBlock-success {
    border-left-color: var(--ptre-success);
}
.ptreMessageBlock-error {
    border-left-color: var(--ptre-error);
}
.ptreMessageBlock-warning {
    border-left-color: var(--ptre-warning);
}
/* ---------- Main panel ---------- */
#ptreMainWrapper {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 11000;
    width: min(750px, calc(100vw - 20px));
    font-size: 10pt;
}
#ptreMainBox {
    display: flex;
    flex-direction: column;
    /* Keep room for the OGame fixed footer bar (#siteFooter) */
    max-height: min(820px, calc(100vh - 60px));
    background-color: var(--ptre-bg);
    border: 2px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
    overflow: hidden;
}
#ptreMainHeader {
    display: flex;
    flex-direction: column;
    padding: 5px 10px;
    border-bottom: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
#ptreMainHeaderTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    cursor: move;
    user-select: none;
}
#ptreMainTitle {
    color: var(--ptre-title);
    font-weight: bold;
    font-size: 11pt;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
#ptreMainHeaderButtons {
    display: flex;
    gap: 4px;
    flex-shrink: 0;
    cursor: default;
}
.ptreHeaderBtn {
    cursor: pointer;
    padding: 4px 8px;
    min-width: 0;
}
#messageDivInPanel {
    min-height: 0;
    padding: 4px 10px 2px 10px;
    font-size: 9pt;
    text-align: center;
}
#messageDivInPanel:empty {
    display: none;
}
#ptreMainBody {
    display: flex;
    flex: 1 1 auto;
    min-height: 0;
}
#ptreMainContent {
    flex: 1;
    padding: 10px;
    overflow-y: auto;
    min-width: 0;
}
#ptreMainNav {
    width: 110px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 6px;
    overflow-y: auto;
    border-left: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptreNavBtn {
    display: block;
    text-align: center;
    cursor: pointer;
    padding: 4px 2px;
    min-width: 0;
}
.ptreNavBtn.ptreNavActive {
    outline: 2px solid var(--ptre-accent);
}
.ptreNavSeparator {
    border-top: 1px solid var(--ptre-border);
    margin: 4px 0;
}
#ptreMainWrapper.ptreDragging {
    opacity: 0.85;
}
/* Narrow windows: icons only in navigation and header buttons */
@media (max-width: 900px) {
    #ptreMainNav {
        width: 36px;
    }
    .ptreNavLabel, .ptreHeaderBtnLabel {
        display: none;
    }
}
#ptreMainFooter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 10px;
    border-top: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
    font-size: 9pt;
}
#ptreMainFooterMsg {
    padding: 2px 10px 4px 10px;
    background-color: var(--ptre-bg-dark);
    font-size: 9pt;
    text-align: center;
}
#ptreMainFooterMsg:has(#ptreUpdateVersionMessage:empty) {
    display: none;
}
#ptreToasts {
    position: fixed;
    bottom: 30px;
    right: 10px;
    z-index: 11001;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    pointer-events: none;
}
.ptreToast {
    pointer-events: auto;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    min-width: 220px;
    max-width: 380px;
    padding: 8px 10px;
    font-size: 9pt;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-left: 4px solid var(--ptre-title);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
    animation: ptreToastIn 0.2s ease-out;
    transition: opacity 0.2s, transform 0.2s;
}
.ptreToast.ptreToastOut {
    opacity: 0;
    transform: translateX(20px);
}
@keyframes ptreToastIn {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
}
.ptreToastIcon {
    font-weight: bold;
    color: var(--ptre-title);
}
.ptreToastBody {
    flex: 1;
    word-break: break-word;
}
.ptreToastClose {
    cursor: pointer;
    opacity: 0.6;
}
.ptreToastClose:hover {
    opacity: 1;
}
.ptreToast-success {
    border-left-color: var(--ptre-success);
}
.ptreToast-success .ptreToastIcon {
    color: var(--ptre-success);
}
.ptreToast-warning {
    border-left-color: var(--ptre-warning);
}
.ptreToast-warning .ptreToastIcon {
    color: var(--ptre-warning);
}
.ptreToast-error {
    border-left-color: var(--ptre-error);
}
.ptreToast-error .ptreToastIcon {
    color: var(--ptre-error);
}
.ptreSavedMark {
    margin-left: 6px;
    font-size: 8pt;
    color: var(--ptre-success);
    white-space: nowrap;
}
#ptreGalaxyToolBar {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
    padding: 6px 10px;
    font-weight: revert;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
}
.ptreToolbarRow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}
.ptreToolbarTitle {
    color: var(--ptre-title);
    font-weight: bold;
}
.ptreLegendToggle {
    position: relative;
    margin-left: auto;
    cursor: pointer;
}
.ptreLegendPopup {
    display: none;
    position: absolute;
    right: 0;
    bottom: calc(100% + 4px);
    z-index: 1000;
    flex-direction: column;
    gap: 4px;
    padding: 6px 10px;
    white-space: nowrap;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
}
.ptreLegendToggle:hover .ptreLegendPopup,
.ptreLegendToggle.ptreOpen .ptreLegendPopup {
    display: flex;
}
.ptreLegendItem {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.ptreLegendIcon {
    width: 10px;
    height: 10px;
    border: 3px solid transparent;
}
.ptreLegend-hot {
    border-color: green;
}
.ptreLegend-event {
    border-color: orange;
}
.ptreLegend-dnp {
    border-color: red;
}
.ptreToolbarFooter {
    padding-top: 4px;
    border-top: 1px solid var(--ptre-border);
    color: #848484;
}
/* ---------- Pop-ups (galaxy, Orion) ---------- */
.ptrePopup {
    font-size: 10pt;
    background-color: var(--ptre-bg);
    border: 2px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
    overflow: hidden;
}
.ptrePopupHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 5px 10px;
    border-bottom: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptrePopupTitle {
    color: var(--ptre-title);
    font-weight: bold;
    font-size: 11pt;
}
.ptrePopupBody {
    padding: 8px 10px;
}
#ptreGalaxyPopUp {
    position: absolute;
    z-index: 10000;
    width: 420px;
    max-width: calc(100vw - 20px);
}
#ptreOrionPopUp {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 11000;
    display: flex;
    flex-direction: column;
    min-width: 350px;
    max-width: min(600px, calc(100vw - 20px));
    max-height: calc(100vh - 60px);
}
#ptreOrionPopUp .ptrePopupBody {
    overflow-y: auto;
}
#ptreCombatSimBox {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 100; /* Above the simulator (up to 10), under the game dialogs (jQuery UI: 1000+) */
    width: 360px;
}
#ptreCombatSimBox.ptreMinimized {
    width: auto;
    padding: 3px;
    line-height: 0;
}
.ptreCombatSimTable {
    margin: 4px 0;
    border-collapse: collapse;
}
.ptreCombatSimTable th, .ptreCombatSimTable td {
    padding: 2px;
    text-align: center;
}
.ptreCombatSimTable .ptreCombatSimShip {
    min-width: 60px;
}
.ptreCombatSimTable .ptreCombatSimShip.ptreSelected {
    outline: 2px solid var(--ptre-success);
}
.ptrePopupFooter {
    padding: 4px 10px;
    border-top: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptreOrionButton {
    vertical-align: middle;
    margin-left: 4px;
    padding: 1px;
    border: 1px solid var(--ptre-accent);
    border-radius: 4px;
}
/* Border around the icon, not inside its size: more specific than OGame "box-sizing: border-box" rules
   ("#orioncomponent .orionTabContentWrapper *" on missions tab, "#scanner .scannerResultCard *" on scanner tab) */
#orioncomponent .orionTabContentWrapper .ptreOrionButton,
#scanner .scannerResultCard .ptreOrionButton {
    box-sizing: content-box;
}
/* Own line in the rewards list (flex wrap) */
.ptreOrionTransporters {
    flex-basis: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
}
/* EasyPTRE framed boxes on Orion pages: PTRE icon on the left */
.ptreOrionTransportersBox, .ptreOrionDanger {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 2px;
    padding: 2px 8px 2px 4px;
    border: 1px solid var(--ptre-accent);
    border-radius: var(--ptre-radius);
    font-weight: bold;
}
.ptreOrionDanger {
    margin: 0 0 0 6px;
    font-size: 11px;
    white-space: nowrap;
    vertical-align: middle;
    cursor: pointer;
}
.ptreOrionTitle {
    display: flex;
    align-items: center;
    gap: 6px;
}
.ptreOrionBox {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    font: bold 12px Verdana, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
}
/* OGame title text-shadow / filter make the text blurry */
.scannerResultCard .ptreOrionBox, .scannerResultCard .ptreOrionBox *,
.scannerResultCard .ptreOrionDanger, .scannerResultCard .ptreOrionDanger * {
    text-shadow: none;
    filter: none;
}
/* EasyPTRE Orion badges (MSU/Li, Premium item, Lithium, Random ships): framed, with PTRE logo */
.ptreOrionBadge {
    padding: 1px 8px;
    border: 1px solid currentColor;
    border-radius: 5px;
    line-height: 16px;
    white-space: nowrap;
}
.ptreOrionBadge img {
    vertical-align: middle;
    margin: -2px 4px 0 0;
}
/* Scanner sort bar (under the "Scanned anomalies" title) */
.ptreOrionScannerBar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin: 4px 0 8px;
    padding: 4px 10px;
    border: 1px solid var(--ptre-accent);
    border-radius: 5px;
    font: bold 11px Verdana, Arial, sans-serif;
    color: var(--ptre-title);
}
.ptreOrionScannerBar label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
}
.ptreOrionScannerBar input {
    margin: 0;
    cursor: pointer;
}
.scannerResultCard.ptreOrionHighlight {
    outline: 2px solid var(--ptre-warning);
    outline-offset: -2px;
    border-radius: 4px;
    animation: ptreOrionGlow 1.8s ease-in-out infinite;
}
@keyframes ptreOrionGlow {
    0%, 100% { box-shadow: 0 0 6px 1px var(--ptre-warning); }
    50% { box-shadow: 0 0 16px 4px var(--ptre-warning); }
}
.ptreIconAnim {
    cursor: pointer;
    transition: transform 0.15s ease, filter 0.15s ease;
}
.ptreIconAnim:hover {
    transform: scale(1.25);
    filter: brightness(1.3);
}
.ptreIconAnim:active {
    transform: scale(0.9);
}
.ptreIconActive {
    animation: ptreIconPulse 1s ease-in-out infinite;
}
@keyframes ptreIconPulse {
    0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 var(--ptre-title)); }
    50% { transform: scale(1.3); filter: drop-shadow(0 0 4px var(--ptre-title)); }
}
#optionPTRE {
    position: relative;
}
#ptreTopRightMenuButton {
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 10000;
    padding: 3px 0;
    cursor: pointer;
}
#ptreMainTranslate.ptreTranslateOn {
    outline: 2px solid var(--ptre-accent);
}
#ptreMissingTKBadge {
    position: absolute;
    top: 2px;
    right: 2px;
    background-color: var(--ptre-error);
    color: white;
    border-radius: 50%;
    width: 14px;
    height: 14px;
    font-size: 9px;
    font-weight: bold;
    text-align: center;
    line-height: 14px;
    z-index: 10000;
    cursor: pointer;
}
`);

// ****************************************
// IMPROVE VIEWS
// ****************************************

// Improve any pages except Empire page
function improvePageAny() {
    console.log("[EasyPTRE] Improving Any Page");

    // Setup Menu Button
    var ptreMenuName = ptreToolName;
    var lastAvailableVersion = GM_getValue(ptreLastAvailableVersion, -1);
    var updateClass = '';
    var ptreStoredTK = getConfig('teamKey');
    var configAlertActive = (lastAvailableVersion != -1 && isNewerVersion(lastAvailableVersion, GM_info.script.version)) || ptreStoredTK == '' || !isValidTeamKey(ptreStoredTK);
    if (configAlertActive) {
        ptreMenuName = "CLICK ME";
        updateClass = " ptreError";
    }
    // When alert is active, clicking the icon opens EasyPTRE settings instead of the PTRE website
    var iconLink = configAlertActive
        ? '<a id="ptreMenuIcon" href="#" target="_self">'
        : '<a id="ptreMenuIcon" href="https://ptre.chez.gg" target="blank_">';
    var aff_option = '<span class="menu_icon">' + iconLink + '<img id="ptreMenuImg" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a></span>';
    aff_option += '<a id="ptreMenuText" class="menubutton " href="#" accesskey="" target="_self"><span class="textlabel' + updateClass + '" id="ptreMenuName">' + ptreMenuName + '</span></a>';
    if (configAlertActive) {
        var badgeTitle = (ptreStoredTK == '')
            ? 'EasyPTRE: No Team Key set. Click to configure.'
            : 'EasyPTRE: Update available. Click to open settings.';
        aff_option += '<span id="ptreMissingTKBadge" title="' + badgeTitle + '">!</span>';
    }

    var tab = document.createElement("li");
    tab.innerHTML = aff_option;
    tab.id = 'optionPTRE';
    document.getElementById('menuTableTools').appendChild(tab);

    document.getElementById('ptreMenuText').addEventListener("click", function (event) {
        displayOverview();
    }, true);

    if (configAlertActive) {
        document.getElementById('ptreMenuIcon').addEventListener("click", function (event) {
            event.preventDefault();
            displaySettings();
        }, true);
        document.getElementById('ptreMissingTKBadge').addEventListener("click", function (event) {
            displaySettings();
        }, true);
    }

    // Add fixed button in top right corner
    var badge = document.createElement("div");
    badge.id = 'ptreTopRightMenuButton';
    badge.classList.add('button', 'btn_blue');
    badge.innerHTML = '&#9881; EasyPTRE';
    document.body.appendChild(badge);
    document.getElementById('ptreTopRightMenuButton').addEventListener("click", function (event) {
        displayOverview();
    });

    if (isAGREnabled() && !isOGLorOGIEnabled()) {
        if (document.getElementById('ago_panel_Player')) {
            let observer2 = new MutationObserver(updateLocalAGRList);
            var node2 = document.getElementById('ago_panel_Player');
            observer2.observe(node2, {
                attributes: true,
                childList: true, // observer les enfants directs
                subtree: true, // et les descendants aussi
                characterDataOldValue: true // transmettre les anciennes données au callback
            });
        }
        if (document.getElementById('ago_box_title')) {
            // Add PTRE link to AGR pinned player
            const pseudoAGR = document.getElementById('ago_box_title').innerHTML;
            updateLocalAGRList();
            const playerID = getAGRPlayerIDFromPseudo(pseudoAGR);
            if (playerID != 0) {
                document.getElementById('ago_box_title').innerHTML = pseudoAGR + ' [<a href="' + buildPTRELinkToPlayer(playerID) + '" target="_blank">PTRE</a>]';
            }
        }
    }
}

// Add PTRE buttons to messages page
function improvePageMessages() {
    console.log("[EasyPTRE] Improving Messages Page");
    if (!isOGLorOGIEnabled()) {
        if (getConfig('teamKey') != '') {
            // Update Message Page (spy report part)
            setTimeout(addPTREStuffsToMessagesPage, 1000);
            // Update AGR Spy Table
            if (isAGREnabled() && getConfig('improveAGRSpyTable')) {
                var nodeSpyTable = document.getElementById('messagescomponent');
                if (nodeSpyTable) {
                    let spyTableObserver = new MutationObserver(improveAGRSpyTable);
                    spyTableObserver.observe(nodeSpyTable, {
                        attributes: true,
                        childList: true, // observer les enfants directs
                        subtree: true, // et les descendants aussi
                    });
                } else {
                    consoleDebug("[SPY-TABLE] #messagescomponent not found. AGR Spy Table not improved.");
                }
            }
        }
    }
}

/*
    Called when Galaxy page is displayed
    - add PTRE TOOLBAR at the bottom of the page
    - setup the wait for the galaxy to be displayed
*/
function improvePageGalaxy() {
    console.log("[EasyPTRE] Improving Galaxy Page");
    const minerMode = getConfig('enableMinerMode');
    const galaxyPopupMode = getConfig('enableGalaxyPopup');
    const betaMode = getConfig('enableBetaMode');
    const ptreStoredTK = getConfig('teamKey');
    const detectedTools = getDetectedTools();

    // Enable Galaxy Pop-up for the entire galaxy browsing session
    if (!galaxyPopupMode || minerMode) {
        ptreDisplayGalaPopup = false;
    }

    // Write pending galaxy storage when leaving or hiding the page
    window.addEventListener('pagehide', flushGalaxyStorage);
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            flushGalaxyStorage();
        }
    });

    if (!minerMode) {
        // Add PTRE Toolbar (not if miner mode)
        // Counters (ptreGalaxyActivityCount, ptreGalaxyEventCount, ptreTrackedPlayerCount) are updated while browsing the galaxy
        const pushStatus = (id, sentByEasyPTRE) => sentByEasyPTRE
            ? '<span id="' + id + '" class="ptreSuccess" title="Sent by EasyPTRE">yes</span>'
            : '<span id="' + id + '" class="ptreWarning" title="Sent by OGL/OGI">no</span>';
        const legendItem = (className, label) => '<span class="ptreLegendItem"><img class="ptreLegendIcon ' + className + '" src="' + imgPTREOK + '">' + label + '</span>';

        var tempContent = '';
        if (ptreStoredTK == '') {
            tempContent += ptreMessageBlock('error', ptreMissingTKMessage);
        }
        tempContent += '<div class="ptreToolbarRow">';
        tempContent += '<span class="ptreToolbarTitle">EasyPTRE</span>';
        tempContent += '<span class="ptreSectionActions">'
            + ptreButton('ptreGalaxyPhalanxButton', '&#128101; FRIENDS & PHALANX')
            + ptreButton('ptreGalaxyGEEButton', '&#128225; GALAXY EVENTS')
            + ptreButton('ptreGalaxyFightEventsButton', '&#9876; FIGHT EVENTS') + '</span>';
        tempContent += '</div>';
        // Without Team Key, nothing is sent and there is no pop-up: no stats nor legend
        if (ptreStoredTK != '') {
            tempContent += '<div class="ptreToolbarRow">';
            tempContent += '<span>Activities: ' + pushStatus('ptreGalaxyActivityCount', ptrePushActivities === true)
                + ' | Galaxy Events: ' + pushStatus('ptreGalaxyEventCount', ptreSendGalaEvents === true);
            if (ptrePushActivities === true) {
                tempContent += '<span id="ptreTrackedPlayerBlock"> | Targets: <span id="ptreTrackedPlayerCount" class="ptreSuccess">?</span></span>';
            }
            tempContent += '</span>';
            if (ptreDisplayGalaPopup === true) {
                // Displayed on hover (desktop) or click (mobile)
                tempContent += '<span id="ptreLegendToggle" class="ptreLegendToggle"><span class="ptreToolbarTitle">&#9432; Pop-up legend</span>'
                    + '<span class="ptreLegendPopup">'
                    + legendItem('ptreLegend-hot', 'Hot target')
                    + legendItem('ptreLegend-event', 'Galaxy Event')
                    + legendItem('ptreLegend-dnp', 'Do Not Probe')
                    + legendItem('', 'Nothing') + '</span></span>';
            }
            tempContent += '</div>';
        }
        tempContent += '<div class="ptreToolbarFooter ptreSmall">Galaxy Popup: ' + galaxyPopupMode + ' | Beta Mode: ' + betaMode + ' | Miner Mode: ' + minerMode
            + ' | Detected tools: <span id="ptreDetectedTools">' + (detectedTools.length > 0 ? detectedTools.join(', ') : 'none') + '</span></div>';

        var tempDiv = document.createElement("div");
        tempDiv.innerHTML = tempContent;
        tempDiv.id = 'ptreGalaxyToolBar';
        const galaxyTables = document.getElementsByClassName("galaxyTable");
        if (galaxyTables.length > 0) {
            galaxyTables[0].appendChild(tempDiv);
        } else {
            consoleDebug("[GALAXY] .galaxyTable not found (vacation mode? V13 change?). Toolbar not attached.");
        }
        if (document.getElementById('ptreGalaxyPhalanxButton')) {
            document.getElementById('ptreGalaxyPhalanxButton').addEventListener("click", function (event) {
                getPhalanxInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyGEEButton')) {
            document.getElementById('ptreGalaxyGEEButton').addEventListener("click", function (event) {
                getGEEInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyFightEventsButton')) {
            document.getElementById('ptreGalaxyFightEventsButton').addEventListener("click", function (event) {
                getFightEventsFromXPD();
            });
        }
        if (document.getElementById('ptreLegendToggle')) {
            document.getElementById('ptreLegendToggle').addEventListener("click", function (event) {
                this.classList.toggle('ptreOpen');
            });
        }
    }

    // Toolbar is created first: its counters are updated while processing the galaxy
    if (ptreStoredTK == '') {
        consoleDebug("[GALAXY] No Team Key found: galaxy features disabled.");
    } else {
        // Prepare galaxy check and update
        waitForGalaxyToBeLoaded();
    }
}

// OGL / OGI detected: leave them the pushes and refresh the galaxy toolbar
function leaveGalaxyPushesToOGLorOGI() {
    consoleDebug("[GALAXY] OGL/OGI detected: leaving activities and galaxy events pushes to it");
    ptrePushActivities = false;
    ptreSendGalaEvents = false;
    ['ptreGalaxyActivityCount', 'ptreGalaxyEventCount'].forEach(function (id) {
        const elem = document.getElementById(id);
        if (elem) {
            elem.className = 'ptreWarning';
            elem.title = 'Sent by OGL/OGI';
            elem.textContent = 'no';
        }
    });
    document.getElementById('ptreTrackedPlayerBlock')?.remove();
    updateHtmlById('ptreDetectedTools', getDetectedTools().join(', '));
}

// Save ships cargo capacity (each visit)
// Save lifeforms researchs
// Save JSON "API 2" from fleet page
function improvePageFleet() {
    console.log("[EasyPTRE] Improving Fleet Page");
    saveShipsCargo();
    var currentTime = getIGCurrentTS();
    var lastRefresh = getConfig('lastTechnosRefresh');
    var nextAllowed = lastRefresh + ptreTechnosCheckTimeout;
    if (currentTime <= nextAllowed) {
        consoleDebug("[FLEET] Skipping techs refresh: cooldown active (last IG TS: " + lastRefresh + ", next allowed: " + nextAllowed + ", now: " + currentTime + ", " + (nextAllowed - currentTime) + " sec remaining)");
        return;
    }
    var spanElement = document.querySelector('.show_fleet_apikey');
    if (!spanElement) {
        //console.log("[EasyPTRE] [FLEET] Cant find .show_fleet_apikey element. Fleet page structure may have changed.");
        return;
    }
    consoleDebug("[FLEET] Found .show_fleet_apikey element");
    var tooltipContent = spanElement.getAttribute('data-tooltip-title');
    if (!tooltipContent) {
        //console.log("[EasyPTRE] [FLEET] .show_fleet_apikey has no data-tooltip-title attribute (empty or missing).");
        return;
    }
    //consoleDebug("[FLEET] data-tooltip-title length: " + tooltipContent.length);
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = tooltipContent;
    // New format: single input #FLEETAPI_JSON. Old format: 2 inputs, JSON in the second one.
    var jsonInput = tempDiv.querySelector('#FLEETAPI_JSON');
    if (!jsonInput) {
        var inputElements = tempDiv.querySelectorAll('input');
        consoleDebug("[FLEET] No #FLEETAPI_JSON input, falling back to last of " + inputElements.length + " input(s)");
        jsonInput = inputElements[inputElements.length - 1];
    }
    if (!jsonInput || !jsonInput.value) {
        console.log("[EasyPTRE] [FLEET] Cant find techs JSON input in tooltip. Tooltip HTML sample: " + tooltipContent.slice(0, 300));
        return;
    }
    var techJSON = jsonInput.value;
    try {
        var parsedTechs = JSON.parse(techJSON);
        if (!parsedTechs.researches || !parsedTechs.ships) {
            console.log("[EasyPTRE] [FLEET] Techs JSON missing expected keys (researches/ships).");
            return;
        }
    } catch (e) {
        console.log("[EasyPTRE] [FLEET] Invalid techs JSON: " + e);
        return;
    }
    consoleDebug("[FLEET] Techs JSON length: " + techJSON.length + " (sample: " + techJSON.slice(0, 120) + ")");
    GM_setValue(ptreTechnosJSON, techJSON);
    var tempMessage = 'Saving Lifeforms researches: <a href="https://ptre.chez.gg/?page=lifeforms_researchs" target="_blank">Display on PTRE</a>';
    displayPTREPopUpMessage(tempMessage, 'success');
    // Update last check TS (IG for cooldown, Unix companion for cross-context display on PTRE website)
    setConfigs({lastTechnosRefresh: currentTime, lastTechnosRefreshUnix: getCurrentUnixTS()});
    updateHtmlById("ptreLastTechnosRefreshField", getLastUpdateLabel(currentTime));
}

// Cargo capacity of each ship given by the game (shipsData of the fleet page): research, lifeforms and class bonuses included
function saveShipsCargo() {
    const shipsData = unsafeWindow.shipsData;
    if (!shipsData || typeof shipsData !== 'object') {
        consoleDebug("[FLEET] shipsData not found: ships cargo not saved");
        return;
    }
    const cargo = {};
    Object.keys(shipsData).forEach(id => {
        const value = Number(shipsData[id] && shipsData[id].baseCargoCapacity);
        if (value > 0) {
            cargo[id] = value;
        }
    });
    if (Object.keys(cargo).length === 0) {
        consoleDebug("[FLEET] No cargo capacity in shipsData: ships cargo not saved");
        return;
    }
    setAccountData({shipsCargo: cargo, shipsCargoUpdate: getIGCurrentTS()});
    consoleDebug("[FLEET] Ships cargo saved: " + JSON.stringify(cargo));
}

// Update Phalanx data
function improvePageFacilities() {
    console.log("[EasyPTRE] Improving Facilities Page");
    if (document.getElementById('technologies')) {
        const technologiesDiv = document.getElementById('technologies');
        if (technologiesDiv.querySelector('li.sensorPhalanx')) {
            const sensorPhalanxLi = technologiesDiv.querySelector('li.sensorPhalanx');
            const levelSpan = sensorPhalanxLi.querySelector('span.level');
            var phalanxLevel = levelSpan.getAttribute('data-value');
            var coords = document.getElementsByName('ogame-planet-coordinates')[0].content;
            var moonID = document.getElementsByName('ogame-planet-id')[0].content;
            consoleDebug("[PHALANX] " + coords + ': Found Phalanx level '+phalanxLevel);
            refreshPhalanxStorage(moonID, coords, phalanxLevel);
        }
    } else {
        consoleDebug("[PHALANX] Cant find technologies element");
    }
}

// Parse Buddies page
function improvePageBuddies() {
    console.log("[EasyPTRE] [BUDDIES] Improving Buddies Page");
    const currentTime = getIGCurrentTS();
    const playerLinks = document.querySelectorAll('a[data-playerid]');
    const playerIds = Array.from(playerLinks).map(link => link.getAttribute('data-playerid'));
    consoleDebug("[BUDDIES] " + playerIds);
    const dataJSON = JSON.stringify(playerIds);
    GM_setValue(ptreBuddiesList, dataJSON);
    setConfig('buddiesListLastRefresh', currentTime);
    displayPTREPopUpMessage('Saving buddies list (for Friends & Phalanx)', 'success');
}

// Orion page: tabs are loaded without page reload, the displayed one is improved on each content change (see 14-orion.js)
function improvePageOrion() {
    console.log("[EasyPTRE] [ORION] Improving Orion Page");
    let debounceTimer = null;
    improveOrionActiveTab();

    const observerRoot = document.getElementById('orion') || document.getElementById('middle') || document.body;
    const observer = new MutationObserver(mutations => {
        if (!mutations.some(isOrionContentMutation)) {
            return;
        }
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(improveOrionActiveTab, 300);
    });
    observer.observe(observerRoot, {childList: true, subtree: true});
}

// This function adds PTRE send SR button to AGR Spy Table
function improveAGRSpyTable(mutationList, observer) {
    if (document.getElementById('agoSpyReportOverview')) {
        // Stop observer
        observer.disconnect();
        var TKey = getConfig('teamKey');
        if (TKey != '') {
            console.log("[EasyPTRE] [SPY-TABLE] Updating AGR Spy Table");
            var table = document.getElementsByClassName("ago_reports")[0];
            for (var i = 0, row; row = table.rows[i]; i++) {
                var nbCol = row.cells.length;
                if (row.cells[0].tagName == "TD") {
                    var rowCurrent = table.getElementsByTagName("tr")[i];
                    // AGR row ID format: "m_<messageID>"
                    var messageID = rowCurrent.id.slice(2);
                    // Find API Key in page
                    var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                    if (rawMessageData) {
                        var apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                        var tdAGRButtons = rowCurrent.getElementsByTagName("td")[nbCol-1];
                        tdAGRButtons.style.width = "110px";
                        // Create PTRE button
                        var PTREbutton = document.createElement('a');
                        PTREbutton.style.cursor = 'pointer';
                        PTREbutton.className = "spyTableIcon icon_galaxy mouseSwitch";
                        PTREbutton.id = "sendSRFromAGRTable-" + apiKeyRE;
                        PTREbutton.setAttribute('apikey', apiKeyRE);
                        PTREbutton.innerHTML = "P";
                        tdAGRButtons.append(PTREbutton);
                        // Add event to button
                        document.getElementById('sendSRFromAGRTable-' + apiKeyRE).addEventListener("click", function (event) {
                            const srKey = this.getAttribute("apikey");
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: srKey}})
                                .then(function(reponse) {
                                    if (reponse.code == 1) {
                                        document.getElementById('sendSRFromAGRTable-'+srKey).remove();
                                    } else {
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        console.log("[EasyPTRE] [SPY-TABLE] Error. Cant find spy report data for message " + messageID);
                    }
                }
            }
        } else {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
    }
}

// Add PTRE button to spy reports
function addPTREStuffsToMessagesPage() {

    // Add PTRE button to messages
    var TKey = getConfig('teamKey');
    if (TKey != '') {
        if (document.getElementsByClassName('messagesHolder')[0]) {
            var maxCounterSpyTsSeen = getConfig('maxCounterSpyTsSeen');
            var maxCounterSpyTsSeenNow = 0;
            var tabActiPos = [];
            var messages = document.getElementsByClassName('msgWithFilter');
            Array.prototype.forEach.call(messages, function(current_message) {
                var apiKeyRE = "";

                var messageID = current_message.getAttributeNode("data-msg-id").value;
                var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                if (rawMessageData) {
                    // Obtenir la valeur de data-raw-hashcode
                    apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                    if (currentPlayerID !== rawMessageData.getAttribute('data-raw-targetplayerid')) {
                        // This is a Spy Report
                        var spanBtnPTRE = document.createElement("span"); // Create new div
                        spanBtnPTRE.innerHTML = '<a class="tooltip" target="ptre" title="Send to PTRE"><img id="sendRE-' + apiKeyRE + '" apikey="' + apiKeyRE + '" style="cursor:pointer;" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a>';
                        spanBtnPTRE.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE);
                        document.getElementById('sendRE-' + apiKeyRE).addEventListener("click", function (event) {
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: apiKeyRE}})
                                .then(function(reponse) {
                                    consoleDebug('[PUSH] [FROM PTRE] ' + reponse.message_verbose);
                                    if (reponse.code == 1) {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREOK;
                                    } else {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        var planet_acti;
                        var jsonLune;
                        const message_ts = Number(rawMessageData.dataset.rawTimestamp);
                        const spy_message_ts = message_ts * 1000;
                        var alreadySentLabel = "";

                        if (message_ts > maxCounterSpyTsSeen) {
                            if (message_ts > maxCounterSpyTsSeenNow) {
                                maxCounterSpyTsSeenNow = message_ts;
                            }
                            // Get Spy coords
                            var temp = current_message.getElementsByClassName("msgTitle")[0].innerHTML;
                            const regex = /\[(\d+):(\d+):(\d+)\]/;
                            var coords;
                            coords = temp.match(regex);
                            // Set both position as active
                            // TODO: [LOW] find a way to find out if planet or moon in text :(
                            planet_acti = "*";
                            jsonLune = {activity:"*"};
                            // Find Player ID
                            const tmpHTML = document.createElement('div');
                            tmpHTML.insertAdjacentHTML("afterbegin", current_message.querySelector("span.player").dataset.tooltipTitle);
                            const playerID = tmpHTML.querySelector("[data-playerId]").dataset.playerid;

                            // Send counter-spy messages
                            var jsonActiPos = {
                                messageID : messageID,
                                player_id : playerID,
                                teamkey : TKey,
                                coords : coords[1]+':'+coords[2]+':'+coords[3],
                                galaxy : coords[1],
                                system : coords[2],
                                position : coords[3],
                                main : false,
                                activity : planet_acti,
                                moon : jsonLune,
                                spy_message_ts: spy_message_ts
                            };
                            tabActiPos.push(jsonActiPos);
                        } else {
                            alreadySentLabel = " already";
                        }

                        // Add button
                        var spanBtnPTRE2 = document.createElement("span"); // Create new div
                        spanBtnPTRE2.innerHTML = '<a class="tooltip" target="ptre" title="Counter Spy' + alreadySentLabel + ' sent to PTRE"><img style="cursor:pointer;" class="mouseSwitch" src="' + imgPTREOK + '" height="26" width="26"></a>';
                        spanBtnPTRE2.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE2);
                    }
                }
            });

            if (tabActiPos.length > 0){
                // Build JSON
                const jsonSystemObj = {};
                tabActiPos.forEach(function(jsonPos) {
                    jsonSystemObj[jsonPos.coords+'-'+jsonPos.messageID] = jsonPos;
                });

                // Sent to PTRE
                ptreRequest(urlPTREPushActivity, {body: jsonSystemObj})
                    .then(function(reponseDecode) {
                        // PTRE answered: save new max TS to not re-send same counter spy messages
                        // (on network failure, it is not saved so messages will be pushed again next time)
                        setConfig('maxCounterSpyTsSeen', maxCounterSpyTsSeenNow);
                        displayPTREPopUpMessage(reponseDecode.message, reponseDecode.code == 1 ? 'success' : 'error');
                        if (reponseDecode.code != 1) {
                            addToLogs('[C-SPY] ' + reponseDecode.message);
                        }
                    })
                    .catch(function(error) {
                        displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                    });
                console.log('[EasyPTRE] [PUSH] Pushing counter spy messages');
            }
        }
    }
}

// Called when user clicks on the PTRE icon in galaxy view
function openPTREGalaxyActions(galaxy, system, pos, playerId, playerName) {
    consoleDebug("[POP-UP] Click on pos " + galaxy + ":" + system + ":" + pos);
    const currentTime = getIGCurrentTS();

    // Close PTRE menu
    closePTREMenu();

    // Clean previous Galaxy box
    if (window.ptreGalaxyCleanup) {
        window.ptreGalaxyCleanup();
    }

    const button = document.getElementById('ptreActionPos-' + galaxy + ":" + system + ":" + pos);
    if (button) {
        var dnpButtonLabel = "DNP";
        var targetComment = "";

        // If it our player
        if (playerId == Number(currentPlayerID)) {
            targetComment+= '<span class="ptreSuccess">This is you, but you already know that, right?</span><br>';
        }

        // Lookup in galaxy events
        const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
        if (galaEventsList.includes(galaxy+":"+system+":"+pos)) {
            targetComment+= '<span class="ptreWarning">This position has changed recently!</span><br>';
        }

        // Get players to highlight
        const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
        if (highlightedPlayersList[playerId]) {
            if (highlightedPlayersList[playerId]["status"] == "dnp") {
                const duration = round((highlightedPlayersList[playerId]["ts"] - currentTime) / 60);
                targetComment+= '<span class="ptreError">Do Not Probe ' + playerName + ' for ' + duration + ' min</span><br>';
                dnpButtonLabel = "DNP (+)";
            } else if (highlightedPlayersList[playerId]["status"] == "hot") {
                targetComment+= '<span class="ptreSuccess">' + playerName + ' Recently spied and shared to PTRE</span><br>';
            }
        }

        // Create panel
        const posKey = galaxy + ':' + system + ':' + pos;
        var body = ptreSection('Informations', '<div id="ptreGalaxyActionsContent">[' + posKey + '] - <b class="notranslate">' + playerName + '</b> - <a href="' + buildPTRELinkToPlayer(playerId) + '" target="_blank">PTRE Profile</a> - <a href="' + buildPTRELinkToAdvancedActivityTable(playerId) + '" target="_blank">Activity Table</a>'
            + (targetComment != '' ? '<br><br>' + targetComment : '') + '</div>');
        body += ptreSection('New Galaxy Events', '<div id="ptreGalaxyPosEvent-' + posKey + '"></div>');
        if (playerId > 0) {
            body += ptreSection('Actions', '<div class="ptreSectionActions">'
                + ptreButton('btnGetPlayerInfos2' + playerId, 'FLEET')
                + ptreButton('btnManageList', 'ADD TO LIST')
                + ptreButton('synctTargetsWithPTREViaGalaxy', 'SYNC TARGETS')
                + ptreButton('btnDNP', dnpButtonLabel) + '</div>');
            body += ptreSection('Shared notes (shared with PTRE Team)',
                '<div id="ptreGalaxyPlayerNoteStatus-' + playerId + '" class="ptreSmall"></div>'
                + '<textarea name="note" class="ptreNoteTextarea" id="ptreGalaxyPlayerNote-' + playerId + '" rows="4"></textarea>',
                ptreButton('savePlayerNote', 'SAVE NOTE'));
            body += ptreSection('Points and Ranks, last days', '<div id="ptreGalaxyPlayerRanksPopUp"><div id="ptreGalaxyPlayerRanksPlaceholder-' + playerId + '" class="ptreSmall">Highscores will be loaded after a 2 secs delay...</div></div>');
        } else {
            body += ptreSection('Deep space', 'Nothing here...');
        }
        const panel = document.createElement('div');
        panel.id = 'ptreGalaxyPopUp';
        panel.className = 'ptrePopup';
        panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Galaxy Box</span>'
            + '<div id="btnCloseGalaxyActions" class="button btn_blue ptreHeaderBtn" title="Close">&#10005; Close</div></div>'
            + '<div class="ptrePopupBody">' + body + '</div>';

        // Position panel next to button
        const planetList = document.getElementById('planetList');
        const rect = planetList.getBoundingClientRect();
        panel.style.top = (window.scrollY + rect.top) + 'px';
        panel.style.left = (window.scrollX + rect.left) + 'px';
        document.body.appendChild(panel);
        // Keep the pop-up inside the window
        const overflow = panel.getBoundingClientRect().right - (window.innerWidth - 10);
        if (overflow > 0) {
            panel.style.left = Math.max(window.scrollX + 10, window.scrollX + rect.left - overflow) + 'px';
        }

        // Close if we click outside the Div
        const cleanupGalaxyBox = () => {
            if (panel && panel.parentNode) {
                panel.parentNode.removeChild(panel);
            }
            document.removeEventListener('click', clickHandler);
        };
        const clickHandler = (event) => {
            if (!panel.contains(event.target) && event.target !== button) {
                cleanupGalaxyBox();
            }
        };
        document.addEventListener('click', clickHandler);
        window.ptreGalaxyCleanup = cleanupGalaxyBox;
        // Close button
        const closeBtn = document.getElementById('btnCloseGalaxyActions');
        if (closeBtn) {
            closeBtn.addEventListener("click", cleanupGalaxyBox);
        }

        if (playerId > 0) {
            // Target sync button
            if (document.getElementById('synctTargetsWithPTREViaGalaxy')) {
                document.getElementById('synctTargetsWithPTREViaGalaxy').addEventListener("click", function (event) {
                    syncTargets("manual");
                });
            }
            // Target list button
            const btnManageList = document.getElementById('btnManageList');
            if (btnManageList) {
                if (isPlayerInTheList(playerId, 'PTRE')) {
                    btnManageList.innerHTML = "REMOVE FROM LIST";
                    btnManageList.addEventListener("click", function (event) {
                        var retSupp = deletePlayerFromList(playerId, 'PTRE');
                        displayPTREPopUpMessage(retSupp);
                        btnManageList.style.display = 'none';
                    });
                } else {
                    btnManageList.addEventListener("click", function (event) {
                        var retAdd = addPlayerToList(playerId, playerName, 'PTRE');
                        displayPTREPopUpMessage(retAdd[1]);
                        btnManageList.style.display = 'none';
                    });
                }
            }
            // DNP button
            if (document.getElementById('btnDNP')) {
                document.getElementById('btnDNP').addEventListener("click", function (event) {
                    consoleDebug("[DNP] Adding " + playerId + " to DNP list");
                    // Push data to PTRE
                    ptreRequest(urlPTREIngameAction, {params: {team_key: getConfig('teamKey')}, body: {"0": {type: "dnp", id: playerId, val: 0, name: playerName}}})
                        .then(function(reponseDecode) {
                            displayPTREPopUpMessage(reponseDecode.message, reponseDecode.updated > 0 ? 'success' : 'warning');
                            if (reponseDecode.updated > 0) {
                                // Update button color
                                button.style.border = ptreBorderStyleDnpList;
                                // Add player to local list (this will be rewritten by the real update after)
                                const temp = GM_getValue(ptreHighlightedPlayers, {});
                                const ts_tmp = currentTime + 2*60*60;
                                temp[String(playerId)] = {name: playerName, status: "dnp", ts: ts_tmp};
                                GM_setValue(ptreHighlightedPlayers, temp);
                                // Enable Live
                                updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, -1);
                                consoleDebug("[DNP] Added player "+playerName+" to DNP ("+ts_tmp+")");
                            } else {
                                addToLogs('[DNP] ' + reponseDecode.message);
                            }
                        })
                        .catch(function(error) {
                            displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                        });
                });
            }
            // Note button
            if (document.getElementById('savePlayerNote')) {
                document.getElementById('savePlayerNote').addEventListener("click", function (event) {
                    pushPlayerNote(playerId);
                });
            }
            // Fleet button
            if (document.getElementById('btnGetPlayerInfos2'+playerId)) {
                document.getElementById('btnGetPlayerInfos2'+playerId).addEventListener("click", function (event) {
                    getPlayerInfos(playerId, playerName);
                });
            }
            // Get ranks call
            // Set a delay, so we dont fetch data if player closes the box too fast
            // Once function is run, it will check if Pop-up is still waiting
            setTimeout(function() {updateGalaxyBoxWithPlayerRanks(playerId)}, 2000);
        }
        // We still want event for empty positions
        setTimeout(function() {updateGalaxyBoxWithEventsAndPlayerNote(playerId, galaxy, system, pos)}, 200);
    }
}

// ****************************************
// PTRE/AGR LIST RELATED
// ****************************************

// Add data to sharable structure
// Element should be like: {type: string_type, id: ID, coords: coords, val: a_value};
// Not called at the moment
/*
function addDataToPTREData(newData, syncToPTRE = true) {
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');
    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
    }

    // Look for same entry
    var idASup = -1;
    dataList.forEach(function(elem, i) {
        //console.log("[EasyPTRE] Checking elem " + elem.type + " / " + elem.id);
        if (elem.type == newData.type && elem.id == newData.id) {
            if (elem.val == newData.val) {
                consoleDebug("Element " + newData.type + " has not changed. No update.");
                idASup = -2;
            } else {
                consoleDebug("Element " + newData.type + " has changed (" + newData.val + " VS " + elem.val + "). Need to update.");
                idASup = i;
            }
        }
    });
    if (idASup == -2) {
        return -1;
    } else if (idASup != -1) {
        // Delete entry if found
        dataList.splice(idASup, 1);
    }
    // Add the new entry
    console.log("[EasyPTRE] Adding/Updating " + newData.type + " ID:" + newData.id + " / val: " + newData.val, newData);
    dataList.push(newData);

    // Save list
    dataJSON = JSON.stringify(dataList);
    GM_setValue(ptreDataToSync, dataJSON);

    //debugSharableData();

    // Sync data to PTRE
    if (syncToPTRE === true) {
        setTimeout(() => syncWithPTRE({push: ['phalanx']}), ptreDataSharingDelay);
    }
}
*/

function refreshPhalanxStorage(moonIdNew, coordsNew, phalanxLevelNew, syncToPTRE = true) {
    phalanxLevelNew = Number(phalanxLevelNew);
    consoleDebug("[PHALANX] Checking Phalanx update for " + moonIdNew + " at " + coordsNew + " (level " + phalanxLevelNew + ")");

    var dataJSON = GM_getValue(ptreDataToSync, '');
    var dataList = dataJSON != '' ? JSON.parse(dataJSON) : [];

    var found = false;
    var needToSave = false;

    dataList.forEach(function(elem) {
        if (elem.type == "phalanx" && elem.id == moonIdNew) {
            found = true;
            if (elem.coords == coordsNew && elem.val == phalanxLevelNew) {
                consoleDebug("[PHALANX] Already up to date, no change");
            } else {
                consoleDebug("[PHALANX] Updated: coords " + elem.coords + " -> " + coordsNew + ", level " + elem.val + " -> " + phalanxLevelNew);
                elem.coords = coordsNew;
                elem.val = phalanxLevelNew;
                needToSave = true;
            }
        }
    });

    if (!found) {
        consoleDebug("[PHALANX] New entry, inserting");
        dataList.push({type: "phalanx", id: moonIdNew, coords: coordsNew, val: phalanxLevelNew});
        needToSave = true;
    }

    if (needToSave) {
        GM_setValue(ptreDataToSync, JSON.stringify(dataList));
        displayPTREPopUpMessage("Phalanx updated", 'success');
        consoleDebug("[PHALANX] 1 phalanx updated");
        if (syncToPTRE === true) {
            setTimeout(() => syncWithPTRE({push: ['phalanx']}), ptreDataSharingDelay);
        }
    }
}

function debugSharableData() {
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');

    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
        dataList.forEach(function(elem) {
            console.log("[" + elem.type + "] " + elem.id + " => " + elem.val + " (" + elem.coords + ")");
        });
    } else {
        console.log("[EasyPTRE] No data to display");
    }
}

// Remove player from PTRE/AGR list
function deletePlayerFromList(playerId, type) {

    // Check if player is part of the list
    if (isPlayerInTheList(playerId, type)) {
        // Get list content depending on if its PTRE or AGR list
        var targetJSON = '';
        var pseudo = '';
        if (type == 'PTRE') {
            targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
        } else if (type == 'AGR') {
            targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        }
        var targetList = [];
        var idASup = '_';
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON);
        }

        targetList.forEach(function(PlayerCheck, i) {
            if (PlayerCheck.id == playerId) {
                idASup = i;
                pseudo = PlayerCheck.pseudo;
            }
        });

        if (idASup != '_') {
            targetList.splice(idASup, 1);
        }

        // Save list
        targetJSON = JSON.stringify(targetList);
        if (type == 'PTRE') {
            GM_setValue(ptrePTREPlayerListJSON, targetJSON);
        } else if (type == 'AGR') {
            GM_setValue(ptreAGRPlayerListJSON, targetJSON);
        }

        return 'Player ' + pseudo + ' was removed from ' + type + ' list';
    } else {
        return 'Player is not part of ' + type + ' list';
    }
}

// Add player to PTRE/AGR list
function addPlayerToList(playerId, playerPseudo, type) {

    // Check if player is part of the list
    if (!isPlayerInTheList(playerId, type)) {
        // Get list content depending on if its PTRE or AGR list
        var targetJSON = '';
        if (type == 'PTRE') {
            targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
        } else if (type == 'AGR') {
            targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        }

        var targetList = [];
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON);
        }
        if (type == 'PTRE' && targetList.length >= ptreTargetListMaxSize) {
            return [0, type + ' targets list is full, please remove a target'];
        } else {
            // Add player to list
            var player = {id: playerId, pseudo: playerPseudo};
            targetList.push(player);

            // Save list
            targetJSON = JSON.stringify(targetList);
            var ret_code = 0;
            if (type == 'PTRE') {
                GM_setValue(ptrePTREPlayerListJSON, targetJSON);
            } else if (type == 'AGR') {
                GM_setValue(ptreAGRPlayerListJSON, targetJSON);
                // We want to detect and notify when an AGR target is added
                ret_code = 1;
            }
            consoleDebug('[LIST] [' + type + '] Player ' + playerPseudo + ' has been added to ' + type + ' list');
            return [ret_code, 'Player has been added to ' + type + ' list'];
        }
    } else {
        return [0, 'Player is already in ' + type + ' list'];
    }
}

// This list contains targets that should not be shared to PTRE Team
function toogleTargetPrivateStatus(playerId) {
    var targetJSON = '';
    var targetList = [];
    var status = '';
    targetJSON = GM_getValue(ptreAGRPrivatePlayerListJSON , '');

    var idASup = -1;
    if (targetJSON != '') {
        targetList = JSON.parse(targetJSON);

        targetList.forEach(function(PlayerCheck, i) {
            if (PlayerCheck.id == playerId) {
                // Present => Delete
                idASup = i;
            }
        });
        if (idASup != -1) {
            targetList.splice(idASup, 1);
            status = 'shareable (sync to share)';
            consoleDebug("[LIST] [AGR] Deleting private player (" + idASup + "): " + playerId);
        }
    }
    if (idASup == -1) {
        var player = {id: playerId};
        targetList.push(player);
        status = 'private';
        consoleDebug("[LIST] [AGR] Adding private player " + playerId);
    }
    // Save new list
    targetJSON = JSON.stringify(targetList);
    GM_setValue(ptreAGRPrivatePlayerListJSON, targetJSON);

    return status;
}

// Returns a Set of private targets IDs (as strings)
function getPrivateTargetIds() {
    const targetJSON = GM_getValue(ptreAGRPrivatePlayerListJSON, '');
    if (targetJSON == '') {
        return new Set();
    }
    return new Set(JSON.parse(targetJSON).map(PlayerCheck => String(PlayerCheck.id)));
}

function debugListContent() {

    var targetJSON = '';

    targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    var targetList = JSON.parse(targetJSON);
    console.log("[EasyPTRE] [AGR] list: ");
    console.log(targetList);

    targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    targetList = JSON.parse(targetJSON);
    console.log("[EasyPTRE] [PTRE] list: ");
    console.log(targetList);
}

function isPlayerInTheList(playerId, type = 'PTRE') {

    var targetJSON = '';
    if (type == 'PTRE') {
        targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    } else if (type == 'AGR') {
        targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    }

    var ret = false;
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);

        targetList.forEach(function(PlayerCheck) {
            if (PlayerCheck.id == playerId) {
                ret = true;
            }
        });
    }
    return ret;
}

/*
    Send back a merged list of AGR and PTRE targets list
    Sent int back, not strings
*/
function getMergedTargetsList() {
    var targetJSON = '';
    var mergedTargetsList = [];
    targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (!mergedTargetsList.includes(Number(PlayerCheck.id))) {
                mergedTargetsList.push(Number(PlayerCheck.id));
            }
        });
    }
    targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (!mergedTargetsList.includes(Number(PlayerCheck.id))) {
                mergedTargetsList.push(Number(PlayerCheck.id));
            }
        });
    }
    return mergedTargetsList;
}

function getAGRPlayerIDFromPseudo(playerPseudo) {
    var ret = 0;
    var targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (PlayerCheck.pseudo == playerPseudo) {
                ret = PlayerCheck.id;
            }
        });
    }
    return ret;
}

// Copy AGR internal players list to local AGR list
// AGR list IDs
// Friend: 52 => NO
// Trader: 55 => NO
// Watch: 62 => YES
// Miner: 64 => YES
// Target: 66 => YES
// To attack: 67 => YES
function updateLocalAGRList() {
    console.log("[EasyPTRE] [LIST] [AGR] Update AGR local list");
    var tabAgo = document.getElementsByClassName('ago_panel_overview');

    var count = 0;
    if (tabAgo && tabAgo[1] && tabAgo[1].children) {
        Array.from(tabAgo[1].children).forEach(function(ligneJoueurAGR) {
            if (ligneJoueurAGR.getAttributeNode('ago-data')) {
                var txtjsonDataAgo = ligneJoueurAGR.getAttributeNode('ago-data').value;
                var jsonDataAgo = JSON.parse(txtjsonDataAgo);
                var token = jsonDataAgo.action.token;
                // Do not add Friends and Traders to target list
                // This will add user custom list too
                if (token != 52 && token != 55) {
                    var IdPlayer = jsonDataAgo.action.id;
                    var PseudoPlayer = ligneJoueurAGR.children[1].innerText;
                    //consoleDebug('AGR native list member: ' + PseudoPlayer + ' (' + IdPlayer + ') | token:' + token + ')');
                    var ret = addPlayerToList(IdPlayer, PseudoPlayer, 'AGR');
                    count+= ret[0];
                }
            }
        });
    }
    if (count > 0) {
        displayPTREPopUpMessage(count + ' targets added to AGR list', 'success');
        console.log("[EasyPTRE] [LIST] [AGR] " + count + " targets added to AGR list");
    }
}

// ****************************************
// MENUS
// ****************************************

// Main panel navigation: [navKey, icon, label, function] (null = separator)
function getMainPanelNavItems() {
    const items = [
        ['Overview', '&#127760;', 'Overview', displayOverview],
        ['Settings', '&#9881;', 'Settings', displaySettings],
        null,
        ['GalaxyEvents', '&#128225;', 'Galaxy Events', getGEEInfosFromGala],
        ['FightEvents', '&#9876;', 'Fight Events', getFightEventsFromXPD],
        ['FriendsPhalanx', '&#128101;', 'Friends & Phalanx', getPhalanxInfosFromGala],
        ['Data', '&#9733;', 'Shared Data', displaySharedData],
        ['PTRETargets', '&#9992;', 'PTRE Targets', displayPTRETargetsList],
    ];
    if (isAGREnabled()) {
        items.push(['AGRTargets', '&#9992;', 'AGR Targets', displayAGRTargetsList]);
    }
    items.push(
        ['SharedNotes', '&#128221;', 'Shared Notes', displayAllSharedNotes],
        null,
        ['Help', '&#10067;', 'Help', displayHelp],
        ['ToolsCompatibility', '&#129513;', 'Tools Compat', displayToolsCompatibility],
        ['Changelog', '&#128221;', 'Changelog', displayChangelog],
        null,
        ['Galaxy', '&#128506;', 'Galaxy', displayGalaxyTracking],
        ['Updates', '&#128640;', 'Updates', displayUpdateBox],
        ['Logs', '&#128220;', 'Logs', displayLogs],
        ['TMKeys', '&#128273;', 'TM Keys', displayTamperMonkeyKeys]
    );
    return items;
}

// Creates the unified main box on first call, then only updates title and active nav.
// navKey: see getMainPanelNavItems() (or null)
function setupMainBox(title, navKey) {
    if (!document.getElementById('ptreMainWrapper')) {
        var defaultMessageDivInPanel = "";
        if (!isValidTeamKey(getConfig('teamKey'))) {
            defaultMessageDivInPanel = ptreMissingTKMessage;
        }
        const navItems = getMainPanelNavItems();

        var html = '<div id="ptreMainBox">';
        html += '<div id="ptreMainHeader">';
        html += '<div id="ptreMainHeaderTop" title="Drag to move, double-click to reset position">';
        html += '<span id="ptreMainTitle"></span>';
        html += '<div id="ptreMainHeaderButtons">';
        html += '<div id="ptreMainTranslate" class="button btn_blue ptreHeaderBtn"></div>';
        html += '<div id="ptreMainPrevious" class="button btn_blue ptreHeaderBtn" title="Previous view" style="display:none;">&#8592;<span class="ptreHeaderBtnLabel"> Previous</span></div>';
        html += '<div id="ptreMainRefresh" class="button btn_blue ptreHeaderBtn" title="Refresh view">&#8635;<span class="ptreHeaderBtnLabel"> Refresh View</span></div>';
        html += '<div id="ptreMainClose" class="button btn_blue ptreHeaderBtn" title="Close (Escape)">&#10005;<span class="ptreHeaderBtnLabel"> Close</span></div>';
        html += '</div>';
        html += '</div>';
        html += '<div id="messageDivInPanel" class="ptreWarning">' + defaultMessageDivInPanel + '</div>';
        html += '</div>';
        html += '<div id="ptreMainBody">';
        html += '<div id="ptreMainContent"></div>';
        html += '<div id="ptreMainNav">';
        navItems.forEach(function(item) {
            if (item === null) {
                html += '<div class="ptreNavSeparator"></div>';
            } else {
                html += '<div id="ptreNav' + item[0] + '" class="button btn_blue ptreNavBtn" title="' + item[2] + '"><span class="ptreNavIcon">' + item[1] + '</span><span class="ptreNavLabel"> ' + item[2] + '</span></div>';
            }
        });
        html += '</div></div>';
        html += '<div id="ptreMainFooter">';
        html += '<div id="ptreMainFooterLeft"><a href="https://ptre.chez.gg/" target="_blank">PTRE website</a>&nbsp;|&nbsp;<a href="https://discord.gg/WsJGC9G" target="_blank">Discord</a>&nbsp;|&nbsp;<a href="https://ko-fi.com/ptreforogame" target="_blank">Donate</a></div>';
        html += '<div id="ptreMainFooterRight" class="notranslate"><span class="ptreBold">EasyPTRE v' + GM_info.script.version + '</span></div>';
        html += '</div>';
        html += '<div id="ptreMainFooterMsg"><span id="ptreUpdateVersionMessage"></span></div>';
        html += '</div>';
        var wrapper = document.createElement('div');
        wrapper.id = 'ptreMainWrapper';
        wrapper.innerHTML = html;
        document.body.appendChild(wrapper);
        // New main box: no previous view
        ptreDisplayedView = null;
        ptrePreviousView = null;
        applyMainPanelPosition(GM_getValue(ptreMainPanelPosition, null));
        setupMainPanelDrag(wrapper);
        document.addEventListener('keydown', onMainPanelKeyDown);

        document.getElementById('ptreMainClose').addEventListener('click', function() {
            closePTREMenu();
        });
        document.getElementById('ptreMainRefresh').addEventListener('click', function() {
            if (ptreCurrentView) {
                document.getElementById('ptreMainContent').innerHTML = '';
                setTimeout(() => {
                    ptreKeepViewHistory = true;
                    ptreCurrentView();
                }, 100);
            }
        });
        document.getElementById('ptreMainPrevious').addEventListener('click', function() {
            if (ptrePreviousView) {
                ptrePreviousView();
            }
        });
        document.getElementById('ptreMainTranslate').addEventListener('click', function() {
            setPTRETranslation(!ptreTranslateActive);
        });
        updatePTRETranslateButton();
        navItems.forEach(function(item) {
            if (item !== null) {
                document.getElementById('ptreNav' + item[0]).addEventListener('click', function() { item[3](); });
            }
        });
    }
    document.getElementById('ptreMainTitle').textContent = title;
    // Previous view: the displayed view, if we are switching to another one (not on refresh)
    if (!ptreKeepViewHistory && ptreDisplayedView && ptreCurrentView !== ptreDisplayedView) {
        ptrePreviousView = ptreDisplayedView;
    }
    ptreKeepViewHistory = false;
    ptreDisplayedView = ptreCurrentView;
    document.getElementById('ptreMainPrevious').style.display = ptrePreviousView ? '' : 'none';
    var badge = document.getElementById('ptreTopRightMenuButton');
    if (badge) { badge.style.display = 'none'; }
    document.querySelectorAll('.ptreNavBtn').forEach(function(b) { b.classList.remove('ptreNavActive'); });
    if (navKey) {
        var activeBtn = document.getElementById('ptreNav' + navKey);
        if (activeBtn) { activeBtn.classList.add('ptreNavActive'); }
    }
    document.getElementById('ptreMainContent').innerHTML = ptreLoading();
}

// Moves the main panel to a saved position (kept inside the window), or to the default top right position
function applyMainPanelPosition(position) {
    const wrapper = document.getElementById('ptreMainWrapper');
    if (!wrapper) {
        return;
    }
    if (!position) {
        wrapper.style.left = '';
        wrapper.style.top = '';
        wrapper.style.right = '';
        return;
    }
    const maxLeft = Math.max(0, window.innerWidth - wrapper.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - 40);
    wrapper.style.left = Math.min(Math.max(0, position.left), maxLeft) + 'px';
    wrapper.style.top = Math.min(Math.max(0, position.top), maxTop) + 'px';
    wrapper.style.right = 'auto';
}

// Drag the main panel by its header (position is saved for every universe)
function setupMainPanelDrag(wrapper) {
    const handle = document.getElementById('ptreMainHeaderTop');
    handle.addEventListener('mousedown', function(event) {
        if (event.button !== 0 || event.target.closest('#ptreMainHeaderButtons')) {
            return;
        }
        event.preventDefault();
        const rect = wrapper.getBoundingClientRect();
        const offsetX = event.clientX - rect.left;
        const offsetY = event.clientY - rect.top;
        wrapper.classList.add('ptreDragging');
        let moved = false;
        const onMove = function(moveEvent) {
            moved = true;
            applyMainPanelPosition({left: moveEvent.clientX - offsetX, top: moveEvent.clientY - offsetY});
        };
        const onUp = function() {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            wrapper.classList.remove('ptreDragging');
            // A simple click (no move) must not save the default position as 0,0
            if (!moved) {
                return;
            }
            GM_setValue(ptreMainPanelPosition, {left: parseInt(wrapper.style.left, 10) || 0, top: parseInt(wrapper.style.top, 10) || 0});
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    });
    handle.addEventListener('dblclick', function(event) {
        if (event.target.closest('#ptreMainHeaderButtons')) {
            return;
        }
        GM_deleteValue(ptreMainPanelPosition);
        applyMainPanelPosition(null);
    });
}

// Escape closes the main panel (except while typing in a field)
function onMainPanelKeyDown(event) {
    if (event.key !== 'Escape' || event.target.closest('input, textarea, select')) {
        return;
    }
    closePTREMenu();
}

// Displays PTRE settings
function displaySettings() {
    const currentTime = getIGCurrentTS();
    ptreCurrentView = displaySettings;
    setupMainBox('EasyPTRE Settings', 'Settings');

    var ptreStoredTK = getConfig('teamKey');

    // Check if AGR is enabled
    var isAGROn = false;
    if (isAGREnabled()) {
        isAGROn = true;
    }

    // Get every settings
    var improveAGRTableOn = getConfig('improveAGRSpyTable');
    var buddiesOn = getConfig('addBuddiesToFriendsAndPhalanx');
    var galaxyPopupOn = getConfig('enableGalaxyPopup');
    var MinerModeOn = getConfig('enableMinerMode');
    var orionHelperOn = getConfig('enableOrionHelper');

    // Every input with data-config="<config field>" is saved automatically when changed (see saveSettingFromInput)
    const configLabel = name => getConfigField(name).label + ':';
    const configRange = name => getConfigField(name).min + '-' + getConfigField(name).max;
    const configNumberInput = (name, extra = '') => '<input data-config="' + name + '" type="number" min="' + getConfigField(name).min + '" max="' + getConfigField(name).max
        + '" style="width:60px;" value="' + getConfig(name) + '"' + extra + ' />';
    const checkbox = (name, extra = '') => '<input data-config="' + name + '" type="checkbox"' + (getConfig(name) ? ' checked' : '') + extra + ' />';
    const small = (text, className = '') => '<span class="ptreSmall' + (className ? ' ' + className : '') + '">' + text + '</span>';

    // Team
    const teamRows = [
        {label: configLabel('teamKey'), description: '<span id="ptreTKDescription">' + getTeamKeyDescription(ptreStoredTK) + '</span>', value: '<input style="width:160px;" type="password" id="ptreTK">'},
    ];

    // Features
    const featureRows = [];
    if (isAGROn) {
        featureRows.push({label: configLabel('improveAGRSpyTable'), description: !improveAGRTableOn ? small('Recommended: ON.', 'ptreWarning') : '',
            value: checkbox('improveAGRSpyTable')});
    }
    featureRows.push({label: configLabel('addBuddiesToFriendsAndPhalanx'),
        description: 'List is not shared, nor stored by PTRE. <a href="/game/index.php?page=ingame&component=buddies">Update</a>.<br>(Last Refresh: ' + getLastUpdateLabel(getConfig('buddiesListLastRefresh')) + ')'
            + (!buddiesOn ? '<br>' + small('Recommended: ON.', 'ptreWarning') : ''),
        value: checkbox('addBuddiesToFriendsAndPhalanx')});
    featureRows.push({label: configLabel('enableGalaxyPopup'),
        description: 'Add a PTRE icon close to players in galaxy view.'
            + (!galaxyPopupOn ? '<br>' + small('Recommended: ON.', 'ptreWarning') : '')
            + (MinerModeOn ? '<br>' + small('Disable Miner Mode if you want to enable it.', 'ptreWarning') : ''),
        value: checkbox('enableGalaxyPopup', MinerModeOn ? ' disabled' : '')});
    featureRows.push({label: configLabel('toggleEventsOverview'), description: 'Works well with option "Always show events" set to "Hide".',
        value: checkbox('toggleEventsOverview')});
    featureRows.push({label: configLabel('enableSimulatorHelper'), description: 'Combat simulator: keep only one ship type of your loaded fleet, with a chosen amount (e.g. for Orion anomaly waves).',
        value: checkbox('enableSimulatorHelper')});

    // Orion
    const orionRows = [
        {label: configLabel('orionMilitaryTop'), description: 'Show players of the universe military top X (' + configRange('orionMilitaryTop') + ').',
            value: configNumberInput('orionMilitaryTop')},
        {label: configLabel('orionSystemRange'), description: '... located within Y systems around the anomaly (' + configRange('orionSystemRange') + ').',
            value: configNumberInput('orionSystemRange')},
        {label: configLabel('enableOrionHelper'), description: 'Gains optimization: MSU per Lithium badge on scanner results, transporters needed on delivery missions.',
            value: checkbox('enableOrionHelper')},
        {label: configLabel('orionMsuTarget'), description: 'MSU per Lithium badge colors (' + configRange('orionMsuTarget') + '): '
            + small('above target', 'ptreSuccess') + ', ' + small('above 75% of target', 'ptreWarning') + ', ' + small('below', 'ptreError') + '.'
            + (!orionHelperOn ? '<br>' + small('Enable Orion Helper to use it.', 'ptreWarning') : ''),
            value: configNumberInput('orionMsuTarget', orionHelperOn ? '' : ' disabled')},
    ];

    // Advanced
    const advancedRows = [
        {label: configLabel('enableBetaMode'), description: small('No Beta feature, at the moment. Previous one: Galaxy Pop-up (jan 2026).', 'ptreSuccess'),
            value: checkbox('enableBetaMode')},
        {label: configLabel('enableConsoleDebug'), description: 'Displays debug information in the console.',
            value: checkbox('enableConsoleDebug')},
        {label: configLabel('enableMinerMode'),
            description: 'If you do not want every UX improvements, but you still want to help your Team.<br>This will disable some active features (Galaxy Toolbar, Galaxy pop-up).'
                + (MinerModeOn ? '<br>' + small('Recommended: OFF.', 'ptreWarning') : ''),
            value: checkbox('enableMinerMode')},
    ];

    const translateCache = ptreTranslateCacheAll[ptreTranslateLang] || {};
    const translateRows = [
        {label: 'Translate interface:', description: 'Translates EasyPTRE texts with Google Translate (panel, pop-ups, galaxy toolbar, Orion badges). OGame texts are not modified.<br>'
            + small('Displayed EasyPTRE texts (player names included) are sent to Google.', 'ptreWarning'),
            value: '<input id="ptreTranslateEnabled" type="checkbox"' + (ptreTranslateActive ? ' checked' : '') + ' />'},
        {label: 'Language:', description: 'Translations are cached: ' + Object.keys(translateCache).length + ' texts for this language.',
            value: '<select id="ptreTranslateLang" class="notranslate">' + ptreTranslateLanguages.map(lang => '<option value="' + lang[0] + '"' + (lang[0] === ptreTranslateLang ? ' selected' : '') + '>' + lang[1] + '</option>').join('') + '</select>'},
    ];

    var divPTRE = ptreSection('Team', ptreInfoTable(teamRows), small('Settings are saved automatically (some of them apply on next page load)'));
    divPTRE += ptreSection('Features', ptreInfoTable(featureRows));
    divPTRE += ptreSection('Translation', ptreInfoTable(translateRows), ptreButton('ptreTranslateClearCache', 'CLEAR CACHE'));
    divPTRE += ptreSection('Orion', ptreInfoTable(orionRows));
    divPTRE += ptreSection('Advanced', ptreInfoTable(advancedRows));

    document.getElementById('ptreMainContent').innerHTML = divPTRE;

    // Team Key field: value set as text (not as HTML), displayed in clear on click
    const tkInput = document.getElementById('ptreTK');
    tkInput.value = ptreStoredTK;
    tkInput.addEventListener('click', function() {
        tkInput.type = 'text';
    });

    // Auto save: Team Key and every data-config input
    tkInput.addEventListener('change', function() {
        saveTeamKeyFromInput(tkInput);
    });
    document.querySelectorAll('#ptreMainContent [data-config]').forEach(function(input) {
        input.addEventListener('change', function() {
            saveSettingFromInput(input);
        });
    });

    const translateCheckbox = document.getElementById('ptreTranslateEnabled');
    const translateSelect = document.getElementById('ptreTranslateLang');
    translateCheckbox.addEventListener('change', function() {
        setPTRETranslation(translateCheckbox.checked);
        showSavedMark(translateCheckbox);
    });
    translateSelect.addEventListener('change', function() {
        setPTRETranslation(ptreTranslateActive, translateSelect.value);
        showSavedMark(translateSelect);
    });
    document.getElementById('ptreTranslateClearCache').addEventListener('click', function() {
        clearPTRETranslationCache();
        displaySettings();
    });
}

// Displays overview (team data, targets, galaxy, lifeforms)
function displayOverview() {
    const currentTime = getIGCurrentTS();
    const currentUnixTS = getCurrentUnixTS();
    ptreCurrentView = displayOverview;
    setupMainBox('EasyPTRE Overview', 'Overview');

    // Shared data
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');
    var phalanxCountTotal = 0;
    var dnpCount = 0;
    var hotCount = 0;
    var oglOrOgiEnabled = false;
    var toolComment = "";

    if (isAGREnabled()) {
        toolComment+= "AGR ";
    }
    if (isOGLEnabled()) {
        oglOrOgiEnabled = true;
        toolComment+= "OGLight ";
    }
    if (isOGIEnabled()) {
        oglOrOgiEnabled = true;
        toolComment+= "Infinity ";
    }

    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
        dataList.forEach(function(elem) {
            if (elem.type == "phalanx") {
                // Count total Phalanx
                phalanxCountTotal++;
            }
        });
    }
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    const galaEventsCount = galaEventsList.length;
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    Object.values(highlightedPlayersList).forEach(function(elem) {
        if (elem.status == "hot") {
            hotCount++;
        } else if (elem.status == "dnp") {
            dnpCount++;
        }
    });
    const count = value => '<span class="ptreSuccess">' + value + '</span>';
    const teamRows = [
        {label: 'Team Name:', description: '<a href="https://ptre.chez.gg/" target="_blank">Manage Team on ptre.chez.gg</a>', value: count(ptreNoTranslate(escapeHTML(getConfig('teamName') || '???')))},
        {label: 'Phalanx:', description: 'Last Update: <span id="ptreEmpireMoonLastRefreshField">' + getLastUpdateLabel(getConfig('empireMoonLastRefresh')) + '</span>', value: count(phalanxCountTotal)},
        {label: 'Hot Targets list:', description: 'Recent spy reports', value: count(hotCount)},
        {label: 'Galaxy Events:', description: 'Changes non-listed in public API but detected by your Team', value: count(galaEventsCount)},
        {label: 'Do Not Probe list:', description: 'Added via galaxy', value: count(dnpCount)},
    ];
    const syncRows = [
        {label: 'Last Global Sync:', description: 'All data (phalanx, targets, Team data), both ways<br><span id="ptreLastGlobalSyncMessageField" class="ptreWarning"></span>',
            value: '<span id="ptreLastGlobalSyncField">' + getLastUpdateLabel(getConfig('lastGlobalSync')) + '</span>'},
        {label: 'Last Team Data Sync:', description: 'Hot Spy reports, Do Not Probe list, Galaxy events (galaxy page, Live Update, Global Sync)<br><span id="ptreLastTeamDataSyncMessageField" class="ptreWarning"></span>',
            value: '<span id="ptreLastTeamDataSyncField">' + getLastUpdateLabel(getConfig('lastTeamDataSync')) + '</span>'},
        {label: 'Lifeforms researchs update:', description: '<a href="/game/index.php?page=ingame&component=fleetdispatch">Fleet menu to update</a>. Synced to <a href="https://ptre.chez.gg/?page=lifeforms_researchs" target="_blank">PTRE Lifeforms Researchs</a>',
            value: '<span id="ptreLastTechnosRefreshField">' + getLastUpdateLabel(getConfig('lastTechnosRefresh')) + '</span>'},
    ];
    const toolRows = [
        {label: 'Detected tool:', description: 'Other tools running', value: toolComment || '-'},
    ];
    var divOV = ptreSection('Team', ptreInfoTable(teamRows), ptreButton('synctDataWithPTRE', '&#8635; SYNC DATA'));
    divOV += ptreSection('Synchronization', ptreInfoTable(syncRows));
    divOV += ptreSection('Tools', ptreInfoTable(toolRows));

    // Update version message in footer
    var lastAvailableVersion = GM_getValue(ptreLastAvailableVersion, -1);
    if (lastAvailableVersion != -1 && isNewerVersion(lastAvailableVersion, GM_info.script.version)) {
        displayUpdateVersionMessage('<span class="ptreError">New version '+ lastAvailableVersion + ' is available. Update <a href="https://openuserjs.org/scripts/GeGe_GM/EasyPTRE" target="_blank">EasyPTRE</a>.</span>');
    }

    document.getElementById('ptreMainContent').innerHTML = divOV;

    // Action: Sync data to PTRE
    document.getElementById('synctDataWithPTRE').addEventListener("click", function (event) {
        globalPTRESync('manual');
    });

    // Action: Display Galaxy Tracking
    if (document.getElementById('displayGalaxyTracking')) {
        document.getElementById('displayGalaxyTracking').addEventListener("click", function (event) {
            displayGalaxyTracking();
        });
    }

    // Action: Display Targets List
    if (document.getElementById('displayTargetsList')) {
        document.getElementById('displayTargetsList').addEventListener("click", function (event) {
            displayPTRETargetsList();
        });
    }

    // Action: Display Shared Data
    if (document.getElementById('displaySharedData')) {
        document.getElementById('displaySharedData').addEventListener("click", function (event) {
            displaySharedData();
        });
    }

    // Action: OGI/OGI infos
    if (document.getElementById('btnOGLOGIDetails')) {
        document.getElementById('btnOGLOGIDetails').addEventListener("click", function (event) {
            displayToolsCompatibility();
        });
    }

    // Global Sync
    if (isGlobalSyncDue(ptreMenuGlobalSyncTimeout)) {
        setTimeout(globalPTRESync, 1000);
    }

    // Run garbage collection
    if (currentUnixTS > (Number(GM_getValue(ptreLastGarbageCollection, 0)) + ptreGarbageCollectionTimeout)) {
        runGarbageCollection();
    }

    // Check last script version
    updateLastAvailableVersion(false);
}

// Team Key description in settings (format check and Team name)
function getTeamKeyDescription(teamKey) {
    const hint = '<br><span class="ptreSmall ptreError">Looks like: TM-????-????-????-????</span>';
    if (teamKey == '') {
        return '<span class="ptreError">Add your PTRE TEAM KEY</span>' + hint;
    }
    if (!isValidTeamKey(teamKey)) {
        return '<span class="ptreError">Invalid PTRE TEAM KEY</span>' + hint;
    }
    return 'Team Name: <span class="ptreSmall ptreSuccess notranslate">' + escapeHTML(getConfig('teamName') || '???') + '</span>';
}

// Settings auto save: one input (data-config="<config field>"), saved when changed
function saveSettingFromInput(input) {
    const name = input.dataset.config;
    const field = getConfigField(name);
    let value;
    if (input.type === 'checkbox') {
        value = input.checked;
    } else {
        // Invalid input falls back to default, out of range values are clamped by setConfigs()
        value = parseInt(input.value, 10);
        if (isNaN(value)) {
            value = field.default;
        }
    }
    const settings = {[name]: value};
    // Miner Mode disables Galaxy Pop-up
    if (name === 'enableMinerMode' && value) {
        settings.enableGalaxyPopup = false;
    }
    setConfigs(settings);
    if (name === 'enableConsoleDebug') {
        ptreEnableConsoleDebugValue = value;
    }
    if (name === 'enableMinerMode' || name === 'enableBetaMode') {
        addToLogs('[SETTINGS] Saving settings (Miner mode: ' + getConfig('enableMinerMode') + ' | Beta mode: ' + getConfig('enableBetaMode') + ')');
    }
    flashMenuSaveIcon();

    if (input.type === 'checkbox') {
        // Checkboxes may change other settings or hints: view is displayed again (same scroll position)
        const content = document.getElementById('ptreMainContent');
        const scrollTop = content ? content.scrollTop : 0;
        displaySettings();
        const newContent = document.getElementById('ptreMainContent');
        if (newContent) {
            newContent.scrollTop = scrollTop;
        }
        showSavedMark(document.querySelector('#ptreMainContent [data-config="' + name + '"]'));
    } else {
        // Number inputs: no full refresh (a click on another input would be lost), stored value is displayed
        input.value = getConfig(name);
        showSavedMark(input);
    }
}

// Settings auto save: Team Key, saved only if empty or valid
function saveTeamKeyFromInput(input) {
    const newTK = input.value;
    const description = document.getElementById('ptreTKDescription');
    if (newTK == '' || isValidTeamKey(newTK)) {
        setConfig('teamKey', newTK);
        displayMessageInSettings(newTK == '' ? 'Team Key removed' : 'Team Key Format OK');
        if (description) {
            description.innerHTML = getTeamKeyDescription(newTK);
        }
        flashMenuSaveIcon();
        showSavedMark(input);
    } else {
        displayMessageInSettings('Wrong Team Key Format');
        if (description) {
            description.innerHTML = '<span class="ptreError">Wrong Team Key Format: not saved</span><br><span class="ptreSmall ptreError">Looks like: TM-????-????-????-????</span>';
        }
    }
}

// "Saved" mark displayed next to an input for a few seconds
function showSavedMark(input) {
    if (!input || !input.parentNode) {
        return;
    }
    const previous = input.parentNode.querySelector('.ptreSavedMark');
    if (previous) {
        previous.remove();
    }
    const mark = document.createElement('span');
    mark.className = 'ptreSavedMark';
    mark.textContent = '\u2713 Saved';
    input.insertAdjacentElement('afterend', mark);
    setTimeout(() => mark.remove(), 2000);
}

// Menu icon displays "saved" for a few seconds
function flashMenuSaveIcon() {
    const menuImg = document.getElementById('ptreMenuImg');
    if (menuImg) {
        menuImg.src = imgPTRESaveOK;
        setTimeout(() => { menuImg.src = imgPTRE; }, ptreMenuImageDisplayTime);
    }
}

function displayHelp() {
    ptreCurrentView = displayHelp;
    setupMainBox('Help', 'Help');
    var content = '<div class="ptreCategoryTitle">Purpose</div>EasyPTRE works as a side-car of AGR in order to enable PTRE basic features. Once configured, you will be able to: <br>- Push and share spy reports<br>- Push counter spy messages as acivities<br>- Track targets galaxy activities and check results on PTRE website<br>- Track galaxy events (new moons, etc)<br>- Display player top fleet from PTRE<br>- Sync targets list with your Team';
    content+= '<div class="ptreCategoryTitle">Team Key setting</div>To use it, you need to create a Team on <a href="https://ptre.chez.gg?page=team" target="_blank">PTRE website</a> and add Team Key to EasyPTRE settings.<br>PTRE Team Key should look like: TM-XXXX-XXXX-XXXX-XXXX. Create your Team or ask your teammates for it.';
    content+= '<div class="ptreCategoryTitle">Spy report push</div>You can push spy reports from the messages page or when opening a spy report. Spy report will be shared to your Team and over Discord (if <a href="https://ptre.chez.gg/?page=discord_integration" target="_blank">configuration</a> is done).';
    content+= '<div class="ptreCategoryTitle">Galaxy tracking</div>EasyPTRE will track galaxy modifications (new moon, destroyed planet, etc) when you browse it and send data to your PTRE Team.<br>You can also enable notifications on Discord (type "!ptre !gala") or check all events on the <a href="https://ptre.chez.gg/?page=galaxy_event_explorer" target="_blank">Galaxy Event Explorer</a>.<br>This feature is disabled if you use OGL or OGI, as it is directly integrated to those tools.';
    content+= '<div class="ptreCategoryTitle">Lifeforms Researchs synchronization</div>EasyPTRE will save your LF researchs so you never have to manually enter thme into simulator when using PTRE links. <a href="https://ptre.chez.gg/?page=lifeforms_researchs" target="_blank">Details here</a>.';
    content+= '<div class="ptreCategoryTitle">Activity sharing</div>EasyPTRE will send targets activities from galaxy and counter-spy messages from Inbox.<br>It allows you to check activity table and what your opponent is doing.<br>This feature is disabled if you use OGL or OGI, as it is directly integrated to those tools.';
    content+= '<div class="ptreCategoryTitle">Target lists</div>EasyPTRE targets lists determines players that will be activity-tracked when exploring the galaxy. ';
    content+= 'EasyPTRE manages two targets lists that works at same time (both lists are tracked):<br>- AGR target list: it is based on you AGR left pannel: Target, To attack, Watch, Miner. It ignores Friends and traders. To update this list, open your AGR target pannels<br>- PTRE target list: this list containes targets shared by your team';
    content+= '<br>You can sync your target lists with your teammates (you may ignore some of your targets in order to NOT share them with friends and keep it to yourself).';
    content+= '<br>Common targets list (for your PTRE Team) can be configured <a href="https://ptre.chez.gg/?page=players_list" target="_blank">on PTRE players list page</a>.';
    content+= '<div class="ptreCategoryTitle">Need more help?</div>You can get some help on <a href="https://discord.gg/WsJGC9G" target="_blank">Discord</a>, come and ask us.';

    document.getElementById('ptreMainContent').innerHTML = content;
}

function displayChangelog() {
    ptreCurrentView = displayChangelog;
    setupMainBox('Changelog', 'Changelog');
    // ptreChangelogHTML is generated at build time from CHANGELOG.md (see build.sh)
    var content = '<div class="ptreCategoryTitle">Versions:</div>' + ptreChangelogHTML;
    content += '<div><hr></div><a href="https://github.com/ogame-paye-ton-re/easyptre/blob/master/CHANGELOG.md" target="_blank">Full changelog on GitHub</a>';
    document.getElementById('ptreMainContent').innerHTML = content;
}

function displayUpdateBox() {
    ptreCurrentView = displayUpdateBox;
    setupMainBox('EasyPTRE Updates', 'Updates');
    var content = ptreSection('Check for updates', 'Last check: ' + getUnixTSLabel(GM_getValue(ptreLastAvailableVersionRefresh, 0)), ptreButton('forceCheckVersionButton', 'CHECK VERSION NOW'));
    content += ptreSection('Automatic updates', 'Tampermonkey should automatically update EasyPTRE when an update is available. It may take some time to be triggered, though.');
    content += ptreSection('Manual update', 'If you want to proceed to a manual update here is how to:<ol class="ptreList">'
        + '<li>Click on Tampermonkey Extension in the top right corner of your browser</li>'
        + '<li>Click on "Dashboard"</li>'
        + '<li>Click on "Installed Userscripts" tab</li>'
        + '<li>Select "EasyPTRE" checkbox</li>'
        + '<li>From the dropdown menu called "Please choose an option", select "Trigger Update"</li>'
        + '<li>Press "Start"</li>'
        + '<li>(optionnal) If TamperMonkey proposes "Overwrite", validate it</li>'
        + '<li>Update should be done</li>'
        + '</ol>');
    document.getElementById('ptreMainContent').innerHTML = content;
    document.getElementById('forceCheckVersionButton').addEventListener('click', function() {
        displayUpdateVersionMessage("Checking...");
        updateLastAvailableVersion(true);
    });
}

function displayToolsCompatibility() {
    ptreCurrentView = displayToolsCompatibility;
    setupMainBox('Tools Compatibility', 'ToolsCompatibility');
    var content = '';
    if (isOGLEnabled() || isOGIEnabled()) {
        content += ptreMessageBlock('warning', 'OGLight or OGInfinity is enabled: some EasyPTRE features are disabled to leave priority to your favorite tool, OGL / OGI. Please also add your PTRE TeamKey into OGL / OGI.'
            + '<br><br>EasyPTRE is still managing some tasks like:<ul class="ptreList"><li>Galaxy Event Explorer Infos (in galaxy view)</li><li>Lifeforms/combat researchs sync (for PTRE spy reports)</li><li>Phalanx infos sharing (in galaxy view or Discord)</li></ul>');
    }
    if (isAGREnabled()) {
        content += ptreMessageBlock('warning', 'AGR is enabled. Your AGR target list can be synced to PTRE');
    }
    if (content == '') {
        content = ptreMessageBlock('info', 'No other tool detected (AGR / OGLight / OGInfinity): every EasyPTRE feature is enabled.');
    }

    document.getElementById('ptreMainContent').innerHTML = content;
}

// Logs of the current universe, or of every universes (ptreLogsShowAllUniverses)
function displayLogs() {
    ptreCurrentView = displayLogs;
    setupMainBox('Logs', 'Logs');

    const currentUni = country + "-" + universe;
    const logsJSON = GM_getValue(ptreLogsList, '');
    var logsList = logsJSON != '' ? JSON.parse(logsJSON) : [];
    const allCount = logsList.length;
    if (!ptreLogsShowAllUniverses) {
        logsList = logsList.filter(elem => elem.uni == currentUni);
    }
    logsList.sort((a, b) => b.ts - a.ts);
    const rows = logsList.map(function(elem) {
        const row = [{html: '<span class="ptreSmall">' + getUnixTSLabel(elem.ts) + '</span>', align: 'center'}];
        if (ptreLogsShowAllUniverses) {
            row.push({html: '<span class="ptreSmall' + (elem.uni == currentUni ? ' ptreSuccess' : '') + '">' + elem.uni + '</span>', align: 'center'});
        }
        row.push('<span class="ptreSmall notranslate">' + elem.log + '</span>');
        return row;
    });
    const header = ptreLogsShowAllUniverses ? ['Date', 'Universe', 'Log'] : ['Date', 'Log'];

    var actions = ptreButton('toggleLogsScope', ptreLogsShowAllUniverses ? 'CURRENT UNIVERSE' : 'ALL UNIVERSES (' + allCount + ')');
    actions += ptreButton('exportLogs', 'EXPORT');
    if (!ptreLogsShowAllUniverses) {
        actions += ptreButton('purgeLogs', 'PURGE LOGS');
    }
    const title = ptreLogsShowAllUniverses ? 'Logs - all universes' : 'Logs - ' + currentUni;
    var content = ptreSection(title, 'Internal logs only (errors, migrations, etc) for debug purposes if you share it with developer.<br>'
        + 'Logs are kept ' + (ptreLogsRetentionDuration/(24*60*60)) + ' days (' + ptreLogsMaxEntries + ' entries max, all universes). Export contains the logs of every universes.<br><br>'
        + ptreTable(rows, {id: 'logTable', header: header, empty: '<span class="ptreWarning">No logs.</span>'}),
        actions);

    document.getElementById('ptreMainContent').innerHTML = content;
    document.getElementById('toggleLogsScope').addEventListener("click", function (event) {
        ptreLogsShowAllUniverses = !ptreLogsShowAllUniverses;
        displayLogs();
    });
    document.getElementById('exportLogs').addEventListener("click", function (event) {
        exportLogs();
    });
    if (document.getElementById('purgeLogs')) {
        document.getElementById('purgeLogs').addEventListener("click", function (event) {
            cleanCurrentUniverseLogs();
            displayLogs();
        });
    }
}

function displayGalaxyTracking() {
    ptreCurrentView = displayGalaxyTracking;
    setupMainBox('Galaxy', 'Galaxy');

    var details = '';
    if (isOGLorOGIEnabled()) {
        details += ptreMessageBlock('warning', 'OGLight or OGInfinity is enabled: EasyPTRE is not managing galaxy pushs.<br>EasyPTRE still get Galaxy events to highlight updated positions.');
    }
    details += 'Retention: ' + ptreGalaxyStorageRetention + ' days<br>';
    details += 'Last Public API Update: ' + getLastUpdateLabel(getConfig('galaxyAPIUpdateIGTS')) + '<br><br>';

    const allGalaxyKeys = GM_listValues().filter(key => key.includes(ptreGalaxyData)).sort();
    const rows = allGalaxyKeys.map(function(key) {
        const storedData = GM_getValue(key, {});
        const storedCount = Object.keys(storedData).length;
        // Extract galaxy number from key (key = ptreGalaxyData + gala)
        const gala = key.replace(ptreGalaxyData, '');
        const inCache = ptreGalaxyCache[gala] !== undefined;
        const cachedCount = inCache ? Object.keys(ptreGalaxyCache[gala]).length : '-';
        let statusLabel;
        if (!inCache) {
            statusLabel = '<span class="ptreWarning">not loaded</span>';
        } else if (cachedCount === storedCount) {
            statusLabel = '<span class="ptreSuccess">in sync</span>';
        } else {
            statusLabel = '<span class="ptreWarning">cache ahead (+' + (cachedCount - storedCount) + ')</span>';
        }
        return [{html: 'G' + gala, align: 'center'}, {html: storedCount, align: 'center'}, {html: cachedCount, align: 'center'}, {html: statusLabel, align: 'center'}];
    });
    details += ptreTable(rows, {header: ['Galaxy', 'Systems in storage', 'Systems in cache', 'Cache status'], empty: '<span class="ptreWarning">No galaxy data in storage</span>'});

    var distribution = 'X => 10/10 systems recently updated<br>+ => some systems recently updated<br><br>';
    distribution += '<div class="ptreMonospace">';
    for (var gala = 1; gala <= 15; gala++) {
        var galaxyKey = ptreGalaxyData + gala;
        var galaxyData = GM_getValue(galaxyKey, '');
        if (galaxyData === '' || typeof galaxyData !== 'object') {
            continue;
        }
        const trackedSystems = new Set(
            Object.keys(galaxyData).map(Number)
        );
        let line = '';
        for (let start = 1; start <= 500; start += 10) {
            let trackedCount = 0;
            for (let s = start; s < start + 10; s++) {
                if (trackedSystems.has(s)) {
                    trackedCount++;
                }
            }
            if (trackedCount === 10) {
                line += 'X';
            } else if (trackedCount > 0) {
                line += '+';
            } else {
                line += '-';
            }
        }
        distribution += `<div>Galaxy ${String(gala).padStart(2, ' ')} | ${line}</div>`;
    }
    distribution += '</div>';

    var content = ptreSection('Galaxy details', details);
    content += ptreSection('Distribution', distribution);
    content += ptreSection('Reset galaxy data', 'Deletes galaxy data of this universe from local storage.', ptreButton('purgeGalaxyTracking', 'PURGE DATA'));
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Purge Galaxy Tracking
    document.getElementById('purgeGalaxyTracking').addEventListener("click", function (event) {
        validatePurgeGalaxyTracking();
    });
}

function displayAGRTargetsList() {
    ptreCurrentView = displayAGRTargetsList;
    setupMainBox('AGR Targets', 'AGRTargets');

    var isAGROn = false;
    if (isAGREnabled()) {
        isAGROn = true;
        updateLocalAGRList();
    }

    var targetList = [];
    var listHtml;
    if (!isAGROn) {
        listHtml = ptreMessageBlock('error', 'AGR is not enabled.');
    } else {
        const targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON) || [];
        }
        const privateTargetIds = getPrivateTargetIds();
        const rows = targetList.map(function(PlayerCheck) {
            const checked = privateTargetIds.has(String(PlayerCheck.id)) ? ' checked' : '';
            return {id: 'rawPLayer_' + PlayerCheck.id, cells: [
                ptreNoTranslate(PlayerCheck.pseudo),
                {html: ptreButton('btnGetPlayerInfos' + PlayerCheck.id, 'FLEET'), align: 'center'},
                {html: '<a href="' + buildPTRELinkToPlayer(PlayerCheck.id) + '" target="_blank">Profile</a>', align: 'center'},
                {html: '<input class="sharedTargetStatus" id="ptrePrivateTarget_' + PlayerCheck.id + '" data-player-id="' + PlayerCheck.id + '" type="checkbox"' + checked + '>', align: 'center'},
                {html: '<a class="tooltip" id="removePlayerFromListBySettings_' + PlayerCheck.id + '" style="cursor:pointer;"><img class="mouseSwitch" src="' + imgSupPlayer + '" height="12" width="12"></a>', align: 'center'},
            ]};
        });
        listHtml = '<span class="ptreSmall">This list is based on your AGR list (' + targetList.length + ' targets)</span><br><br>'
            + ptreTable(rows, {header: ['Player Name', 'Fleet Infos', 'PTRE Profile', 'Keep Private', 'Remove Target'], empty: '<span class="ptreWarning">No AGR target.</span>'});
    }
    var content = '<div id="targetsListDiv">';
    content += ptreSection('AGR Target List', '<a href="https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&page=players_list" target="_blank">Manage list on PTRE website</a><br><br>' + listHtml,
        ptreButton('reloadLocalList', '&#8635; RELOAD LOCAL LIST') + ptreButton('synctTargetsWithPTRE', '&#8635; SYNC TARGETS'));
    content += '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: reload list
    document.getElementById('reloadLocalList').addEventListener("click", function (event) {
        setTimeout(displayAGRTargetsList, 100);
    });
    // Action: sync targets
    document.getElementById('synctTargetsWithPTRE').addEventListener("click", function (event) {
        syncTargets("manual");
    });
    // Action: Toggle target status
    Array.from(document.getElementsByClassName('sharedTargetStatus')).forEach(function(target) {
        target.addEventListener("click", function (event) {
            var status = toogleTargetPrivateStatus(target.dataset.playerId);
            displayMessageInSettings('Target is now ' + status);
        });
    });
    // Action: Player Infos + Delete
    targetList.forEach(function(PlayerCheck) {
        document.getElementById('btnGetPlayerInfos'+PlayerCheck.id).addEventListener("click", function (event) {
            getPlayerInfos(PlayerCheck.id, PlayerCheck.pseudo);
        });
        document.getElementById('removePlayerFromListBySettings_'+PlayerCheck.id).addEventListener("click", function (event) {
            var mess = deletePlayerFromList(PlayerCheck.id, "AGR");
            displayMessageInSettings(mess);
            document.getElementById('rawPLayer_'+PlayerCheck.id).remove();
        });
    });
}

function displayPTRETargetsList() {
    ptreCurrentView = displayPTRETargetsList;
    setupMainBox('PTRE Targets', 'PTRETargets');

    var targetListPTRE = [];
    const targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    if (targetJSON != '') {
        targetListPTRE = JSON.parse(targetJSON) || [];
    }
    // Hot targets (recently spied by the Team) first, then PTRE targets
    // A player both Hot and PTRE target is displayed once, as Hot
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const ptreTargetIds = targetListPTRE.map(PlayerCheck => String(PlayerCheck.id));
    const hotTargets = Object.keys(highlightedPlayersList)
        .filter(id => highlightedPlayersList[id].status == "hot")
        .map(id => ({id: id, pseudo: highlightedPlayersList[id].name, hot: true, ptreTarget: ptreTargetIds.includes(id)}));
    const hotIds = hotTargets.map(PlayerCheck => PlayerCheck.id);
    const displayedTargets = hotTargets.concat(targetListPTRE
        .filter(PlayerCheck => !hotIds.includes(String(PlayerCheck.id)))
        .map(PlayerCheck => ({id: PlayerCheck.id, pseudo: PlayerCheck.pseudo, hot: false, ptreTarget: true})));

    const rows = displayedTargets.map(function(PlayerCheck) {
        return {id: 'rawPLayer_' + PlayerCheck.id, cells: [
            ptreNoTranslate(PlayerCheck.pseudo),
            {html: PlayerCheck.hot ? '<span class="ptreSuccess" title="Recently spied and shared to PTRE by your Team">HOT</span>' : 'Target', align: 'center'},
            {html: ptreButton('btnGetPlayerInfos' + PlayerCheck.id, 'FLEET'), align: 'center'},
            {html: '<a href="' + buildPTRELinkToPlayer(PlayerCheck.id) + '" target="_blank">Profile</a>', align: 'center'},
            {html: PlayerCheck.ptreTarget ? '<a class="tooltip" id="removePlayerFromListBySettings_' + PlayerCheck.id + '" style="cursor:pointer;"><img class="mouseSwitch" src="' + imgSupPlayer + '" height="12" width="12"></a>' : '-', align: 'center'},
        ]};
    });
    var content = '<div id="targetsListDiv">';
    content += ptreSection('PTRE Team Target List',
        '<a href="https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&page=players_list" target="_blank">Manage list on PTRE website</a><br>'
        + '<span class="ptreSmall">Common list with your Team (' + targetListPTRE.length + ' targets, ' + hotTargets.length + ' <span class="ptreSuccess">HOT</span>: recently spied by your Team)</span><br><br>'
        + ptreTable(rows, {header: ['Player Name', 'Type', 'Fleet Infos', 'PTRE Profile', 'Remove Target'], empty: '<span class="ptreWarning">No PTRE target: sync targets to get your Team list.</span>'}),
        ptreButton('reloadLocalList', '&#8635; RELOAD LOCAL LIST') + ptreButton('synctTargetsWithPTRE', '&#8635; SYNC TARGETS'));
    content += '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: reload list
    document.getElementById('reloadLocalList').addEventListener("click", function (event) {
        setTimeout(displayPTRETargetsList, 100);
    });
    // Action: sync targets
    document.getElementById('synctTargetsWithPTRE').addEventListener("click", function (event) {
        syncTargets("manual");
    });
    // Action: Player Infos + Delete
    displayedTargets.forEach(function(PlayerCheck) {
        document.getElementById('btnGetPlayerInfos'+PlayerCheck.id).addEventListener("click", function (event) {
            getPlayerInfos(PlayerCheck.id, PlayerCheck.pseudo);
        });
        if (PlayerCheck.ptreTarget) {
            document.getElementById('removePlayerFromListBySettings_'+PlayerCheck.id).addEventListener("click", function (event) {
                var mess = deletePlayerFromList(PlayerCheck.id, "PTRE");
                displayMessageInSettings(mess);
                document.getElementById('rawPLayer_'+PlayerCheck.id).remove();
            });
        }
    });
}

function displaySharedData() {
    ptreCurrentView = displaySharedData;
    setupMainBox('Shared Data', 'Data');
    const currentTime = getIGCurrentTS();
    var dataList = [];
    const dataJSON = GM_getValue(ptreDataToSync, '');
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);

    // Phalanx
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
    }
    const phalanxList = dataList.filter(function(elem) { return elem.type == "phalanx"; });
    phalanxList.sort(function(a, b) {
        var pa = a.coords.split(':').map(Number);
        var pb = b.coords.split(':').map(Number);
        return (pa[0] - pb[0]) || (pa[1] - pb[1]) || (pa[2] - pb[2]);
    });
    const missingPhalanx = phalanxList.filter(elem => elem.val == -1).length;
    const phalanxRows = phalanxList.map(elem => [
        {html: elem.coords + 'L', align: 'center'},
        {html: elem.val == -1 ? '<span class="ptreWarning">???</span>' : elem.val, align: 'center'},
    ]);
    var phalanxColumn = ptreTable(phalanxRows, {header: ['Coords', 'Level'], empty: '<span class="ptreWarning">No phalanx</span>'});
    phalanxColumn += 'Total: ' + phalanxList.length + ' phalanx<br><span class="ptreSmall">Empty: ' + missingPhalanx + '</span><br><br>';
    phalanxColumn += '<a href="https://ptre.chez.gg/?page=phalanx_debug" target="_blank">Phalanx Debug</a><br><br>';
    phalanxColumn += ptreButton('refreshEmpireMoonDataButton', '&#8635; UPDATE') + '<br><span id="ptreEmpireMoonLastRefreshField">' + getLastUpdateLabel(getConfig('empireMoonLastRefresh')) + '</span>';

    // Hot targets
    const hotRows = Object.values(highlightedPlayersList).filter(elem => elem.status == "hot").map(elem => [{html: ptreNoTranslate(elem.name), align: 'center'}]);
    const hotColumn = ptreTable(hotRows, {header: ['Player'], empty: '-'}) + '<span class="ptreSuccess">Players recently spied</span>';

    // Do Not Probe
    const dnpRows = Object.values(highlightedPlayersList).filter(elem => elem.status == "dnp").map(elem => [
        {html: ptreNoTranslate(elem.name), align: 'center'},
        {html: Math.round((elem.ts - currentTime) / 60) + ' min', align: 'center'},
    ]);
    const dnpColumn = ptreTable(dnpRows, {header: ['Player', 'Duration'], empty: '-'}) + '<span class="ptreError">Do not probe those players</span><br>This feature requires Live Update';

    // Galaxy events
    const eventsColumn = 'Galaxy Events count:<br><span class="ptreSuccess">' + galaEventsList.length + '</span><br><br>'
        + 'You may display events in<br>the <span class="ptreSuccess">PTRE toolbar</span><br><br>(<a href="/game/index.php?page=ingame&component=galaxy">on galaxy page</a>)';

    const column = (title, html) => '<div class="ptreColumn"><div class="ptreSubTitle">' + title + '</div>' + html + '</div>';
    var content = ptreSection('Synced data', '<div class="ptreColumns">'
        + column('Phalanx', phalanxColumn)
        + column('Hot Targets', hotColumn)
        + column('Do Not Probe', dnpColumn)
        + column('Recent Galaxy Events', eventsColumn)
        + '</div>');

    if (getConfig('enableConsoleDebug')) {
        const updateCooldown = getConfig('checkForUpdateCooldown');
        const lastTeamDataSync = getConfig('lastTeamDataSync');
        const lastCheck = getConfig('lastUpdateCheck');
        const lastGlobalSync = getConfig('lastGlobalSync');
        const nextGlobalSync = Math.round((lastGlobalSync + ptreGlobalPTRESyncTimeout - currentTime) / 60);
        const syncTimeout = ptreGlobalPTRESyncTimeout / 3600;
        var debug = 'Last Global Sync (every ' + syncTimeout + 'h): ' + getLastUpdateLabel(lastGlobalSync) + '<br>';
        debug += 'Next Global Sync in ' + Math.max(0, nextGlobalSync) + ' min<br>';
        debug += 'Last Team Data Sync: ' + getLastUpdateLabel(lastTeamDataSync) + '<br><br>';
        if (updateCooldown > 0) {
            debug += 'Live Auto-Update is enabled<br>';
            debug += 'Last Check (every ' + updateCooldown + ' sec): ' + getLastUpdateLabel(lastCheck) + '<br>';
        } else {
            debug += 'Auto-Update is disabled<br>';
        }
        content += ptreSection('Debug', debug);
    }

    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Empire Moon page refresh
    if (document.getElementById('refreshEmpireMoonDataButton')) {
        document.getElementById('refreshEmpireMoonDataButton').addEventListener("click", function (event) {
            document.getElementById('refreshEmpireMoonDataButton').remove();
            updateDataFromEmpireMoonPage();
        });
    }
}

function validatePurgeGalaxyTracking() {
    ptreCurrentView = validatePurgeGalaxyTracking;
    setupMainBox('Delete Galaxy data?', 'Galaxy');
    var content = ptreMessageBlock('error', 'This will delete galaxy data from local storage.');
    content += 'It is recommended to delete this data only if you have issues with the galaxy feature<br>or if you have not played this universe for a long time.<br><br>';
    content += ptreButton('purgeGalaxyTracking', 'PURGE DATA, REALLY?');
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Purge Galaxy Tracking
    document.getElementById('purgeGalaxyTracking').addEventListener("click", function (event) {
        // Write pending changes first, so nothing is written after the purge
        flushGalaxyStorage();
        for(var gala = 1; gala <= 15 ; gala++) {
            GM_deleteValue(ptreGalaxyData+gala);
        }
        ptreGalaxyCache = {}; // Clear in-memory cache after purge
        displayGalaxyTracking();
        addToLogs("[PURGE] Galaxy data");
    });
}

function displayAllSharedNotes() {
    ptreCurrentView = displayAllSharedNotes;
    setupMainBox('Shared Notes', 'SharedNotes');

    const TKey = getConfig('teamKey');
    if (TKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return;
    }

    ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'getallnotes'}})
        .then(function(reponseDecode) {
            if (!document.getElementById('ptreMainContent')) { return; }
            consoleDebug('[FROM PTRE] ' + reponseDecode.message);
            if (reponseDecode.code == 1) {
                var notesHtml = decodeBase64UTF8(reponseDecode.allnotes);
                document.getElementById('ptreMainContent').innerHTML = notesHtml;
                // Add events on buttons
                document.querySelectorAll('.updatePlayerNote').forEach(function(el) {
                    var playerId = el.id.split('-')[1];
                    el.addEventListener('click', function() {
                        pushPlayerNote(playerId);
                        //displayAllSharedNotes();
                    });
                });
            } else {
                document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', reponseDecode.message);
                addToLogs('[NOTES] ' + reponseDecode.message);
            }
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// List every universes keys
// Key format: "ptre-" + country + "-" + universe + "-"
function displayTamperMonkeyKeys() {
    ptreCurrentView = displayTamperMonkeyKeys;
    setupMainBox('Tampermonkey Keys', 'TMKeys');

    const allKeys = GM_listValues();
    const uniMap = {};
    allKeys.forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+)-(\d+)-(.+)$/);
        if (match) {
            const c = match[1];
            const u = match[2];
            const uniKey = c + '-' + u;
            if (!uniMap[uniKey]) {
                uniMap[uniKey] = { country: c, universe: u, keys: [] };
            }
            uniMap[uniKey].keys.push(key);
        }
    });

    var content = ptreSection('Garbage Collection', 'Last run: ' + getUnixTSLabel(GM_getValue(ptreLastGarbageCollection, 0)) + ' (every ' + (ptreGarbageCollectionTimeout/3600) + 'h)');

    const uniKeys = Object.keys(uniMap).sort();
    const uniRows = uniKeys.map(function(uniKey) {
        const entry = uniMap[uniKey];
        const isCurrent = (entry.country === country && entry.universe === universe);
        const hasTK = getUniverseTeamKey('ptre-' + uniKey + '-', allKeys) !== '';
        const label = entry.country + '-' + entry.universe
            + (hasTK ? ' <span class="ptreSuccess">(TK exists)</span>' : ' <span class="ptreWarning">(TK missing)</span>')
            + (isCurrent ? ' <span class="ptreError">(current)</span>' : '');
        const lastGC = Number(GM_getValue('ptre-' + uniKey + '-' + ptreLastGarbageCollectionKeySuffix, 0));
        const inactivitySince = Number(GM_getValue('ptre-' + uniKey + '-' + ptreInactivitySinceKeySuffix, 0));
        var activityLabel = 'unknown';
        if (lastGC > 0) {
            activityLabel = getUnixTSLabel(lastGC);
        } else if (inactivitySince > 0) {
            activityLabel = 'unknown<br><span class="ptreSmall">(tracked since ' + getUnixTSLabel(inactivitySince) + ')</span>';
        }
        return [label, {html: activityLabel, align: 'center'}, {html: entry.keys.length, align: 'center'},
            {html: ptreButton('exportUniConfig_' + entry.country + '_' + entry.universe, 'EXPORT')
                + ptreButton('purgeUniKeys_' + entry.country + '_' + entry.universe, 'PURGE'), align: 'center'}];
    });
    content += ptreSection('Tampermonkey Keys per Universe',
        'All stored keys grouped by universe. The Team Key (TK) is preserved when purging.<br>'
        + 'Other universes are automatically cleaned by Garbage Collection: galaxy data after ' + ptreGalaxyStorageRetention + ' days of inactivity, every key (except TK) after ' + ptreInactiveUniverseFullPurgeDays + ' days.<br><br>'
        + ptreTable(uniRows, {header: ['Universe', 'Last activity<br><span class="ptreSmall">(last GC)</span>', 'Keys', 'Action'], empty: '<span class="ptreWarning">No per-universe keys found.</span>'}));

    // Configuration backup
    content += ptreSection('Configuration backup',
        'Export saves the configuration (settings, Team Key, sync dates) of every universe in a file. Data (galaxy, targets, lists...) is not exported.<br>'
        + '<span class="ptreWarning">The file contains your Team Key(s): do not share it.</span><br>'
        + 'Import restores the configuration from an exported file: you choose the universes to restore.'
        + '<div id="ptreConfigImportMessage"></div><input type="file" id="ptreConfigImportFile" accept=".json,application/json" style="display:none;">',
        ptreButton('exportAllConfig', 'EXPORT ALL') + ptreButton('importConfig', 'IMPORT'));

    // Current universe configuration
    content += ptreSection('Current universe configuration (' + country + '-' + universe + ')',
        'Stored in key <span class="ptreSmall notranslate">' + escapeHTML(ptreConfig) + '</span>. A value not stored uses its default value.<br><br>'
        + ptreTable(getConfigRows(readStoredConfig()), {header: ['Setting', 'Value', 'Source']}));

    document.getElementById('ptreMainContent').innerHTML = content;

    uniKeys.forEach(function(uniKey) {
        const entry = uniMap[uniKey];
        var btn = document.getElementById('purgeUniKeys_' + entry.country + '_' + entry.universe);
        if (btn) {
            btn.addEventListener('click', function() {
                validatePurgeTamperMonkeyKeys(entry.country, entry.universe, entry.keys.slice());
            });
        }
        var exportBtn = document.getElementById('exportUniConfig_' + entry.country + '_' + entry.universe);
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                exportConfig([uniKey], uniKey);
            });
        }
    });

    document.getElementById('exportAllConfig').addEventListener('click', function() {
        exportConfig(uniKeys, 'all');
    });
    const importFile = document.getElementById('ptreConfigImportFile');
    document.getElementById('importConfig').addEventListener('click', function() {
        importFile.value = '';
        importFile.click();
    });
    importFile.addEventListener('change', function() {
        if (importFile.files.length === 0) {
            return;
        }
        importFile.files[0].text()
            .then(function(text) {
                displayConfigImport(parseConfigImport(text));
            })
            .catch(function(error) {
                updateHtmlById('ptreConfigImportMessage', ptreMessageBlock('error', escapeHTML(error.message)));
            });
    });
}

// Rows (label / value / source) of a config, for ptreTable
function getConfigRows(storedConfig) {
    return ptreConfigSchema.map(function(field) {
        const isStored = Object.prototype.hasOwnProperty.call(storedConfig, field.name);
        const value = isStored ? storedConfig[field.name] : field.default;
        var valueHtml;
        if (field.name === 'teamKey') {
            valueHtml = value ? escapeHTML(String(value).slice(0, 3)) + '****' + escapeHTML(String(value).slice(-4)) : '-';
        } else if (field.type === 'bool') {
            valueHtml = value ? '<span class="ptreSuccess">ON</span>' : 'OFF';
        } else if (field.ts && value > 0) {
            valueHtml = (field.ts === 'ig' ? getLastUpdateLabel(value) : getUnixTSLabel(value)) + '<br><span class="ptreSmall">' + value + '</span>';
        } else {
            valueHtml = value === '' ? '-' : escapeHTML(value);
        }
        return [field.label + '<br><span class="ptreSmall notranslate">' + field.name + '</span>', {html: valueHtml, align: 'center'},
            {html: isStored ? 'stored' : '<span class="ptreSmall">default</span>', align: 'center'}];
    });
}

// Import: choose the universes to restore from a parsed export file (see parseConfigImport)
function displayConfigImport(importData) {
    ptreCurrentView = () => displayConfigImport(importData);
    setupMainBox('Import configuration', 'TMKeys');
    const allKeys = GM_listValues();
    const uniKeys = Object.keys(importData.universes).sort();
    const rows = uniKeys.map(function(uniKey) {
        const config = importData.universes[uniKey];
        const isCurrent = (uniKey === country + '-' + universe);
        const hasConfig = allKeys.some(k => k.startsWith('ptre-' + uniKey + '-'));
        return [{html: '<input type="checkbox" class="ptreConfigImportUni" value="' + uniKey + '" checked>', align: 'center'},
            uniKey + (isCurrent ? ' <span class="ptreError">(current)</span>' : ''),
            {html: Object.keys(config).length, align: 'center'},
            {html: config.teamKey ? '<span class="ptreSuccess">yes</span>' : '<span class="ptreWarning">no</span>', align: 'center'},
            {html: hasConfig ? '<span class="ptreWarning">replaced</span>' : 'new universe', align: 'center'}];
    });
    var content = ptreMessageBlock('warning', 'The configuration of the selected universes will be REPLACED (values not in the file get their default value). Data (galaxy, targets, lists...) is not modified.');
    content += 'File exported on ' + escapeHTML(importData.exportDate) + ' by EasyPTRE ' + escapeHTML(importData.version) + '.<br><br>';
    content += ptreTable(rows, {header: ['', 'Universe', 'Values', 'Team Key', 'Current config']});
    if (importData.global.mainPanelPosition) {
        content += '<br><label><input type="checkbox" id="ptreConfigImportGlobal" checked> Also restore the EasyPTRE panel position</label>';
    }
    content += '<br><br><div class="ptreSectionActions">' + ptreButton('confirmConfigImport', 'IMPORT') + ptreButton('cancelConfigImport', 'CANCEL') + '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    document.getElementById('confirmConfigImport').addEventListener('click', function() {
        const selected = Array.from(document.querySelectorAll('.ptreConfigImportUni:checked')).map(el => el.value);
        selected.forEach(function(uniKey) {
            importUniverseConfig(uniKey, importData.universes[uniKey]);
        });
        const globalCheckbox = document.getElementById('ptreConfigImportGlobal');
        if (globalCheckbox && globalCheckbox.checked) {
            GM_setValue(ptreMainPanelPosition, importData.global.mainPanelPosition);
        }
        addToLogs('[CONFIG] Imported config (' + (selected.length > 0 ? selected.join(', ') : 'no universe') + ')');
        displayTamperMonkeyKeys();
        updateHtmlById('ptreConfigImportMessage', ptreMessageBlock('success', 'Configuration imported (' + selected.length + ' universe(s)). Reload the page to apply it.'));
    });
    document.getElementById('cancelConfigImport').addEventListener('click', function() {
        displayTamperMonkeyKeys();
    });
}

function displayUpdateVersionMessage(message) {
    updateHtmlById('ptreUpdateVersionMessage', message);
}

function displayMessageInSettings(message) {
    const mess = document.getElementById('messageDivInPanel');
    if (mess) {
        mess.innerHTML = message;
    } else {
        displayPTREPopUpMessage(message);
    }
}

function closePTREMenu() {
    var menu = document.getElementById('ptreMainWrapper');
    if (menu) {
        menu.remove();
    }
    document.removeEventListener('keydown', onMainPanelKeyDown);
    var badge = document.getElementById('ptreTopRightMenuButton');
    if (badge) {
        badge.style.display = '';
    }
}

// ****************************************
// CALLS TO PTRE
// ****************************************

// Process galaxy data
// Sends player activity and galaxy updates
/*
    playerId != -1 => Player is here (at least a planet)
        moonId != -1 => Player also has a moon

    playerId == -1 => No player here
        planetId != -1 => This is his previous planet
        moonId != -1 => This is his previous moon
*/
function processGalaxyUpdates(galaxy, system, newSystemInfos, additionnalSSInfos) {
    var previousSystemFound = false;
    var updatedPositions = 0;
    var newSystemToPush = [];
    const ptreStoredTK = getConfig('teamKey');

    if (ptreStoredTK == '') {
        return;
    }

    consoleDebug("[GALAXY] Process Galaxy Updates");
    // Get LOCAL Galaxy content from Storage
    var previousSystem = null;
    previousSystem = fetchSystemV2(galaxy, system);
    if (previousSystem) {
        previousSystemFound = true;
    } else {
        consoleDebug("[GALAXY] No previous system " + galaxy + ":" + system);
        // We prepare an empty system
        previousSystem = generateEmptySystem();
    }

    // Go throught gala pos
    for(let pos = 1; pos <= 15 ; pos++) {
        // Compare new positions with previous one
        //consoleDebug("[GALAXY] [" + galaxy + ":" + system + ":" + pos + "] Player "+previousSystem[pos].playerId+"=>"+newSystemInfos[pos].playerId+" | Planet: "+previousSystem[pos].planetId+"=>"+newSystemInfos[pos].planetId+" | Moon: "+previousSystem[pos].moonId+"=>"+newSystemInfos[pos].moonId+" ("+additionnalSSInfos[pos].playerName + " - "+additionnalSSInfos[pos].playerRank+")");
        if (previousSystemFound === false || newSystemInfos[pos].playerId != previousSystem[pos].playerId || newSystemInfos[pos].planetId != previousSystem[pos].planetId || newSystemInfos[pos].moonId != previousSystem[pos].moonId) {
            if (newSystemInfos[pos].playerId != -1 || previousSystem[pos].playerId != -1) {
                consoleDebug("[GALAXY] [" + galaxy + ":" + system + ":" + pos + "] has changed: Player "+previousSystem[pos].playerId+"=>"+newSystemInfos[pos].playerId+" | Planet: "+previousSystem[pos].planetId+"=>"+newSystemInfos[pos].planetId+" | Moon: "+previousSystem[pos].moonId+"=>"+newSystemInfos[pos].moonId+" ("+additionnalSSInfos[pos].playerName + " - "+additionnalSSInfos[pos].playerRank+")");
                updatedPositions++;
                // Build data to send to PTRE
                // Use Mili-sec TS
                const jsonLuneG = {id: newSystemInfos[pos].moonId, size: additionnalSSInfos[pos].moonSize};
                const jsonTemp = {player_id : newSystemInfos[pos].playerId,
                                teamkey : ptreStoredTK,
                                timestamp_ig : additionnalSSInfos[pos].timestamp_ig,
                                id : newSystemInfos[pos].planetId,
                                coords : galaxy+":"+system+":"+pos,
                                galaxy : Number(galaxy),
                                system : Number(system),
                                position : pos,
                                name: additionnalSSInfos[pos].playerName,
                                old_player_id: previousSystem[pos].playerId,
                                old_name: "",
                                status: additionnalSSInfos[pos].playerStatus,
                                rank: additionnalSSInfos[pos].playerRank,
                                moon : jsonLuneG};
                //console.log(jsonTemp);
                newSystemToPush.push(jsonTemp);
            }
        }
    }

    // If change were detected
    if (updatedPositions > 0) {
        // Save current System to storage
        updateSystemV2(galaxy, system, newSystemInfos);
        // Push to PTRE
        const jsonSystemObj = {};
        newSystemToPush.forEach(function(jsonPos) {
            jsonSystemObj[jsonPos.coords] = jsonPos;
        });
        // Send to PTRE
        ptreRequest(urlPTREPushGalaUpdate, {body: jsonSystemObj})
            .then(function(reponseDecode) {
                if (reponseDecode.code == 1) {
                    console.log("[EasyPTRE] [GALAXY] [FROM PTRE] " + reponseDecode.message);
                    // If we saw real events (confirmed by PTRE)
                    if (reponseDecode.event_count > 0) {
                        // Update counter indicator
                        ptreGalaxyEventCount += reponseDecode.event_count;
                        updateHtmlById('ptreGalaxyEventCount', ptreGalaxyEventCount);
                        // Display message at the bottom of the galaxy
                        displayGalaxyMiniMessage(reponseDecode.message);
                        // Highlight galaxy events!!!
                        let updated = 0;
                        let list = GM_getValue(ptreGalaxyEventsPos, []);
                        reponseDecode.event_array.forEach(function(elem) {
                            //consoleDebug("[GALAXY] Event at " + elem);
                            // Update galaxy icon
                            const btnTmp = document.getElementById('ptreActionPos-'+elem);
                            if (btnTmp) {
                                btnTmp.style.border = ptreBorderStyleGalaxyEvent;
                            }
                            // Add to LOCAL list of events
                            if (!list.includes(elem)) {
                                list.push(elem);
                                updated++;
                            }
                        });
                        // Store new list
                        if (updated > 0) {
                            GM_setValue(ptreGalaxyEventsPos, list);
                            consoleDebug("[GALAXY] Galaxy Events list updated");
                        }
                    }
                } else {
                    // Something went wrong
                    displayGalaxyMiniMessage(reponseDecode.message);
                    displayPTREPopUpMessage(reponseDecode.message, 'error');
                    addToLogs('[GALA PUSH] ' + reponseDecode.message);
                }
            })
            .catch(function(error) {
                displayGalaxyMiniMessage('Galaxy push failed (' + error.message + ')');
            });
        consoleDebug('[GALAXY] [' + galaxy + ':' + system + '] Pushing ' + updatedPositions + ' Galaxy updates to PTRE');
    }
}

function processPlayerActivities(galaxy, system, activityTab) {
    const ptreStoredTK = getConfig('teamKey');

    if (ptreStoredTK == '') {
        return;
    }
    // Send to PTRE
    ptreRequest(urlPTREPushActivity, {body: activityTab})
        .then(function(reponseDecode) {
            console.log("[EasyPTRE] [GALAXY] [FROM PTRE] " + reponseDecode.message);
            displayGalaxyMiniMessage(reponseDecode.message);
            if (reponseDecode.code == 1) {
                ptreGalaxyActivityCount = ptreGalaxyActivityCount + reponseDecode.activity_count;
                updateHtmlById('ptreGalaxyActivityCount', ptreGalaxyActivityCount);
            } else {
                displayPTREPopUpMessage(reponseDecode.message, 'error');
                addToLogs('[ACTI PUSH] ' + reponseDecode.message);
            }
        })
        .catch(function(error) {
            displayGalaxyMiniMessage('Activities push failed (' + error.message + ')');
        });
    consoleDebug('[GALAXY] [' + galaxy + ':' + system + '] Pushing Activities to PTRE');
}

// This function calls PTRE backend to get player informations
// And sends results to Info Box
function getPlayerInfos(playerID, pseudo) {
    const TKey = getConfig('teamKey');
    ptreCurrentView = () => getPlayerInfos(playerID, pseudo);
    setupMainBox("Player " + pseudo, null);
    if (TKey == '') {
        displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        updateHtmlById('ptreMainContent', ptreMessageBlock('error', ptreMissingTKMessage));
        return;
    }
    ptreRequest(urlPTREGetPlayerInfos, {method: 'GET', params: {team_key: TKey, player_id: playerID, pseudo: pseudo, noacti: 'yes'}})
        .then(function(reponse) {
            var content = '';
            if (reponse.code == 1) {
                const rows = reponse.fleet_json.map(function(item) {
                    const shipName = ptreShipNames[item.ship_type] || 'Ship ' + item.ship_type;
                    return [shipName, {html: '<span class="ptre_ship ptre_ship_' + item.ship_type + '"></span>', align: 'center'}, {html: '<span class="ptreBold">' + setNumber(item.count) + '</span>', align: 'right'}];
                });
                content = ptreSection('Best known fleet',
                    'Player: ' + ptreNoTranslate(pseudo) + ' | Fleet points: <b>' + setNumber(reponse.top_sr_fleet_points) + '</b> | <a href="' + buildPTRELinkToPlayer(playerID) + '" target="_blank">PTRE Profile</a> | <a href="' + reponse.top_sr_link + '" target="_blank">Best Spy Report</a><br><br>'
                    + ptreTable(rows, {header: ['Ship', '', 'Count'], empty: '-'}));
            } else {
                content = ptreMessageBlock('error', reponse.message);
                addToLogs('[PLAYER INFOS] ' + reponse.message);
            }
            updateHtmlById('ptreMainContent', content);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

function updateGalaxyBoxWithEventsAndPlayerNote(playerId, galaxy, system, pos) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        // Check if Galaxy Box is still waiting the infos
        if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId) || document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos)) {
            consoleDebug("[POP-UP] Getting Player notes");
            updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, "Loading note...");
            updateHtmlById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos, ptreLoading("Loading events..."));
            ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'get', player_id: playerId, galaxy: galaxy, system: system, pos: pos}})
                .then(function (reponseDecode) {
                    consoleDebug("[POP-UP] [FROM PTRE] " + reponseDecode.message);
                    if (reponseDecode.code == 1) {
                        // Message
                        if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId)) {
                            document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId).innerHTML = reponseDecode.message;
                            addToLogs('[POP-UP] ' + reponseDecode.message);
                        }
                        // Update note content
                        if (document.getElementById("ptreGalaxyPlayerNote-" + playerId)) {
                            document.getElementById("ptreGalaxyPlayerNote-" + playerId).value = reponseDecode.note;
                        }
                        // Galaxy event
                        if (document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos)) {
                            document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos).innerHTML = decodeBase64UTF8(reponseDecode.event);
                        }
                    }
                })
                .catch(function (error) {
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, getPTRERequestErrorLabel(error));
                    updateHtmlById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos, ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
                });
        }
    }
}

function pushPlayerNote(playerId) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        if (document.getElementById("ptreGalaxyPlayerNote-" + playerId)) {
            if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId)) {
                document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId).innerHTML = "Saving note...";
            }
            const note = document.getElementById("ptreGalaxyPlayerNote-" + playerId).value;
            consoleDebug("[IG NOTES] Saving note for " + playerId);
            ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'set', player_id: playerId}, form: {note: note}})
                .then(function (reponseDecode) {
                    consoleDebug("[IG NOTES] [FROM PTRE] " + reponseDecode.message);
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, reponseDecode.message);
                })
                .catch(function (error) {
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, getPTRERequestErrorLabel(error));
                });
        }
    }
}

// Get ranks
function updateGalaxyBoxWithPlayerRanks(playerId) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        // Check if Galaxy Box is still waiting the infos
        if (!document.getElementById("ptreGalaxyPlayerRanksPlaceholder-" + playerId)) {
            consoleDebug("[POP-UP] Rank update canceled");
            return;
        }
        updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreLoading("Loading ranks..."));
        ptreRequest(urlPTREGetRanks, {params: {team_key: TKey, player_id: playerId}})
            .then(function(reponseDecode) {
                consoleDebug("[POP-UP] [FROM PTRE] " + reponseDecode.message);
                displayGalaxyMiniMessage(reponseDecode.message);
                if (reponseDecode.code == 1) {
                    const rows = reponseDecode.ranks_array.map(function(rank, i) {
                        const previousRank = reponseDecode.ranks_array[i + 1];
                        var classR = "";
                        var diff = "-";
                        if (previousRank) {
                            if (Number(rank.total_score) < Number(previousRank.total_score)) {
                                classR = "ptreError";
                                diff = setNumber(Number(rank.total_score) - Number(previousRank.total_score));
                            } else if (Number(rank.total_score) > Number(previousRank.total_score)) {
                                classR = "ptreSuccess";
                                diff = "+" + setNumber(Number(rank.total_score) - Number(previousRank.total_score));
                            }
                        }
                        const when = (i == 0) ? "at midnight" : i + " days ago";
                        return [{html: when, align: 'center'}, {html: setNumber(rank.total_score) + ' pts', align: 'right'},
                            {html: '<span class="' + classR + '">' + diff + '</span>', align: 'right'}, {html: '#' + rank.total_rank, align: 'center'}];
                    });
                    updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreTable(rows, {header: ['Date', 'Points', 'Points diff', 'Global rank'], empty: '-'}));
                } else {
                    updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreMessageBlock('error', reponseDecode.message));
                    addToLogs('[RANKS] ' + reponseDecode.message);
                }
            })
            .catch(function(error) {
                updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
            });
    } else {
        displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
    }
}

// This function fetchs closest friend phalanx
function getPhalanxInfosFromGala() {
    const currentTime = getIGCurrentTS();
    const splitted = currentPlanetCoords.split(':');
    var galaxy = splitted[0];
    var system = splitted[1];
    //var position = splitted[2];
    if (/component=galaxy/.test(location.href)) {
        galaxy = document.getElementById('galaxy_input').value;
        system = document.getElementById('system_input').value;
    }
    var warning = '';
    ptreCurrentView = getPhalanxInfosFromGala;
    setupMainBox('Friends & Phalanx', 'FriendsPhalanx');
    document.getElementById('ptreMainContent').innerHTML = ptreLoading("Loading info for " + galaxy + ":" + system + "...");
    const teamKey = getConfig('teamKey');

    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }

    // Buddies List warnings
    var dataJSON = '';
    if (getConfig('addBuddiesToFriendsAndPhalanx')) {
        dataJSON = GM_getValue(ptreBuddiesList, '');
        if (dataJSON != '') {
            if ((currentTime - getConfig('buddiesListLastRefresh')) > 7*24*60*60) {
                warning = ptreMessageBlock('warning', '<span class="ptreWarning">Buddies list might be outdated: </span> <a href="/game/index.php?page=ingame&component=buddies">Visit buddies page to update your friends list</a>');
            }
        } else {
            warning = ptreMessageBlock('warning', '<span class="ptreWarning">Buddies list is empty: </span> <a href="/game/index.php?page=ingame&component=buddies">Visit buddies page to add your friends to this view</a>');
        }
    } else {
        warning = ptreMessageBlock('warning', '<span class="ptreWarning">Buddies list is not managed: you may enable it in EasyPTRE settings</span>');
    }

    ptreRequest(urlPTREGetPhalanxInfos, {params: {team_key: teamKey, galaxy: galaxy, system: system}, body: dataJSON})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[F&PHA] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', warning + message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', warning + ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs Galaxy Event Explorer infos
function getGEEInfosFromGala() {
    const splitted = currentPlanetCoords.split(':');
    var galaxy = splitted[0];
    var system = splitted[1];
    var position = splitted[2];
    ptreCurrentView = getGEEInfosFromGala;
    setupMainBox('Galaxy Events Explorer', 'GalaxyEvents');
    document.getElementById('ptreMainContent').innerHTML = ptreLoading("Loading info for " + galaxy + ":" + system + ":" + position + "...");
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }
    ptreRequest(urlPTREGetGEEInfos, {params: {team_key: teamKey, galaxy: galaxy, system: system, position: position}})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[GEE] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs last multi-player Fight Events for the current universe (proxied via PTRE to XPD)
function getFightEventsFromXPD() {
    ptreCurrentView = getFightEventsFromXPD;
    setupMainBox('Fight Events', 'FightEvents');
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }
    ptreRequest(urlPTREGetXpdEvents, {params: {team_key: teamKey}})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[EVENTS] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs Orion anomalies context infos (Team Key is optional)
// onDone always receives an object {"g:s:p": {html, summary}} (empty on failure)
// summary (danger badge) is null with PTRE versions not sending it: {level, owner_top, system_top, range_top, closest, best_rank, top}
// (the badge level is computed from owner_top / system_top / range_top)
function getOrionInfos(coordsList, onDone) {
    const teamKey = getConfig('teamKey');
    const params = {
        top: getConfig('orionMilitaryTop'),
        range: getConfig('orionSystemRange')
    };
    if (teamKey != '') {
        params.team_key = teamKey;
    }
    const coordsLabel = coordsList.map(c => c.galaxy + ':' + c.system + ':' + c.position).join(', ');
    consoleDebug('[ORION] [TO PTRE] Sending ' + coordsList.length + ' coords (Team Key: ' + (teamKey != '' ? 'yes' : 'no') + '): ' + coordsLabel);
    ptreRequest(urlPTREGetOrionInfos, {params: params, body: coordsList})
        .then(function(reponseDecode) {
            if (reponseDecode.code != 1) {
                consoleDebug('[ORION] [FROM PTRE] Code ' + reponseDecode.code + ': ' + reponseDecode.message + ' | ' + reponseDecode.message_debug);
                addToLogs('[ORION] ' + reponseDecode.message_debug);
                return {};
            }
            consoleDebug('[ORION] [FROM PTRE] Code ' + reponseDecode.code + ': ' + reponseDecode.message);
            const anomalies = {};
            const summaries = reponseDecode.summaries || {};
            for (const [coords, html64] of Object.entries(reponseDecode.anomalies || {})) {
                const summary = summaries[coords] ? Object.assign({top: reponseDecode.top}, summaries[coords]) : null;
                anomalies[coords] = {html: decodeBase64UTF8(html64), summary: summary};
            }
            const missing = coordsList.map(c => c.galaxy + ':' + c.system + ':' + c.position).filter(c => !anomalies[c]);
            consoleDebug('[ORION] [FROM PTRE] Received infos for ' + Object.keys(anomalies).length + '/' + coordsList.length + ' coords: ' + Object.keys(anomalies).join(', ') + (missing.length > 0 ? ' | Missing: ' + missing.join(', ') : ''));
            return anomalies;
        })
        .catch(function() {
            // Already logged by ptreRequest
            return {};
        })
        .then(onDone);
}

// ----------------------------------------
// Sync API v2 (api_sync_data_v2.php): one endpoint for every data sync
//   push: data sent to PTRE ('phalanx', 'targets')
//   pull: data asked to PTRE ('dnp', 'hot', 'galaxy_events', 'targets', 'live', 'universe')
//   mode: 'manual' displays errors in pop-ups
// Callers (profiles displayed in PTRE adminzone/sync_v2.php, keep in sync):
//   - Global sync:    push phalanx + targets, pull ptreSyncPullTeamData + targets
//   - Team data:      pull ptreSyncPullTeamData (galaxy page, Live Update when a DNP was added)
//   - Targets sync:   push targets, pull targets
//   - Phalanx update: push phalanx
// ----------------------------------------
function syncWithPTRE({push = [], pull = [], mode = 'auto'} = {}) {
    const currentTime = getIGCurrentTS();
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        if (mode == 'manual') {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
        return Promise.resolve(null);
    }
    console.log("[EasyPTRE] [SYNC] Push: [" + push.join(', ') + "] Pull: [" + pull.join(', ') + "]. IG TS: " + currentTime);

    const body = {push: {}, pull: pull};
    var privateTargetsCount = 0;
    if (push.includes('phalanx')) {
        body.push.phalanx = getPhalanxToSync();
    }
    if (push.includes('targets')) {
        const publicTargets = getPublicTargetsToSync();
        body.push.targets = publicTargets.targets;
        privateTargetsCount = publicTargets.privateCount;
    }
    const params = {team_key: teamKey};
    if (getConfig('enableBetaMode')) {
        params.beta = 1;
    }

    // Team data are up to date when every Team data type is pulled (galaxy page, Live Update or Global sync)
    const syncsTeamData = ptreSyncPullTeamData.every(type => pull.includes(type));
    const displaySyncMessage = function(message) {
        if (syncsTeamData) {
            updateHtmlById("ptreLastTeamDataSyncMessageField", message);
        }
    };

    return ptreRequest(urlPTRESyncDataV2, {params: params, body: body})
        .then(function(reponseDecode) {
            if (reponseDecode.code == 1) {
                consoleDebug("[SYNC] " + reponseDecode.message_debug + " (" + reponseDecode.calculation_time_ms + " ms)");
                applySyncedData(reponseDecode, currentTime);
                if (syncsTeamData) {
                    setConfig('lastTeamDataSync', currentTime);
                    updateHtmlById("ptreLastTeamDataSyncField", getLastUpdateLabel(currentTime));
                }
                const message = reponseDecode.message_debug + (privateTargetsCount > 0 ? ' (' + privateTargetsCount + ' private targets not sent)' : '');
                displayMessageInSettings(message);
                displaySyncMessage(message);
            } else {
                addToLogs('[SYNC] ' + reponseDecode.message_debug);
                displayMessageInSettings(reponseDecode.message_debug);
                displaySyncMessage(reponseDecode.message_debug);
                if (mode == 'manual') {
                    displayPTREPopUpMessage(reponseDecode.message_debug, 'error');
                }
            }
            return reponseDecode;
        })
        .catch(function(error) {
            displayMessageInSettings(getPTRERequestErrorLabel(error));
            displaySyncMessage(getPTRERequestErrorLabel(error));
            if (mode == 'manual') {
                displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
            }
            return null;
        });
}

// Phalanx levels of the player, as sent to PTRE: [{id, coords, val}]
function getPhalanxToSync() {
    const dataJSON = GM_getValue(ptreDataToSync, '');
    const dataList = dataJSON != '' ? JSON.parse(dataJSON) : [];
    return dataList
        .filter(elem => elem.type == "phalanx")
        .map(elem => ({id: elem.id, coords: elem.coords, val: elem.val}));
}

// AGR + PTRE targets, without private targets: {targets: [{id, pseudo}], privateCount}
function getPublicTargetsToSync() {
    const AGRJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    const PTREJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    const allTargets = (AGRJSON != '' ? JSON.parse(AGRJSON) : []).concat(PTREJSON != '' ? JSON.parse(PTREJSON) : []);
    const privateTargetIds = getPrivateTargetIds();
    const targets = [];
    var privateCount = 0;
    allTargets.forEach(function(item) {
        if (privateTargetIds.has(String(item.id))) {
            privateCount++;
        } else {
            targets.push({id: item.id, pseudo: item.pseudo});
        }
    });
    return {targets: targets, privateCount: privateCount};
}

// Stores data received from PTRE (only pulled types are present in reponseDecode.data)
function applySyncedData(reponseDecode, currentTime) {
    const data = reponseDecode.data || {};
    if (reponseDecode.team_name) {
        setConfig('teamName', reponseDecode.team_name);
    }

    // Highlighted players: Hot and DNP (DNP has priority). A type not pulled keeps its local entries
    if (data.dnp || data.hot) {
        const previous = GM_getValue(ptreHighlightedPlayers, {});
        const keepPrevious = status => Object.keys(previous).filter(id => previous[id].status == status);
        const highlighted = {};
        if (data.hot) {
            Object.keys(data.hot).forEach(id => {
                highlighted[id] = {name: data.hot[id].name, status: "hot", ts: 0};
            });
        } else {
            keepPrevious("hot").forEach(id => { highlighted[id] = previous[id]; });
        }
        if (data.dnp) {
            // ends_in is a duration: converted to an IG timestamp
            Object.keys(data.dnp).forEach(id => {
                highlighted[id] = {name: data.dnp[id].name, status: "dnp", ts: currentTime + Number(data.dnp[id].ends_in)};
            });
        } else {
            keepPrevious("dnp").forEach(id => { highlighted[id] = previous[id]; });
        }
        GM_setValue(ptreHighlightedPlayers, highlighted);
    }

    if (data.galaxy_events) {
        GM_setValue(ptreGalaxyEventsPos, data.galaxy_events);
    }

    if (data.targets) {
        // Rebuild entire local PTRE list (players already in AGR list are skipped)
        const agrJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        const agrIds = new Set(agrJSON != '' ? JSON.parse(agrJSON).map(p => String(p.id)) : []);
        const addedIds = new Set();
        const newPTREList = [];
        data.targets.forEach(function(target) {
            const id = String(target.id);
            if (!agrIds.has(id) && !addedIds.has(id) && newPTREList.length < ptreTargetListMaxSize) {
                addedIds.add(id);
                newPTREList.push({id: target.id, pseudo: target.pseudo});
            }
        });
        GM_setValue(ptrePTREPlayerListJSON, JSON.stringify(newPTREList));
    }

    if (data.live) {
        updateLiveCheckConfig(data.live.cooldown, data.live.last_update_ts);
        setConfig('lastUpdateCheck', currentTime);
    }

    if (data.universe && Number(data.universe.galaxy_api_update_ts) > 0) {
        setConfig('galaxyAPIUpdateIGTS', convertUnixTSToIGTS(Number(data.universe.galaxy_api_update_ts)));
    }

    // Refresh displayed data
    if ((data.dnp || data.hot || data.galaxy_events) && /component=galaxy/.test(location.href)) {
        refreshGalaxyHighlights();
    }
    if ((data.targets || data.hot) && document.getElementById('targetsListDiv')) {
        displayPTRETargetsList();
    }
}

// Action: Sync targets (send local targets, get Team targets back)
function syncTargets(mode = 'auto') {
    return syncWithPTRE({push: ['targets'], pull: ['targets'], mode: mode});
}

// Get Account Info as JSON
// Update Phalanx
function updateDataFromEmpireMoonPage() {
    consoleDebug("[EMPIRE] Fetching Account Info (moons)");
    const currentTime = getIGCurrentTS();
    return fetch('https://' + window.location.host + '/game/index.php?page=componentOnly&component=externaldataexport&action=accountInfo&asJson=1', {
        headers: { 'X-Requested-With': 'XMLHttpRequest' }
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
        var moons = data.moons;
        if (!moons || Object.keys(moons).length === 0) {
            addToLogs('[EMPIRE] No moons found in Account Info');
            displayMessageInSettings('No phalanx data found in Account Info');
            updateHtmlById("ptreEmpireMoonLastRefreshField", 'No phalanx data found in Account Info');
            return;
        }

        var newPhalanxList = [];
        Object.keys(moons).forEach(function(moonID) {
            var moon = moons[moonID];
            var coords = moon.galaxy + ':' + moon.system + ':' + moon.position;
            var buildings = moon.buildings || {};
            var phalanxLevel = parseInt(buildings['42'], 10);
            if (isNaN(phalanxLevel)) {
                consoleDebug('[EMPIRE] No phalanx (42) for moon ' + moonID);
                return;
            }
            consoleDebug('[EMPIRE] ' + coords + ' (' + moonID + ') → phalanx: ' + phalanxLevel);
            newPhalanxList.push({type: "phalanx", id: moonID, coords: coords, val: phalanxLevel});
        });

        if (newPhalanxList.length > 0) {
            var dataJSON = GM_getValue(ptreDataToSync, '');
            var dataList = [];
            if (dataJSON != '') {
                dataList = JSON.parse(dataJSON);
            }
            var dataListNew = dataList.filter(function(elem) { return elem.type !== "phalanx"; });
            newPhalanxList.forEach(function(entry) { dataListNew.push(entry); });
            GM_setValue(ptreDataToSync, JSON.stringify(dataListNew));

            var levels = newPhalanxList.map(function(e) { return e.val; });
            var levelMin = Math.min.apply(null, levels);
            var levelMax = Math.max.apply(null, levels);

            setConfig('empireMoonLastRefresh', currentTime);
            updateHtmlById("ptreEmpireMoonLastRefreshField", getLastUpdateLabel(currentTime));

            addToLogs('[EMPIRE] Updated ' + newPhalanxList.length + ' phalanx (min: ' + levelMin + ' | max: ' + levelMax + ')');
            displayMessageInSettings('Phalanx updated: ' + newPhalanxList.length + ' moons (min: ' + levelMin + ' | max: ' + levelMax + ')');
        } else {
            addToLogs('[EMPIRE] No phalanx found in Account Info response');
            displayMessageInSettings('No phalanx data found in Account Info');
            updateHtmlById("ptreEmpireMoonLastRefreshField", 'No phalanx data found in Account Info');
        }
    })
    .catch(function(error) {
        console.error("[EasyPTRE] Can't fetch account info ", error);
        displayMessageInSettings('Failed to fetch Account Info');
        updateHtmlById("ptreEmpireMoonLastRefreshField", 'Failed to fetch Account Info');
    });
}

// ****************************************
// CORE FUNCTIONS
// ****************************************

/*
    Watches the loading element on the galaxy page
    Once gone, we can start improving galaxy table

    Ordre :
    1. Galaxy page détectée => run de improvePageGalaxy() qui ajoute les éléments comme le footer de galaxie
    2. improvePageGalaxy() lance waitForGalaxyToBeLoaded()
    3. waitForGalaxyToBeLoaded() attend qu'il n'y ait plus le chargement et lance improveGalaxyTable()
    4. improveGalaxyTable() parse la galaxie et ajoute les éléments + push les actis et gala events
       + attend le prochain changement de galaxie via waitForNextGalaxyChangeTrigger()
    5. waitForNextGalaxyChangeTrigger() attend le prochain changement et appel waitForGalaxyToBeLoaded()
    Et la boucle est bouclée ! :)
*/
// TODO: check galaxyLoading?
function waitForGalaxyToBeLoaded() {
    consoleDebug("[GALAXY] Waiting for Galaxy content");
    ptreGalaxyInitMiliTS = Date.now();
    const galaxyLoading = document.getElementById('galaxyLoading');
    if (!galaxyLoading) {
        consoleDebug("[GALAXY] #galaxyLoading not found (vacation mode? V13 change?). Skipping galaxy improvement.");
        return;
    }
    if (window.getComputedStyle(galaxyLoading).display === 'none') {
        consoleDebug("[GALAXY] Galaxy is already ready!");
        improveGalaxyTable();
    } else {
        const observer = new MutationObserver((mutations, obs) => {
            if (window.getComputedStyle(galaxyLoading).display === 'none') {
                let tempDuration = Date.now() - ptreGalaxyInitMiliTS;
                consoleDebug("[GALAXY] Galaxy is ready after " + tempDuration + " miliseconds");
                obs.disconnect();
                improveGalaxyTable();
            } else {
                consoleDebug("[GALAXY] Galaxy is still NOT ready. Waiting...");
            }
        });
        observer.observe(galaxyLoading, {
            childList: true,
            attributes: true
        });
    }
}

// Wait for loading image
function waitForNextGalaxyChangeTrigger() {
    const galaxyLoading = document.getElementById('galaxyLoading');
    if (!galaxyLoading) {
        consoleDebug("[GALAXY] #galaxyLoading not found (vacation mode? V13 change?). Not watching for galaxy changes.");
        return;
    }
    const observer = new MutationObserver((mutations, obs) => {
        if (window.getComputedStyle(galaxyLoading).display !== 'none') {
            consoleDebug("[GALAXY] Galaxy change triggered");
            obs.disconnect();
            waitForGalaxyToBeLoaded();
        }
    });
    observer.observe(galaxyLoading, {
        childList: true,
        attributes: true
    });
}

// Border of a galaxy PTRE action button, most important status first: DNP > Galaxy Event > Hot
function getGalaxyPosBorderStyle(playerId, galaEventDetected, highlightedPlayersList, currentTime) {
    const highlight = highlightedPlayersList[playerId];
    if (highlight && highlight.status == "dnp" && highlight.ts >= currentTime) {
        return ptreBorderStyleDnpList;
    }
    if (galaEventDetected === true) {
        return ptreBorderStyleGalaxyEvent;
    }
    if (highlight && highlight.status == "hot") {
        return ptreBorderStyleHotList;
    }
    return '';
}

// Re-apply PTRE action buttons colors on the displayed system (after highlighted players / galaxy events update)
function refreshGalaxyHighlights() {
    const buttons = document.querySelectorAll('.ptreGalaxyActionBtn');
    if (buttons.length === 0) {
        return;
    }
    const currentTime = getIGCurrentTS();
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    buttons.forEach(function(btn) {
        const coords = btn.dataset.galaxy + ":" + btn.dataset.system + ":" + btn.dataset.pos;
        btn.style.border = getGalaxyPosBorderStyle(Number(btn.dataset.playerId), galaEventsList.includes(coords), highlightedPlayersList, currentTime);
    });
    const ptreTrackedPlayerCount = document.getElementById("ptreTrackedPlayerCount");
    if (ptreTrackedPlayerCount) {
        ptreTrackedPlayerCount.innerHTML = getMergedTargetsList().length + Object.keys(highlightedPlayersList).length;
    }
    consoleDebug("[GALAXY] Highlights refreshed on " + buttons.length + " positions");
}

/*
    Function called on each new system displayed in order to:
    - parse galaxy table
    - add PTRE elements to galaxy table
    - prepare galaxy data (and call send function)
    - prepare activities data (and call send function)

    (This function is NOT called when the galaxy page is displayed, only when the galaxy TABLE is)
*/
function improveGalaxyTable() {
    var galaxy = document.getElementById('galaxy_input').value;
    var system = document.getElementById('system_input').value;
    var newSystemToStore = {};
    var additionnalSSInfos = {};
    var activitiesInfos = {};
    var activitiesToSend = 0;
    const imgSize = 16;

    const start = performance.now();
    const currentMiliTime = getIGCurrentMiliTS();
    const currentTime = getIGCurrentTS();

    consoleDebug("[GALAXY] Improving Galaxy Table " + galaxy + ":" + system);
    cleanGalaxyMiniMessage();

    // Checked on each system (not once on galaxy page load) as OGI may finish loading after EasyPTRE
    // AGR, OGL and OGI can't be used together: with AGR, EasyPTRE always manages the pushes
    if (ptreCheckOGLorOGI === true) {
        if (isAGREnabled()) {
            ptreCheckOGLorOGI = false;
        } else if (isOGLorOGIEnabled()) {
            ptreCheckOGLorOGI = false;
            leaveGalaxyPushesToOGLorOGI();
        }
    }

    var ptreStoredTK = getConfig('teamKey');
    // Get players to highlight
    var highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    // Get positions to highlight
    var galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    // Get merged Targets
    var mergedTargetsList = getMergedTargetsList();
    const ptreTrackedPlayerCount = document.getElementById("ptreTrackedPlayerCount");
    if (ptreTrackedPlayerCount) {
        ptreTrackedPlayerCount.innerHTML = mergedTargetsList.length + Object.keys(highlightedPlayersList).length;
    }

    // Go throught galaxy tab
    for(let pos = 1; pos <= 15 ; pos++) {
        // Init structures
        newSystemToStore[pos] = {playerId: -1, planetId: -1, moonId: -1, ts: currentTime};
        additionnalSSInfos[pos] = {playerName: '', playerStatus: '', playerRank: -1, moonSize: -1, timestamp_ig: currentMiliTime};
        //activitiesInfos[pos] = {planetActi: '60', moonActi: '60', debris: 0};

        // Browse every rows
        const row = document.getElementById('galaxyRow' + pos);
        if (row) {
            // Planet ID
            const planetDiv = row.querySelector('.cellPlanet .microplanet');
            if (planetDiv) {
                newSystemToStore[pos].planetId = Number(planetDiv.dataset.planetId);
            }
            // Moon ID
            const moonDiv = row.querySelector('.cellMoon .micromoon');
            if (moonDiv) {
                newSystemToStore[pos].moonId = Number(moonDiv.dataset.moonId);
            }
            const cellPlayerName = row.querySelector('.cellPlayerName');
            if (cellPlayerName && cellPlayerName.children.length > 0) {
                // Get Player
                const playerSpan = cellPlayerName.querySelector('span[rel^="player"]');
                if (playerSpan) {
                    // Player status
                    const preElem = cellPlayerName.querySelector('pre');
                    if (preElem) {
                        var statusTemp = '';
                        preElem.querySelectorAll('span').forEach(function(span) {
                            const statusMatch = span.className.match(/status_abbr_(\w+)/);
                            if (statusMatch) {
                                const status = statusMatch[1];
                                //console.log('[EasyPTRE] [GALAXY] [' + galaxy + ':' + system + ':' + pos + '] status: "' + status + '"');
                                if (status === 'inactive') {
                                    statusTemp += 'i';
                                }
                                if (status === 'longinactive') {
                                    statusTemp += 'I';
                                }
                                if (status === 'vacation') {
                                    statusTemp += 'v';
                                }
                                if (status === 'admin') {
                                    statusTemp += 'a';
                                }
                            }
                        });
                        if (statusTemp !== '') {
                            //console.log('[EasyPTRE] [GALAXY] [' + galaxy + ':' + system + ':' + pos + '] Status: ' + statusTemp);
                            additionnalSSInfos[pos].playerStatus = statusTemp;
                        }
                    }
                    // Player ID
                    const rel = playerSpan.getAttribute('rel');
                    newSystemToStore[pos].playerId = Number(rel.replace(/\D/g, ''));
                    // Player rank: -1 if unknown (no rank link: admin, banned...): PTRE then uses the last ranks snapshot
                    const playerRank = Number(document.getElementById(playerSpan.getAttribute('rel'))?.querySelector('li.rank a')?.textContent);
                    additionnalSSInfos[pos].playerRank = playerRank > 0 ? playerRank : -1;
                    // Player name
                    const playerSpanName = row.querySelector('.galaxyCell .playerName.tooltipRel');
                    if (playerSpanName) {
                        additionnalSSInfos[pos].playerName = playerSpanName.childNodes[0].textContent.trim();
                    }
                } else if (cellPlayerName.querySelector('.ownPlayerRow')) {
                    // This is OUR row. No playerID is provided, we replace it.
                    newSystemToStore[pos].playerId = Number(currentPlayerID);
                    additionnalSSInfos[pos].playerName = currentPlayerName;
                    // TODO: add own rank
                }
            }

            // Check if an event already exists for this position
            // We are comparing to already saved events from PTRE DB (saved in local)
            const galaEventDetected = galaEventsList.includes(galaxy+":"+system+":"+pos);

            // Display button only if settings allow it
            if (ptreDisplayGalaPopup === true) {
                // We add the button for every player OR for empty position with an event
                if (newSystemToStore[pos].playerId > -1 || galaEventDetected === true) {
                    var btn = document.createElement("span");
                    btn.dataset.galaxy = galaxy;
                    btn.dataset.system = system;
                    btn.dataset.pos = pos;
                    btn.dataset.playerId = newSystemToStore[pos].playerId;
                    btn.dataset.playerName = additionnalSSInfos[pos].playerName;
                    btn.className = 'ptreGalaxyActionBtn';
                    btn.style.border = getGalaxyPosBorderStyle(newSystemToStore[pos].playerId, galaEventDetected, highlightedPlayersList, currentTime);
                    // Display button
                    btn.innerHTML = '<a class="tooltip" title="PTRE actions"><img id="ptreActionPos-' + galaxy + ":" + system + ":" + pos + '" style="cursor:pointer;" class="mouseSwitch" src="' + imgPTREOK + '" height="' + imgSize + 'px" width="' + imgSize + 'px"></a>';
                    cellPlayerName.appendChild(btn);
                    // Add action
                    btn.addEventListener('click', function (event) {
                        event.stopPropagation();
                        openPTREGalaxyActions(this.dataset.galaxy, this.dataset.system, this.dataset.pos, this.dataset.playerId, this.dataset.playerName);
                    });
                }
            }

            // Get activities infos
            if (ptrePushActivities === true && ptreStoredTK != '') {
                if (newSystemToStore[pos].playerId > 0) {
                    if ( (highlightedPlayersList[newSystemToStore[pos].playerId] && highlightedPlayersList[newSystemToStore[pos].playerId]["status"] == "hot") || mergedTargetsList.includes(newSystemToStore[pos].playerId) ) {
                        activitiesToSend++;
                        // Init structure
                        const coord = galaxy+":"+system+":"+pos;
                        activitiesInfos[coord] = {teamkey : ptreStoredTK,
                                                galaxy: Number(galaxy),
                                                system: Number(system),
                                                position: pos,
                                                player_id: newSystemToStore[pos].playerId,
                                                activity: '60',
                                                cdr_total_size: -1,
                                                main: false,//TODO: useless
                                                moon: {activity: "60"}};
                        // Get planet activity
                        const actiElemPlanet = row.querySelector('[data-planet-id] .activity');
                        if (actiElemPlanet) {
                            if (actiElemPlanet.classList.contains('minute15')) {
                                activitiesInfos[coord].activity = '*';
                            } else if (actiElemPlanet.classList.contains('showMinutes')) {
                                const actiTimerPlanet = actiElemPlanet.textContent.trim();
                                activitiesInfos[coord].activity = actiTimerPlanet;
                            }
                        }
                        // Get moon activity
                        const actiElemMoon = row.querySelector('[data-moon-id] .activity');
                        if (actiElemMoon) {
                            if (actiElemMoon.classList.contains('minute15')) {
                                activitiesInfos[coord].moon.activity = '*';
                            } else if (actiElemMoon.classList.contains('showMinutes')) {
                                const actiTimerMoon = actiElemMoon.textContent.trim();
                                activitiesInfos[coord].moon.activity = actiTimerMoon;
                            }
                        }
                        // Get debris
                        let debris = 0;
                        const debrisElements = row.querySelectorAll('#debris' + pos + ' .ListLinks .debris-content');
                        debrisElements.forEach((element, index) => {
                            let splitted = element.textContent.split(':');
                            let cdr = splitted[1].trim();
                            cdr = Number(cdr.replace(/[.,]/g, ''));
                            debris = debris + cdr;
                            //consoleDebug("Elem "+ index + ": " + cdr + " => " + debris);
                        });
                        activitiesInfos[coord].cdr_total_size = debris;
                        //console.log(activitiesInfos[pos]);
                    }
                }
            }
        } else {
            consoleDebug("[GALAXY] No galaxy row " + pos);
        }
    }

    // Wait for new SS change
    waitForNextGalaxyChangeTrigger();

    // Manage activities only if configured
    if (ptrePushActivities === true && activitiesToSend > 0) {
        processPlayerActivities(galaxy, system, activitiesInfos);
    }

    // Manage Galaxy updates only if configured
    if (ptreSendGalaEvents === true) {
        processGalaxyUpdates(galaxy, system, newSystemToStore, additionnalSSInfos);
    }

    const end = performance.now();
    const duration = end - start;
    consoleDebug("[GALAXY] Galaxy improvement duration: " + duration.toFixed(1) + " ms");
}

// Check if EasyPTRE needs to be updated
function updateLastAvailableVersion(force = false) {
    // Only check once a while

    var lastCheckTime = GM_getValue(ptreLastAvailableVersionRefresh, 0);
    const currentUnixTS = getCurrentUnixTS();

    if (force === true || currentUnixTS > lastCheckTime + ptreVersionCheckTimeout) {
        consoleDebug("[OPENJS] Checking last version available");
        GM_xmlhttpRequest({
            method:'GET',
            url:urlToScriptMetaInfos,
            nocache:true,
            onload:result => {
                //consoleDebug(result.responseText);
                if (result.status == 200) {
                    const versionMatch = result.responseText.match(/@version\s+(\S+)/);
                    if (!versionMatch) {
                        displayUpdateVersionMessage('<span class="ptreError">Cant read last version</span>');
                        consoleDebug('[OPENJS] Cant find @version in meta file');
                        return;
                    }
                    const availableVersion = versionMatch[1];
                    consoleDebug("[OPENJS] Current version: " + GM_info.script.version);
                    consoleDebug("[OPENJS] Last version: " + availableVersion);
                    GM_setValue(ptreLastAvailableVersion, availableVersion);
                    GM_setValue(ptreLastAvailableVersionRefresh, currentUnixTS);
                    if (isNewerVersion(availableVersion, GM_info.script.version)) {
                        displayUpdateVersionMessage('<span class="ptreError">New version '+ availableVersion + ' is available. You need to update <a href="https://openuserjs.org/scripts/GeGe_GM/EasyPTRE" target="_blank">EasyPTRE</a> version.</span>');
                        if (document.getElementById('ptreMenuName')) {
                            document.getElementById('ptreMenuName').innerHTML = 'CLICK ME';
                            document.getElementById('ptreMenuName').classList.add('ptreError');
                        }
                        displayPTREPopUpMessage("New EasyPTRE version available. Please update it.", 'warning');
                        consoleDebug('[OPENJS] Version ' + availableVersion + ' is available');
                    } else {
                        displayUpdateVersionMessage('<span class="ptreSuccess">EasyPTRE is up to date</span>');
                    }
                } else {
                    displayUpdateVersionMessage('<span class="ptreError">Error ' + result.status + ' (' + result.statusText + ')</span>');
                    consoleDebug('[OPENJS] Error while checking script version: ' + result.status + ' (' + result.statusText + ')');
                }
            }
        });
    } else {
        var temp = lastCheckTime + ptreVersionCheckTimeout - currentUnixTS;
        //consoleDebug("[OPENJS] Skipping automatic EasyPTRE version check. Next check in " + round(temp, 0) + " seconds (at least)");
    }
}

// Get the content of a system
function fetchSystemV2(galaxy, system) {
    if (!ptreGalaxyCache[galaxy]) {
        ptreGalaxyCache[galaxy] = GM_getValue(ptreGalaxyData+galaxy, {});
    }
    return ptreGalaxyCache[galaxy][String(system)] || null;
}

// Update the content of an entire system
function updateSystemV2(galaxy, system, newSystemData) {
    if (!ptreGalaxyCache[galaxy]) {
        ptreGalaxyCache[galaxy] = GM_getValue(ptreGalaxyData+galaxy, {});
    }
    ptreGalaxyCache[galaxy][String(system)] = newSystemData;
    consoleDebug(`[GALAXY] Updated cache for ${galaxy}:${system}`);
    scheduleGalaxyStorageFlush(galaxy);
}

// Writing an entire galaxy to storage is heavy (up to ~550 KB)
// so writes are grouped: after an idle delay, and when leaving the page
function scheduleGalaxyStorageFlush(galaxy) {
    ptreGalaxyPendingWrites.add(String(galaxy));
    clearTimeout(ptreGalaxyFlushTimer);
    ptreGalaxyFlushTimer = setTimeout(flushGalaxyStorage, ptreGalaxyFlushDelayMiliSec);
}

function flushGalaxyStorage() {
    clearTimeout(ptreGalaxyFlushTimer);
    ptreGalaxyFlushTimer = null;
    if (ptreGalaxyPendingWrites.size === 0) {
        return;
    }
    ptreGalaxyPendingWrites.forEach(function(galaxy) {
        if (ptreGalaxyCache[galaxy]) {
            GM_setValue(ptreGalaxyData+galaxy, ptreGalaxyCache[galaxy]);
        }
    });
    consoleDebug('[GALAXY] Storage written for galaxies: ' + Array.from(ptreGalaxyPendingWrites).join(', '));
    ptreGalaxyPendingWrites.clear();
}

// Generate an empty system structure (all 15 positions with no player)
function generateEmptySystem() {
    const system = {};
    for (let pos = 1; pos <= 15; pos++) {
        system[pos] = { playerId: -1, planetId: -1, moonId: -1, ts: -1 };
    }
    return system;
}

/*
Cooldown:
    - 0 => DISABLE
    - >= ptreMinSyncCooldown => ENABLE
Last Update:
    - -1 to not update value (and keep the current one)
    - >=0 to update
*/
function updateLiveCheckConfig(coolddown, last_update = -1) {
    // 0 to disable
    if (Number(coolddown) == 0 || Number(coolddown) >= ptreMinSyncCooldown) {
        setConfig('checkForUpdateCooldown', Number(coolddown));
        consoleDebug('[LIVE] Updated Check Cooldown to ' + coolddown);
    }
    if (Number(last_update) >= 0) {
        setConfig('currentBackendUpdateTS', Number(last_update));
        consoleDebug('[LIVE] Updated Backend TS to ' + last_update);
    }
}

// Ask PTRE if new data are available
function checkForPTREUpdate() {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        const currentTime = getIGCurrentTS();
        if (currentTime > getConfig('lastUpdateCheck') + ptreMinSyncCooldown) {// Safety to avoid spamming
            consoleDebug("[LIVE] Checking for Updates...");
            ptreRequest(urlcheckForPTREUpdate, {params: {
                team_key: TKey,
                current_ts: getConfig('currentBackendUpdateTS'),
                cooldown: getConfig('checkForUpdateCooldown'),
                galaxy_api_update_timestamp: getConfig('galaxyAPIUpdateIGTS')
            }})
                .then(function(reponseDecode) {
                    if (reponseDecode.code == 1) {
                        // Update config (we dont change our current TS)
                        updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, -1);
                        // Is update needed?
                        if (reponseDecode.update == 1) {
                            consoleDebug("[LIVE] Update needed!");
                            displayPTREPopUpMessage("New update available");
                            addToLogs("[LIVE] New update available");
                            setTimeout(() => syncWithPTRE({pull: ptreSyncPullTeamData}), 100);
                        } else {
                            consoleDebug("[LIVE] NO Update needed");
                        }
                    }
                })
                .catch(function() {
                    // Already logged by ptreRequest, next check will retry
                });
            setConfig('lastUpdateCheck', currentTime);
        }
    }
}

// Enable auto-check to PTRE
// This is disabled by default cooldown <= 0
// Use _autoCheckScheduled as Guard flag to avoid multiple concurrent timers
var _autoCheckScheduled = false;

function runAutoCheckForPTREUpdate() {
    _autoCheckScheduled = false;
    const currentTime = getIGCurrentTS();
    const cooldown = Number(getConfig('checkForUpdateCooldown'));
    // If Auto-Check is enabled
    if (cooldown > 0) {
        // Should we check?
        // No check while tab is hidden (next check within 10 sec when tab is displayed again)
        if (!document.hidden && currentTime > (Math.floor(Number(getConfig('lastUpdateCheck')) + cooldown))) {
            consoleDebug("[LIVE] Need to Check For Updates");
            checkForPTREUpdate();
        }
        if (!_autoCheckScheduled) {
            _autoCheckScheduled = true;
            setTimeout(runAutoCheckForPTREUpdate, 10*1000);
        }
    } else {
        consoleDebug("[LIVE] Auto-Check For Updates is DISABLED: nothing to do.");
    }
}

// Should an automatic Global sync start? maxAge: max delay since the last successful Global sync
// A failed Global sync is retried after ptreGlobalSyncRetryDelay (it also fetches Account Info from the game)
function isGlobalSyncDue(maxAge) {
    const currentTime = getIGCurrentTS();
    return getConfig('teamKey') != ''
        && currentTime > getConfig('lastGlobalSync') + maxAge
        && currentTime > getConfig('lastGlobalSyncAttempt') + ptreGlobalSyncRetryDelay;
}

// Sync all data with PTRE, both ways (phalanx, targets, Team data)
async function globalPTRESync(mode = "auto") {
    const startMiliTS = Date.now();
    const currentTime = getIGCurrentTS();

    if (getConfig('teamKey') == '') {
        if (mode == 'manual') {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
        return;
    }
    if (currentTime < getConfig('lastGlobalSyncAttempt') + ptreMinSyncCooldown) {
        consoleDebug("[SYNC] Global sync skipped (" + ptreMinSyncCooldown + "-sec cooldown)");
        updateHtmlById("ptreLastGlobalSyncMessageField", "Global sync skipped (" + ptreMinSyncCooldown + "-sec cooldown)");
        return;
    }
    setConfig('lastGlobalSyncAttempt', currentTime);
    updateHtmlById("ptreLastGlobalSyncMessageField", "Loading...");

    await updateDataFromEmpireMoonPage();

    const reponseDecode = await syncWithPTRE({push: ['phalanx', 'targets'], pull: ptreSyncPullTeamData.concat(['targets']), mode: mode});
    const success = (reponseDecode && reponseDecode.code == 1);
    if (success) {
        setConfig('lastGlobalSync', currentTime);
        updateHtmlById("ptreLastGlobalSyncField", getLastUpdateLabel(currentTime));
    }
    updateHtmlById("ptreLastGlobalSyncMessageField", reponseDecode ? reponseDecode.message_debug : "PTRE not reachable");
    var tempDuration = Date.now() - startMiliTS;
    addToLogs("[SYNC] Global Sync " + (success ? "done" : "failed") + " (Mode: " + mode + ". Duration: " + round(tempDuration) + " ms)");
}

// ****************************************
// MINI FUNCTIONS
// ****************************************

// Check TeamKey format
function isValidTeamKey(tk) {
    return tk.replace(/-/g, "").length == 18 && tk.substr(0, 2) == "TM";
}

// Detects if AGR is enabled
function isAGREnabled() {
    if (document.getElementById('ago_panel_Player')) {
        return true;
    }
    return false;
}

function isOGLEnabled() {
    if (document.querySelector('body.oglight')) {
        return true;
    }
    return false;
}

function isOGIEnabled() {
    // data-ogi-callback-event-token is set on <html> as soon as OGI starts (.ogl-harvestOptions comes much later)
    if (document.documentElement.dataset.ogiCallbackEventToken || document.getElementsByClassName('ogl-harvestOptions').length != 0) {
        return true;
    }
    return false;
}

function getDetectedTools() {
    const detectedTools = [];
    if (isAGREnabled()) {
        detectedTools.push("AGR");
    }
    if (isOGLEnabled()) {
        detectedTools.push("OGL");
    }
    if (isOGIEnabled()) {
        detectedTools.push("OGI");
    }
    return detectedTools;
}

// Detects if OGL is enabled
function isOGLorOGIEnabled() {
    if (isOGLEnabled() || isOGIEnabled()) {
        return true;
    }
    return false;
}

// Convert planets activities to OGL - PTRE format
function convertActivityToOGLFormat(showActivity, idleTime) {
    if (showActivity == '15') {
        return '*';
    } else if (showActivity == '60') {
        return idleTime;
    } else if (!showActivity) {
        return '60';
    }
    return '60';
}

function buildPTRELinkToPlayer(playerID) {
    return 'https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&player_id=' + playerID;
}

function buildPTRELinkToAdvancedActivityTable(playerID) {
    return 'https://ptre.chez.gg/advanced_activity_table.php?country=' + country + '&univers=' + universe + '&player_id=' + playerID;
}

function buildLinkToGalaxy(galaxy, system, position) {
    return '<a href="https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=galaxy&galaxy='+galaxy+'&system='+system+'&position='+position+'">['+galaxy+':'+system+':'+position+']</a>';
}

function buildLinkToMoonBuilding(moonID) {
    return '<a href="https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=facilities&cp='+moonID+'">Visit another Moon buildings</a>';
}

function consoleDebug(message) {
    if (ptreEnableConsoleDebugValue === true) {
        console.log('[EasyPTRE] ' + message);
    }
}

function round(x, y) {
    return Number.parseFloat(x).toFixed(y);
}

function setNumber(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function getLastUpdateLabel(ts) {
    var temp = "";
    const currentTime = getIGCurrentTS();

    if (ts == 0) {
        return '<span class="ptreError">never updated</span>';
    } else if (currentTime >= ts) {
        var nb_min = (currentTime - ts) / 60;
        if (nb_min <= 1) {
            temp = '<span class="ptreSuccess">updated now</span>';
        } else if (nb_min < 60) {
            temp = '<span class="ptreSuccess">updated ' + round(nb_min, 0) + ' mins ago</span>';
        } else if (nb_min < 24*60) {
            var nb_h = (currentTime - ts) / 3600;
            temp = '<span class="ptreWarning">updated ' + round(nb_h, 0) + ' hours ago</span>';
        } else {
            temp = '<span class="ptreError">updated ' + round(nb_min/(24*60), 1) + ' days ago</span>';
        }
        return temp;
    } else {
        let inSec = ts - currentTime;
        return "In " + inSec + " secs";
    }
    return temp;
}

function getUnixTSLabel(ts) {
    var temp = "";
    const currentUnixTS = getCurrentUnixTS();

    if (ts == 0) {
        return '<span class="ptreError">???</span>';
    } else if (currentUnixTS >= ts) {
        var nb_min = (currentUnixTS - ts) / 60;
        if (nb_min <= 1) {
            temp = '<span class="ptreSuccess">now</span>';
        } else if (nb_min < 60) {
            temp = '<span class="ptreSuccess">' + round(nb_min, 0) + ' mins ago</span>';
        } else if (nb_min < 24*60) {
            var nb_h = (currentUnixTS - ts) / 3600;
            temp = '<span class="ptreWarning">' + round(nb_h, 0) + ' hours ago</span>';
        } else {
            temp = '<span class="ptreError">' + round(nb_min/(24*60), 1) + ' days ago</span>';
        }
        return temp;
    } else {
        let inSec = ts - currentUnixTS;
        return "In " + inSec + " secs";
    }
    return temp;
}

// Decode a base64 string containing UTF-8 bytes (atob alone breaks non-ASCII chars)
function decodeBase64UTF8(base64) {
    return new TextDecoder().decode(Uint8Array.from(atob(base64), c => c.charCodeAt(0)));
}

// Returns true if version "candidate" is strictly newer than "current" (format: X.Y.Z)
function isNewerVersion(candidate, current) {
    const a = String(candidate).split('.').map(n => parseInt(n, 10) || 0);
    const b = String(current).split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const diff = (a[i] || 0) - (b[i] || 0);
        if (diff !== 0) {
            return diff > 0;
        }
    }
    return false;
}

function updateHtmlById(id, html) {
    const element = document.getElementById(id);
    if (element) {
        element.innerHTML = html;
    }
}

// Calling serverTime.getTime() multtiple times is buggy.
// We call it one time at script start
// Then we manage current time via client time increase
function getIGCurrentTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return Math.floor((ptrePageLoadServerMiliTS + elapsed) / 1000);
}

function getIGCurrentMiliTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return ptrePageLoadServerMiliTS + elapsed;
}

function generateEPID() {
    const chars = '0123456789abcdefghijklmnopqrstuv';
    let id = '';
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        crypto.getRandomValues(new Uint8Array(26)).forEach(b => { id += chars[b & 31]; });
    } else {
        for (let i = 0; i < 26; i++) {
            id += chars[Math.floor(Math.random() * 32)];
        }
    }
    return 'ep-' + id;
}

function getCurrentUnixTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return Math.floor(ptrePageLoadUnixTS + elapsed / 1000);
}

function convertUnixTSToIGTS(unixTS) {
    return unixTS - ptreTimezoneDiffSec;
}

function convertIGTSToUnixTS(igTS) {
    return igTS + ptreTimezoneDiffSec;
}

// ****************************************
// NOTIFICATIONS FUNCTIONS
// ****************************************

// Displays a notification (toast) on the bottom-right corner
// type: 'info' (default) | 'success' | 'warning' | 'error'
// Each toast is removed after a delay (paused while hovered), or with its close button
function displayPTREPopUpMessage(message, type = 'info') {
    const icons = {info: '&#8505;', success: '&#10004;', warning: '&#9888;', error: '&#10006;'};
    if (!icons[type]) {
        type = 'info';
    }
    let container = document.getElementById('ptreToasts');
    if (!container) {
        container = document.createElement('div');
        container.id = 'ptreToasts';
        document.body.appendChild(container);
    }
    // Too many toasts: remove the oldest ones
    while (container.children.length >= ptreMaxToasts) {
        container.firstElementChild.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'ptreToast ptreToast-' + type;
    toast.innerHTML = '<span class="ptreToastIcon">' + icons[type] + '</span>'
        + '<div class="ptreToastBody"><span class="ptreNotificationTitle">PTRE: </span>' + message + '</div>'
        + '<span class="ptreToastClose" title="Close">&#10005;</span>';
    container.appendChild(toast);

    let timer = null;
    const removeToast = function() {
        clearTimeout(timer);
        toast.classList.add('ptreToastOut');
        setTimeout(function() {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        }, 200);
    };
    const startTimer = function() {
        timer = setTimeout(removeToast, (type === 'error' || type === 'warning') ? ptreErrorMessageDisplayTime : ptreMessageDisplayTime);
    };
    toast.addEventListener('mouseenter', function() {
        clearTimeout(timer);
    });
    toast.addEventListener('mouseleave', startTimer);
    toast.querySelector('.ptreToastClose').addEventListener('click', removeToast);
    startTimer();
}

// Display message under galaxy view
function displayGalaxyMiniMessage(message) {
    if (document.getElementById("fleetstatusrow")) {
        document.getElementById("fleetstatusrow").innerHTML = '<div class="success">PTRE: ' + message + '</div>';
    } else {
        console.log("[EasyPTRE] Error. Cant display: " + message);
    }
}

function cleanGalaxyMiniMessage() {
    updateHtmlById("fleetstatusrow", '');
}

// ****************************************
// RUNNING ON WEBSITE
// ****************************************

// Convert IG API 2 JSON to Prefill format
// mode can be "prefill" or "tab"
function parsePlayerResearchs(json, mode) {
    const obj = JSON.parse(json);
    const characterClassId = obj.characterClassId;
    const allianceClassId = obj.allianceClassId;
    let out = {};

    if (mode == "tab") {
        // Character class label (mirrors PHP get_class_label)
        var charClassHTML = 'No class';
        if (characterClassId === 1) charClassHTML = '<img src="/img/ogame/collector.png" width="15px"> <span class="collector">Collector</span>';
        else if (characterClassId === 2) charClassHTML = '<img src="/img/ogame/general.png" width="15px"> <span class="general">General</span>';
        else if (characterClassId === 3) charClassHTML = '<img src="/img/ogame/discoverer.png" width="15px"> <span class="discoverer">Discoverer</span>';

        // Alliance class label (1 Warriors / 2 Traders / 3 Researchers)
        var allianceClassHTML = 'No alliance class';
        if (allianceClassId === 1) allianceClassHTML = '<img src="/img/ogame/warriors.png" width="15px"> <span class="warriors">Warriors</span>';
        else if (allianceClassId === 2) allianceClassHTML = '<img src="/img/ogame/traders.png" width="15px"> <span class="traders">Traders</span>';
        else if (allianceClassId === 3) allianceClassHTML = '<img src="/img/ogame/class-researchers.png" width="15px"> <span class="researchers">Researchers</span>';

        var str = '<h4>Class</h4>' + charClassHTML + ' &nbsp;|&nbsp; Alliance: ' + allianceClassHTML;

        // Basic researches (icon + level)
        str += '<h4>Researches</h4><div>';
        for (const rkey in obj.researches) {
            str += '<span style="display:inline-block; text-align:center; margin:3px 6px;">';
            str += '<img src="/img/ogame/mini/research_' + rkey + '.png"><br>';
            str += '<span class="ptreBold">' + obj.researches[rkey] + '</span>';
            str += '</span>';
        }
        str += '</div>';

        // Ship bonuses (from lifeform researches)
        str += '<h4>Ship bonuses</h4>';
        str += '<table width="60%" border="1"><tr><td style="padding: 5px" align="center">Ships</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/speed.png" width="30px"><br>Speed</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/armor.png" width="30px"><br>Armor</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/shield.png" width="30px"><br>Shield</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/weapon.png" width="30px"><br>Weapon</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/cargo.png" width="30px"><br>Cargo</td>';
        str+='<td style="padding: 5px" align="center"><br>Fuel</td></tr>';
    } else {
        out["0"] = {
            "class": characterClassId,
            "playerClass": characterClassId,
            "allianceClass": allianceClassId,
            "research": {},
            "lifeformBonuses": {
                "BaseStatsBooster": {},
                "CharacterClassBooster": {}
            }
        };
        for (const key in obj.researches) {
            out["0"]["research"][key] = JSON.parse('{"level":'+obj.researches[key]+'}');
        }
    }

    for (const key in obj.ships) {
        if (mode == "tab") {
            var type = 'ship';
            if (key > 400) {
                type = 'def';
            }
            str+= '<tr><td align="center"><img src="/img/ogame/mini/'+type+'_'+key+'.png"></td>';
            var temp = '-'; if (obj.ships[key].speed > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].speed*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].armor > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].armor*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].shield > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].shield*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].weapon > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].weapon*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].cargo > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].cargo*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].fuel > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].fuel*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td></tr>';
        } else {
            out["0"]["lifeformBonuses"]["BaseStatsBooster"][key] = {
                "armor": obj.ships[key].armor,
                "shield": obj.ships[key].shield,
                "weapon": obj.ships[key].weapon,
                "cargo": obj.ships[key].cargo,
                "speed": obj.ships[key].speed,
                "fuel": obj.ships[key].fuel
            };
        }
    }

    if (mode == "tab") {
        str+= '</table>';
        return str;
    }

    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["1"] = obj.bonuses.characterClassBooster["1"];
    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["2"] = obj.bonuses.characterClassBooster["2"];
    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["3"] = obj.bonuses.characterClassBooster["3"];

    // Hook for simulator
    let ARR_ATT = [];
    ARR_ATT.push(out["0"]);
    const jsonOut = JSON.stringify({ "0": ARR_ATT });

    return btoa(jsonOut);
}

// ****************************************
// MAINTENANCE
// ****************************************

// ----------------------------------------
// Per-universe configuration (see ptreConfigSchema in 01-init.js)
// ----------------------------------------

function getConfigField(name) {
    const field = ptreConfigFields[name];
    if (!field) {
        throw new Error('[EasyPTRE] Unknown config field: ' + name);
    }
    return field;
}

// Returns the value converted to the field type (numbers are clamped), or undefined if it is not valid
// Also converts values stored before Config v2 (booleans were stored as 'true' / 'false' strings)
function sanitizeConfigValue(field, value) {
    if (value === undefined || value === null) {
        return undefined;
    }
    if (field.type === 'bool') {
        if (typeof value === 'boolean') {
            return value;
        }
        if (value === 'true' || value === 'false') {
            return value === 'true';
        }
        return undefined;
    }
    if (field.type === 'number') {
        if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
            return undefined;
        }
        let num = Number(value);
        if (!Number.isFinite(num)) {
            return undefined;
        }
        if (field.min !== undefined) {
            num = Math.max(field.min, num);
        }
        if (field.max !== undefined) {
            num = Math.min(field.max, num);
        }
        return num;
    }
    if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
    }
    return undefined;
}

// Keeps only known fields with a valid value
function sanitizeConfig(config) {
    const out = {};
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
        return out;
    }
    ptreConfigSchema.forEach(function(field) {
        if (Object.prototype.hasOwnProperty.call(config, field.name)) {
            const value = sanitizeConfigValue(field, config[field.name]);
            if (value !== undefined) {
                out[field.name] = value;
            }
        }
    });
    return out;
}

function readStoredConfig(configKey = ptreConfig) {
    const config = GM_getValue(configKey, {});
    return (config && typeof config === 'object' && !Array.isArray(config)) ? config : {};
}

// Current universe value, or the field default value if it is not stored
function getConfig(name) {
    const field = getConfigField(name);
    const config = readStoredConfig();
    return Object.prototype.hasOwnProperty.call(config, name) ? config[name] : field.default;
}

function setConfig(name, value) {
    setConfigs({[name]: value});
}

// Writes several values in a single storage write (nothing is written if no value changed)
// Stored config is read just before writing, to keep values written by other tabs
// Fields removed from ptreConfigSchema are deleted at the same time
function setConfigs(values) {
    const config = readStoredConfig();
    let changed = false;
    Object.keys(config).forEach(function(name) {
        if (!ptreConfigFields[name]) {
            delete config[name];
            changed = true;
        }
    });
    Object.keys(values).forEach(function(name) {
        const value = sanitizeConfigValue(getConfigField(name), values[name]);
        if (value === undefined) {
            console.log('[EasyPTRE] [CONFIG] Invalid value ignored for ' + name + ': ' + values[name]);
            return;
        }
        if (config[name] !== value) {
            config[name] = value;
            changed = true;
        }
    });
    if (changed) {
        GM_setValue(ptreConfig, config);
    }
}

// ----------------------------------------
// Per-universe account data (see ptreAccountDataDefaults in 01-init.js)
// ----------------------------------------

function getAccountData(name) {
    const data = GM_getValue(ptreAccountData, {});
    return name in data ? data[name] : ptreAccountDataDefaults[name];
}

// Stored data is read just before writing, to keep values written by other tabs
function setAccountData(values) {
    GM_setValue(ptreAccountData, Object.assign(GM_getValue(ptreAccountData, {}), values));
}

// Keys used before Config v2 (and keys of removed features) that exist for a universe
function getLegacyConfigKeys(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    return ptreConfigSchema.map(field => field.legacy).filter(Boolean).concat(ptreObsoletePerUniKeySuffixes)
        .map(suffix => prefix + suffix)
        .filter(key => existingKeys.has(key));
}

// Builds a Config v2 object from the keys used before Config v2 (nothing is written)
function readLegacyConfig(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    const config = {};
    ptreConfigSchema.forEach(function(field) {
        // Field added after Config v2: nothing to migrate
        if (!field.legacy) {
            return;
        }
        const key = prefix + field.legacy;
        if (existingKeys.has(key)) {
            const value = sanitizeConfigValue(field, GM_getValue(key));
            if (value !== undefined) {
                config[field.name] = value;
            }
        }
    });
    return config;
}

// Config of any universe (prefix: "ptre-<country>-<universe>-"), even if it is not migrated yet
function getUniverseConfig(prefix, allKeys) {
    const storedConfig = sanitizeConfig(readStoredConfig(prefix + ptreConfigKeySuffix));
    if (Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 0)) >= ptreConfigVersionCurrent) {
        return storedConfig;
    }
    return Object.assign(readLegacyConfig(prefix, allKeys), storedConfig);
}

// Team Key of any universe, even if it is not migrated yet
function getUniverseTeamKey(prefix, allKeys) {
    return getUniverseConfig(prefix, allKeys).teamKey || '';
}

// Migrates the current universe config (one key per value) to a single Config object
// Runs once per universe (ConfigVersion), each universe is migrated when it is played
function migrateConfigToV2() {
    if (!/^[a-z]+$/.test(country) || !(Number(universe) > 0)) {
        return;
    }
    if (Number(GM_getValue(ptreConfigVersion, 0)) >= ptreConfigVersionCurrent) {
        return;
    }
    const allKeys = GM_listValues();
    const legacyKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, allKeys);
    // Config may already exist (written by another tab): its values are kept
    const config = Object.assign(readLegacyConfig(ptrePerUniKeysPrefix, allKeys), sanitizeConfig(readStoredConfig()));
    GM_setValue(ptreConfig, config);
    GM_setValue(ptreConfigVersion, ptreConfigVersionCurrent);
    legacyKeys.forEach(key => GM_deleteValue(key));
    ptreObsoleteGlobalKeys.forEach(key => GM_deleteValue(key));
    if (legacyKeys.length > 0) {
        const message = '[CONFIG] Migrated ' + legacyKeys.length + ' keys to Config v' + ptreConfigVersionCurrent;
        if (modeEasyPTRE == "ingame") {
            addToLogs(message);
        } else {
            console.log('[EasyPTRE] ' + message);
        }
    }
}

// Removes every field of a universe Config, except the Team Key
// Returns true if the Config was changed
function stripConfigToTeamKey(configKey) {
    const config = readStoredConfig(configKey);
    if (Object.keys(config).every(name => name === 'teamKey')) {
        return false;
    }
    if (config.teamKey) {
        GM_setValue(configKey, {teamKey: config.teamKey});
    } else {
        GM_deleteValue(configKey);
    }
    return true;
}

// ----------------------------------------
// Configuration backup (export / import)
// ----------------------------------------

// uniKeys: array of "<country>-<universe>"
function buildConfigExport(uniKeys) {
    const allKeys = GM_listValues();
    const universes = {};
    uniKeys.forEach(function(uniKey) {
        universes[uniKey] = {configVersion: ptreConfigVersionCurrent, config: getUniverseConfig('ptre-' + uniKey + '-', allKeys)};
    });
    const exportData = {tool: ptreToolName, type: 'config', version: GM_info.script.version, exportDate: new Date().toISOString(), global: {}, universes: universes};
    const panelPosition = GM_getValue(ptreMainPanelPosition, null);
    if (panelPosition) {
        exportData.global.mainPanelPosition = panelPosition;
    }
    return exportData;
}

function downloadJSONFile(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportConfig(uniKeys, fileLabel) {
    downloadJSONFile('easyptre-config-' + fileLabel + '-' + new Date().toISOString().slice(0, 10) + '.json', buildConfigExport(uniKeys));
    addToLogs('[CONFIG] Exported config (' + uniKeys.join(', ') + ')');
}

// Parses an export file content: returns {version, exportDate, universes: {uniKey: config}, global}
// Throws an Error with a user message if the file is not valid
function parseConfigImport(text) {
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error('Invalid file: this is not a JSON file.');
    }
    if (!data || data.tool !== ptreToolName || data.type !== 'config' || !data.universes || typeof data.universes !== 'object') {
        throw new Error('Invalid file: this is not an EasyPTRE configuration export.');
    }
    const universes = {};
    Object.keys(data.universes).forEach(function(uniKey) {
        const entry = data.universes[uniKey];
        if (/^[a-z]+-\d+$/.test(uniKey) && entry && typeof entry === 'object') {
            universes[uniKey] = sanitizeConfig(entry.config);
        }
    });
    if (Object.keys(universes).length === 0) {
        throw new Error('Invalid file: no universe configuration found.');
    }
    const global = {};
    const panelPosition = data.global ? data.global.mainPanelPosition : null;
    if (panelPosition && Number.isFinite(panelPosition.left) && Number.isFinite(panelPosition.top)) {
        global.mainPanelPosition = {left: panelPosition.left, top: panelPosition.top};
    }
    return {version: String(data.version || '?'), exportDate: String(data.exportDate || '?'), universes: universes, global: global};
}

// Replaces a universe Config (fields missing from the imported config get their default value)
function importUniverseConfig(uniKey, config) {
    const prefix = 'ptre-' + uniKey + '-';
    GM_setValue(prefix + ptreConfigKeySuffix, sanitizeConfig(config));
    GM_setValue(prefix + ptreConfigVersionKeySuffix, ptreConfigVersionCurrent);
    // Universe not migrated yet: its old keys would never be migrated
    getLegacyConfigKeys(prefix, GM_listValues()).forEach(key => GM_deleteValue(key));
    if (prefix === ptrePerUniKeysPrefix) {
        ptreEnableConsoleDebugValue = getConfig('enableConsoleDebug');
    }
}

function addToLogs(message) {
    const currentUnixTS = getCurrentUnixTS();
    console.log('[EasyPTRE] ' + message);
    var logsJSON = GM_getValue(ptreLogsList, '');
    var logsList = [];
    if (logsJSON != '') {
        logsList = JSON.parse(logsJSON);
    }
    var newLog = {ts: currentUnixTS, uni: country + "-" + universe, log: message};
    logsList.push(newLog);
    // Keep only the most recent logs
    if (logsList.length > ptreLogsMaxEntries) {
        logsList.splice(0, logsList.length - ptreLogsMaxEntries);
    }

    logsJSON = JSON.stringify(logsList);
    GM_setValue(ptreLogsList, logsJSON);
}

// Clean universe logs
function cleanCurrentUniverseLogs() {
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var logsList = JSON.parse(logsJSON);
        logsList = logsList.filter(function(item) { return item.uni !== country + "-" + universe; });
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
        addToLogs('[PURGE] Cleaned logs for ' + country + '-' + universe);
    }
}

// Exports the logs of every universes, with each universe GC state (no config value, no Team Key)
function exportLogs() {
    const logsJSON = GM_getValue(ptreLogsList, '');
    const logsList = logsJSON != '' ? JSON.parse(logsJSON) : [];
    logsList.sort((a, b) => b.ts - a.ts);
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+-\d+)-(.+)$/);
        if (match) {
            if (!universes[match[1]]) {
                const prefix = 'ptre-' + match[1] + '-';
                universes[match[1]] = {
                    keys: 0,
                    lastGarbageCollection: Number(GM_getValue(prefix + ptreLastGarbageCollectionKeySuffix, 0)),
                    inactivitySince: Number(GM_getValue(prefix + ptreInactivitySinceKeySuffix, 0)),
                    configVersion: Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 1)),
                };
            }
            universes[match[1]].keys++;
        }
    });
    const exportData = {tool: ptreToolName, type: 'logs', version: GM_info.script.version, exportDate: new Date().toISOString(),
        currentUniverse: country + '-' + universe, currentUnixTS: getCurrentUnixTS(), universes: universes, logs: logsList};
    downloadJSONFile('easyptre-logs-' + new Date().toISOString().slice(0, 10) + '.json', exportData);
}

// Garbage collection function
// Runs at most once a day per played universe (see ptreGarbageCollectionTimeout)
// In order to avoid storage being too large for nothing
function runGarbageCollection() {
    console.log("[EasyPTRE] [GC] Running Garbage Collector...");
    // GC reads galaxy storage: write pending changes first
    flushGalaxyStorage();
    const currentTime = getIGCurrentTS();
    const currentUnixTS = getCurrentUnixTS();

    // ----------------------------------------
    // Logs (all universes): remove logs older than retention
    // ----------------------------------------
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var minTs = currentUnixTS - ptreLogsRetentionDuration;
        var logsList = [];
        logsList = JSON.parse(logsJSON);
        logsList.splice(0, logsList.length, ...logsList.filter(item => item.ts >= minTs));
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
    }

    // ----------------------------------------
    // Config (current universe): old keys written after the Config v2 migration
    // (by a tab still running an older EasyPTRE version) are useless
    // ----------------------------------------
    const leftoverConfigKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, GM_listValues());
    if (leftoverConfigKeys.length > 0) {
        leftoverConfigKeys.forEach(key => GM_deleteValue(key));
        addToLogs("[GC] Removed " + leftoverConfigKeys.length + " old config keys");
    }

    // ----------------------------------------
    // Galaxy storage (current universe): delete positions older than retention
    // Will make more requests to PTRE when going to newly empty systems, but it's fine
    // ----------------------------------------
    const limitTS = currentTime - ptreGalaxyStorageRetention*24*60*60;
    var removedCount = 0;
    for(var gala = 1; gala <= 15 ; gala++) {
        const galaxyData = GM_getValue(ptreGalaxyData+gala, '');
        if (galaxyData != '') {
            for (const systemKey of Object.keys(galaxyData)) {
                const system = galaxyData[systemKey];
                for (const posKey of Object.keys(system)) {
                    const pos = system[posKey];
                    if (pos.ts < limitTS) {
                        delete system[posKey];
                        removedCount++;
                    }
                }
                if (Object.keys(system).length === 0) {
                    delete galaxyData[systemKey];
                }
            }
            GM_setValue(ptreGalaxyData+gala, galaxyData);
            ptreGalaxyCache[gala] = galaxyData; // Keep in-memory cache in sync after GC
        }
    }
    if (removedCount > 0) {
        addToLogs("[GC] Cleaned " + removedCount + " old positions");
    }

    // ----------------------------------------
    // Other universes: EasyPTRE never runs on a universe that is not played anymore, so it is cleaned from here
    // Reference date = its LastGarbageCollection (real activity), or else its InactivitySince (activity unknown)
    // - no reference date: InactivitySince is created now, nothing is deleted
    // - inactive >= ptreGalaxyStorageRetention days: galaxy data is deleted (all positions are expired anyway)
    // - inactive >= ptreInactiveUniverseFullPurgeDays days: every key is deleted, except the Team Key and both dates
    //   (Team Key is in Config, or in the old TK key if the universe is not migrated yet)
    // Only Unix TS are compared here (IG TS of another universe are not usable)
    // ----------------------------------------
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+)-(\d+)-(.+)$/);
        if (!match || (match[1] === country && match[2] === String(universe))) {
            return;
        }
        const uniKey = match[1] + '-' + match[2];
        if (!universes[uniKey]) {
            universes[uniKey] = {prefix: 'ptre-' + uniKey + '-', keys: []};
        }
        universes[uniKey].keys.push(key);
    });
    Object.keys(universes).forEach(function(uniKey) {
        const uni = universes[uniKey];
        const lastGCKey = uni.prefix + ptreLastGarbageCollectionKeySuffix;
        const inactivitySinceKey = uni.prefix + ptreInactivitySinceKeySuffix;
        const referenceTS = Number(GM_getValue(lastGCKey, 0)) || Number(GM_getValue(inactivitySinceKey, 0));
        if (referenceTS <= 0) {
            GM_setValue(inactivitySinceKey, currentUnixTS);
            consoleDebug('[GC] ' + uniKey + ': activity unknown, tracked from now');
            return;
        }
        const inactiveDays = Math.floor((currentUnixTS - referenceTS) / (24*60*60));
        let keysToDelete = [];
        let label = '';
        let configStripped = false;
        if (inactiveDays >= ptreInactiveUniverseFullPurgeDays) {
            const keptKeys = [uni.prefix + 'TK', lastGCKey, inactivitySinceKey, uni.prefix + ptreConfigKeySuffix, uni.prefix + ptreConfigVersionKeySuffix];
            keysToDelete = uni.keys.filter(k => !keptKeys.includes(k));
            configStripped = stripConfigToTeamKey(uni.prefix + ptreConfigKeySuffix);
            label = 'keys (all except TK)';
        } else if (inactiveDays >= ptreGalaxyStorageRetention) {
            keysToDelete = uni.keys.filter(k => k.startsWith(uni.prefix + 'GalaxyDataG'));
            label = 'galaxy keys';
        }
        if (keysToDelete.length > 0 || configStripped) {
            keysToDelete.forEach(k => GM_deleteValue(k));
            addToLogs('[GC] ' + uniKey + ' inactive for ' + inactiveDays + ' days: removed ' + keysToDelete.length + ' ' + label + (configStripped ? ', config reset' : ''));
        }
    });

    // ----------------------------------------
    // Current universe activity: real activity date is now known
    // ----------------------------------------
    GM_deleteValue(ptreInactivitySince);
    GM_setValue(ptreLastGarbageCollection, currentUnixTS);
}

function validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys) {
    ptreCurrentView = () => validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys);
    setupMainBox('Delete keys for ' + targetCountry + '-' + targetUniverse + '?', 'TMKeys');
    const prefix = 'ptre-' + targetCountry + '-' + targetUniverse + '-';
    const tkKey = prefix + 'TK'; // Universe not migrated to Config v2 yet
    const configKey = prefix + ptreConfigKeySuffix;
    // Team Key stored in Config: the Config is reset, only the Team Key is kept
    const keepConfigTK = keys.includes(configKey) && (readStoredConfig(configKey).teamKey || '') !== '';
    const isTKPreserved = function() {
        return !document.getElementById('purgeUniKeysWithTK').checked;
    };
    // By default the Team Key is preserved, the checkbox allows to delete everything
    const getKeysToDelete = function() {
        if (!isTKPreserved()) {
            return keys.slice();
        }
        return keys.filter(function(k) { return k !== tkKey && !(keepConfigTK && k === configKey); });
    };

    var content = ptreMessageBlock('error', '<span id="purgeUniKeysSummary"></span>');
    content += '<label><input type="checkbox" id="purgeUniKeysWithTK"> Also delete the Team Key (TK): every key of this universe will be deleted</label><br><br>';
    content += '<div class="ptreSectionActions">' + ptreButton('confirmPurgeUniKeys', 'PURGE, REALLY?') + ptreButton('cancelPurgeUniKeys', 'CANCEL') + '</div>';
    content += ptreSection('Keys to delete', '<ul id="purgeUniKeysList" class="ptreList notranslate"></ul>');

    document.getElementById('ptreMainContent').innerHTML = content;

    const refreshPurgeDetails = function() {
        const keysToDelete = getKeysToDelete();
        var summary = 'This will delete ' + keysToDelete.length + ' key(s) for universe ' + targetCountry + '-' + targetUniverse + '. ';
        summary += isTKPreserved() ? 'The Team Key (TK) will be preserved.' : 'The Team Key (TK) will be DELETED.';
        document.getElementById('purgeUniKeysSummary').textContent = summary;
        var listHtml = keysToDelete.map(k => '<li>' + escapeHTML(k) + '</li>').join('');
        if (isTKPreserved() && keepConfigTK) {
            listHtml += '<li>' + escapeHTML(configKey) + ' (reset: only the Team Key is kept)</li>';
        }
        document.getElementById('purgeUniKeysList').innerHTML = listHtml;
    };
    refreshPurgeDetails();
    document.getElementById('purgeUniKeysWithTK').addEventListener('change', refreshPurgeDetails);

    document.getElementById('confirmPurgeUniKeys').addEventListener('click', function() {
        const keysToDelete = getKeysToDelete();
        const isCurrentUniverse = (targetCountry === country && targetUniverse === universe);
        if (isCurrentUniverse) {
            // Write pending changes first, so nothing is written after the purge
            flushGalaxyStorage();
        }
        keysToDelete.forEach(function(k) {
            GM_deleteValue(k);
        });
        if (isTKPreserved() && keepConfigTK) {
            stripConfigToTeamKey(configKey);
        }
        if (isCurrentUniverse) {
            ptreGalaxyCache = {}; // Clear in-memory cache after purge
        }
        // Purge logs for this universe
        var logsJSON = GM_getValue(ptreLogsList, '');
        if (logsJSON != '') {
            var logsList = JSON.parse(logsJSON);
            var targetUni = targetCountry + '-' + targetUniverse;
            logsList = logsList.filter(function(item) { return item.uni !== targetUni; });
            GM_setValue(ptreLogsList, JSON.stringify(logsList));
        }
        addToLogs('[PURGE] Purged ' + keysToDelete.length + ' keys for ' + targetCountry + '-' + targetUniverse);
        displayTamperMonkeyKeys();
    });

    document.getElementById('cancelPurgeUniKeys').addEventListener('click', function() {
        displayTamperMonkeyKeys();
    });
}

// ****************************************
// HTTP CLIENT (calls to PTRE)
// ****************************************

/*
    Single entry point for every call to PTRE backend.
    Uses GM_xmlhttpRequest (runs in extension context: no CORS, not visible to OGame page scripts).
    Calls to OGame itself (same origin) must keep using fetch().

    url: one of the urlPTRE* endpoints (may already contain query params)
    options:
        method: 'POST' (default) or 'GET'
        params: object of query params to add (values are URL-encoded)
        body:   string (sent as-is) or object (sent as JSON)
        form:   object sent as application/x-www-form-urlencoded (for endpoints reading $_POST)
        timeout: ms (default: ptreHttpTimeoutMiliSec)

    Returns a Promise resolved with the decoded JSON response.
    Rejected with an Error on network error, timeout, HTTP error or invalid JSON.
*/
function ptreRequest(url, options = {}) {
    const method = options.method || 'POST';
    const fullUrl = new URL(url);
    Object.entries(options.params || {}).forEach(([key, value]) => {
        fullUrl.searchParams.set(key, value);
    });

    const headers = {};
    let data;
    if (options.form) {
        headers['Content-Type'] = 'application/x-www-form-urlencoded; charset=UTF-8';
        data = new URLSearchParams(options.form).toString();
    } else if (options.body !== undefined && options.body !== null) {
        if (typeof options.body === 'string') {
            headers['Content-Type'] = 'text/plain; charset=UTF-8';
            data = options.body;
        } else {
            headers['Content-Type'] = 'application/json; charset=UTF-8';
            data = JSON.stringify(options.body);
        }
    }

    const endpoint = fullUrl.pathname.split('/').pop();
    const startMiliTS = performance.now();

    return new Promise(function(resolve, reject) {
        const fail = function(reason) {
            const duration = Math.round(performance.now() - startMiliTS);
            consoleDebug('[HTTP] ' + method + ' ' + endpoint + ' failed after ' + duration + ' ms: ' + reason);
            addToLogs('[HTTP] ' + endpoint + ': ' + reason);
            reject(new Error(reason));
        };

        GM_xmlhttpRequest({
            method: method,
            url: fullUrl.toString(),
            headers: headers,
            data: data,
            timeout: options.timeout || ptreHttpTimeoutMiliSec,
            nocache: true,
            anonymous: true,
            onload: function(response) {
                const duration = Math.round(performance.now() - startMiliTS);
                if (response.status < 200 || response.status >= 300) {
                    fail('HTTP ' + response.status + (response.statusText ? ' (' + response.statusText + ')' : ''));
                    return;
                }
                let json;
                try {
                    json = JSON.parse(response.responseText);
                } catch (e) {
                    consoleDebug('[HTTP] ' + endpoint + ' invalid JSON sample: ' + response.responseText.slice(0, 300));
                    fail('Invalid JSON response (HTTP ' + response.status + ')');
                    return;
                }
                consoleDebug('[HTTP] ' + method + ' ' + endpoint + ' -> ' + response.status + ' in ' + duration + ' ms');
                resolve(json);
            },
            onerror: function() {
                fail('Unable to reach PTRE');
            },
            ontimeout: function() {
                fail('Timeout');
            }
        });
    });
}

// HTML label to display when a PTRE request failed
function getPTRERequestErrorLabel(error) {
    return '<span class="ptreError">PTRE request failed: ' + error.message + '</span>';
}
// ****************************************
// UI HELPERS
// Small HTML builders for EasyPTRE views (styles in 02-styles.js)
// Every content given to these helpers is HTML: escape untrusted text before
// ****************************************

// Cell: HTML string or {html, align: 'left'|'center'|'right', colspan, id, className}
function ptreCell(cell, tag = 'td') {
    if (cell === null || typeof cell !== 'object') {
        cell = {html: cell};
    }
    const classes = [];
    if (cell.align) {
        classes.push('ptreAlign-' + cell.align);
    }
    if (cell.className) {
        classes.push(cell.className);
    }
    let attrs = '';
    if (classes.length > 0) {
        attrs += ' class="' + classes.join(' ') + '"';
    }
    if (cell.colspan) {
        attrs += ' colspan="' + cell.colspan + '"';
    }
    if (cell.id) {
        attrs += ' id="' + cell.id + '"';
    }
    return '<' + tag + attrs + '>' + (cell.html === undefined || cell.html === null ? '' : cell.html) + '</' + tag + '>';
}

/*
    Data table with zebra rows
    rows: array of rows, a row is an array of cells or {cells: [...], id, className}
    options: {header: [cells], id, className, empty: HTML displayed when there is no row}
*/
function ptreTable(rows, options = {}) {
    let html = '<table' + (options.id ? ' id="' + options.id + '"' : '') + ' class="ptreTable' + (options.className ? ' ' + options.className : '') + '">';
    if (options.header) {
        html += '<thead><tr>' + options.header.map(c => ptreCell(c, 'th')).join('') + '</tr></thead>';
    }
    html += '<tbody>';
    if (rows.length === 0 && options.empty) {
        const colspan = options.header ? options.header.length : 1;
        html += '<tr>' + ptreCell({html: options.empty, colspan: colspan, align: 'center'}) + '</tr>';
    }
    rows.forEach(function(row) {
        const cells = Array.isArray(row) ? row : row.cells;
        let attrs = '';
        if (!Array.isArray(row) && row.id) {
            attrs += ' id="' + row.id + '"';
        }
        if (!Array.isArray(row) && row.className) {
            attrs += ' class="' + row.className + '"';
        }
        html += '<tr' + attrs + '>' + cells.map(c => ptreCell(c)).join('') + '</tr>';
    });
    return html + '</tbody></table>';
}

/*
    Label / value table (overview, settings...)
    rows: array of {label, description, value, id} (id is set on the value cell)
*/
function ptreInfoTable(rows) {
    return ptreTable(rows.map(function(row) {
        const label = row.label + (row.description ? '<div class="ptreSmall">' + row.description + '</div>' : '');
        return [label, {html: row.value, align: 'center', id: row.id}];
    }), {className: 'ptreInfoTable'});
}

// Titled block, with optional actions (buttons) on the right of the title
function ptreSection(title, contentHtml, actionsHtml = '') {
    return '<div class="ptreSection"><div class="ptreSectionHeader"><span class="ptreCategoryTitle">' + title + '</span>'
        + (actionsHtml ? '<span class="ptreSectionActions">' + actionsHtml + '</span>' : '') + '</div>'
        + contentHtml + '</div>';
}

// OGame style button (click handler has to be added after rendering)
function ptreButton(id, label, className = '') {
    return '<div id="' + id + '" class="button btn_blue ptreButton' + (className ? ' ' + className : '') + '">' + label + '</div>';
}

function ptreLoading(text = 'Loading...') {
    return '<div class="ptreLoading"><span class="ptreSpinner"></span>' + text + '</div>';
}

// Message block: type is 'success' | 'error' | 'warning' | 'info'
function ptreMessageBlock(type, html) {
    return '<div class="ptreMessageBlock ptreMessageBlock-' + type + '">' + html + '</div>';
}

// Escapes untrusted text before inserting it in HTML
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
}

// OGame tooltips of elements added after the page load: class 'tooltip' (or tooltipLeft / Right / Bottom)
// and content (HTML allowed) in the title attribute, then call this once they are in the page
// container: selector of an element containing them (OGLight also handles them through initTooltips)
function initPTRETooltips(container) {
    if (typeof unsafeWindow.initTooltips === 'function' && typeof unsafeWindow.getTooltipSelector === 'function') {
        unsafeWindow.initTooltips(unsafeWindow.getTooltipSelector(container));
    }
}
// ****************************************
// ORION (page=ingame&component=orion)
// Tabs are loaded with AJAX (orion.fetchTabContent): improvePageOrion() (03-improve-view.js)
// calls improveOrionActiveTab() on each content change, every tab function must be idempotent
// ****************************************

// PTRE infos of anomalies, shared by all tabs for the page lifetime: {"g:s:p": {html, summary}}
const ptreOrionInfos = {};
const ptreOrionPendingCoords = new Set();
let ptreOrionCurrentTab = null;

// Tab name (data-tab of the tabs bar) => container displayed in #orionContent
const ptreOrionTabs = {
    missions: '#orionMission',
    lithiumproduction: '.lithiumProduction',
    scanner: '#scanner',
    controlcenter: '#controlcentercomponent'
};

// Displayed tab, from #orionContent (the tabs bar may change before the content is loaded)
function getOrionActiveTab() {
    const content = document.getElementById('orionContent');
    if (content) {
        const tab = Object.keys(ptreOrionTabs).find(name => content.querySelector(':scope > ' + ptreOrionTabs[name]));
        if (tab) {
            return tab;
        }
    }
    return document.querySelector('#tab-orion li.aktiv a[data-tab]')?.dataset.tab || null;
}

function improveOrionActiveTab() {
    const tab = getOrionActiveTab();
    if (tab !== ptreOrionCurrentTab) {
        consoleDebug("[ORION] Tab displayed: " + tab);
        ptreOrionCurrentTab = tab;
    }
    if (tab === 'missions') {
        improvePageOrionMissions();
    } else if (tab === 'lithiumproduction') {
        improvePageOrionProduction();
    } else if (tab === 'scanner') {
        improvePageOrionScanner();
    }
}

// Countdowns and lithium amount are refreshed every second by the game, and our own elements
// trigger the page observer too: these mutations do not need to improve the tab again
function isOrionContentMutation(mutation) {
    const target = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement;
    if (target && target.closest('.missionCountdown, .orionLithiumAmount, #lithiumAmount')) {
        return false;
    }
    const nodes = [...mutation.addedNodes, ...mutation.removedNodes];
    return !nodes.length || !nodes.every(node => node.nodeType === Node.ELEMENT_NODE && node.matches('.ptreOrionButton, .ptreOrionBox, .ptreOrionTransporters, .ptreOrionDanger, .ptreOrionScannerBar'));
}

// Missions tab: PTRE button on the target coords only (cell with the mission name), not on our origin coords
function improvePageOrionMissions() {
    const links = [];
    document.querySelectorAll('.anomalyMission .routeLabelCell').forEach(cell => {
        const link = cell.querySelector('a.nodeCoords');
        if (link && cell.querySelector('.missionNameCompact')) {
            links.push(link);
        }
    });
    addOrionInfosButtons(links, (link, btn) => {
        btn.width = 20;
        btn.height = 20;
        link.after(btn);
        return true;
    });
    // Danger badge at the end of the mission subtitle (level, type...)
    links.forEach(link => {
        const subtitle = link.closest('.anomalyMission')?.querySelector('.missionDetailsSubtitle');
        if (subtitle) {
            addOrionDangerBadge(link.dataset.ptreOrion, subtitle, null);
        }
    });
    addOrionDeliveryTransporters();
}

// NPC transporters cargo (no bonus) and technology-icon attribute of our transporters
const ptreOrionNpcCargo = {202: 5000, 203: 25000};
const ptreOrionTransporterIcons = {202: 'transportersmall', 203: 'transporterlarge'};

// Delivery missions: our transporters needed to carry the biggest wave cargo, under the possible rewards
// Our cargo capacity is saved by the fleet page: nothing is displayed before a visit on it
// Orion Helper feature (enableOrionHelper setting)
function addOrionDeliveryTransporters() {
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionTransporters').forEach(line => line.remove());
        return;
    }
    const cargo = getAccountData('shipsCargo');
    if (!(cargo[202] > 0) || !(cargo[203] > 0)) {
        return;
    }
    let lineAdded = false;
    document.querySelectorAll('.anomalyMission').forEach(mission => {
        // Mission type from its class (language independent)
        const rewardsList = mission.querySelector('.possibleRewardsList');
        if (!rewardsList || !mission.querySelector('.missionDetailsSubtitle .scannerResultTypeIcon.delivery')) {
            return;
        }
        const waves = Array.from(mission.querySelectorAll('.waveApiButton'), getOrionWave).filter(wave => wave.cargo > 0);
        if (waves.length === 0) {
            return;
        }
        const biggest = waves.reduce((max, wave) => wave.cargo > max.cargo ? wave : max);
        const needed = Object.keys(ptreOrionNpcCargo).map(id => ({id: id, amount: Math.ceil(biggest.cargo / cargo[id])}));
        // Nothing changed: no DOM update (would trigger the page observer again), no new debug logs
        const key = needed.map(ship => ship.amount).join('|');
        let line = rewardsList.querySelector('.ptreOrionTransporters');
        if (line && line.dataset.ptreOrionKey === key) {
            return;
        }
        const missionId = mission.dataset.spaceObjectId;
        // Waves already arrived are not listed by the game anymore
        consoleDebug("[ORION] ===== Delivery " + missionId + " (listed waves: " + waves.map(wave => wave.number).join(', ') + ") =====");
        waves.forEach(wave => {
            consoleDebug("[ORION] Delivery " + missionId + " wave " + wave.number + " (" + wave.state + "): "
                + Object.keys(wave.ships).map(id => wave.ships[id].toLocaleString() + ' ' + (ptreShipNames[id] || id)).join(', ')
                + " -> cargo " + wave.cargo.toLocaleString());
        });
        consoleDebug("[ORION] Delivery " + missionId + ": biggest wave " + biggest.number + " (cargo " + biggest.cargo.toLocaleString() + ") -> "
            + needed.map(ship => ship.amount.toLocaleString() + ' ' + ptreShipNames[ship.id] + ' (' + cargo[ship.id].toLocaleString() + ' each)').join(' or '));

        line?.remove();
        // Full width line (the rewards list wraps), with the framed box centered in it
        line = document.createElement('span');
        line.className = 'ptreOrionTransporters';
        line.dataset.ptreOrionKey = key;
        const box = document.createElement('span');
        box.className = 'ptreOrionTransportersBox tooltip';
        box.title = 'EasyPTRE: transporters needed for the biggest wave (' + biggest.number + ')<br>Wave cargo: ' + biggest.cargo.toLocaleString()
            + needed.map(ship => '<br>' + ptreShipNames[ship.id] + ': ' + ship.amount.toLocaleString() + ' (' + cargo[ship.id].toLocaleString() + ' each)').join('');
        box.innerHTML = '<img src="' + imgPTREOK + '" width="16" height="16">'
            + needed.map(ship => '<technology-icon regular ' + ptreOrionTransporterIcons[ship.id] + ' sq20></technology-icon>'
                + '<span>' + ship.amount.toLocaleString() + '</span>').join('');
        line.appendChild(box);
        line.appendChild(createOrionDisableInfo());
        rewardsList.appendChild(line);
        lineAdded = true;
    });
    if (lineAdded) {
        initPTRETooltips('.ptreOrionTransporters');
    }
}

// NPC wave from the JSON of its API button (ships by id: language independent): {number, state, ships: {id: amount}, cargo}
// Wave state and number from the id of its row ("incoming_<missionId>_w1", "upcoming_<missionId>_w2")
function getOrionWave(apiButton) {
    const wave = {number: '?', state: '?', ships: {}, cargo: 0};
    const row = apiButton.closest('.missionDetailsRow');
    const match = row && row.querySelector('[id*="_w"]')?.id.match(/^(\w+?)_\d+_w(\d+)$/);
    if (match) {
        wave.state = match[1];
        wave.number = match[2];
    }
    const template = document.createElement('template');
    template.innerHTML = apiButton.getAttribute('data-tooltip-title') || apiButton.getAttribute('title') || '';
    try {
        const ships = JSON.parse(template.content.querySelector('input')?.value || '{}').ships || {};
        Object.keys(ships).forEach(id => {
            wave.ships[id] = ships[id].amount;
            wave.cargo += ships[id].amount * (ptreOrionNpcCargo[id] || 0);
        });
    } catch (e) {
        consoleDebug("[ORION] Invalid wave JSON: " + e);
    }
    return wave;
}

// Lithium production tab: account hourly production (total row of the conversions overview) saved on each display
function improvePageOrionProduction() {
    const total = document.querySelector('.spaceObjectLithiumConversionOverviewTableRow.footer .cell.lithium');
    if (!total || total.dataset.ptreOrionSaved) {
        return;
    }
    const text = total.textContent.trim();
    // Full number expected ("2.015.276"), an abbreviated one ("2,01M") would be wrong
    const prod = /^[\d.,\s]+$/.test(text) ? parseOrionNumber(text) : NaN;
    if (isNaN(prod)) {
        consoleDebug("[ORION] Lithium hourly production not found: '" + text + "'");
        return;
    }
    total.dataset.ptreOrionSaved = '1';
    setAccountData({lithiumHourlyProd: prod, lithiumHourlyProdUpdate: getIGCurrentTS()});
    consoleDebug("[ORION] Lithium hourly production saved: " + prod);
}

// Scanner tab: MSU/Li badges, sort bar, and PTRE button on the first galaxy link of each result
function improvePageOrionScanner() {
    improveOrionScannerResults();
    addOrionScannerSortBar();
    sortOrionScannerResults();
    const links = [];
    document.querySelectorAll('.scannerResultRow').forEach(row => {
        const link = row.querySelector('a[href*="component=galaxy"]');
        if (link) {
            links.push(link);
        }
    });
    // Coords cell is too narrow: use the lithium cost cell of the row instead
    addOrionInfosButtons(links, (link, btn) => {
        const lithiumIcon = link.closest('.scannerResultRow').querySelector('lithium-icon');
        if (!lithiumIcon) {
            return false;
        }
        lithiumIcon.closest('.cell').appendChild(btn);
        return true;
    });
    // Danger badge in the card title, before the MSU/Li box (recreated at the end of the title)
    links.forEach(link => {
        const title = link.closest('.scannerResultCard')?.querySelector('.scannerResultTitle');
        if (title) {
            addOrionDangerBadge(link.dataset.ptreOrion, title, title.querySelector(':scope > .ptreOrionBox'));
        }
    });
}

// Anomaly coords from a galaxy link: missions tab links have no position in href, only in text ("9:144:9")
function getOrionLinkCoords(link) {
    const params = new URL(link.href, location.origin).searchParams;
    let galaxy = parseInt(params.get('galaxy'));
    let system = parseInt(params.get('system'));
    let position = parseInt(params.get('position'));
    if (!position) {
        const match = link.textContent.match(/(\d+):(\d+):(\d+)/);
        if (match) {
            galaxy = parseInt(match[1]);
            system = parseInt(match[2]);
            position = parseInt(match[3]);
        }
    }
    if (!galaxy || !system || !position) {
        return null;
    }
    return {galaxy: galaxy, system: system, position: position};
}

// Fetches PTRE infos of new anomaly coords links (once per link), then adds a PTRE button on links with infos
// place(link, btn) inserts the button, it returns false when it can not be done yet (retried on next call)
function addOrionInfosButtons(links, place) {
    const coordsToFetch = [];
    links.forEach(link => {
        if (link.dataset.ptreOrion) {
            return;
        }
        const anomaly = getOrionLinkCoords(link);
        if (!anomaly) {
            return;
        }
        const coords = anomaly.galaxy + ':' + anomaly.system + ':' + anomaly.position;
        link.dataset.ptreOrion = coords;
        if (!ptreOrionInfos[coords] && !ptreOrionPendingCoords.has(coords)) {
            ptreOrionPendingCoords.add(coords);
            coordsToFetch.push(anomaly);
        }
    });
    links.forEach(link => {
        const coords = link.dataset.ptreOrion;
        if (!coords || !ptreOrionInfos[coords] || link.dataset.ptreOrionButton) {
            return;
        }
        if (place(link, createOrionInfosButton(coords))) {
            link.dataset.ptreOrionButton = '1';
        }
    });
    if (coordsToFetch.length > 0) {
        consoleDebug("[ORION] Fetching infos for " + coordsToFetch.length + " anomalies");
        getOrionInfos(coordsToFetch, function (anomalies) {
            coordsToFetch.forEach(c => ptreOrionPendingCoords.delete(c.galaxy + ':' + c.system + ':' + c.position));
            Object.assign(ptreOrionInfos, anomalies);
            // Tab may have been switched meanwhile: improve the displayed one
            improveOrionActiveTab();
        });
    }
}

function createOrionInfosButton(coords) {
    const btn = document.createElement('img');
    btn.className = 'ptreOrionButton ptreIconAnim';
    // No title: hovering already displays the anomaly infos popup
    btn.setAttribute('aria-label', 'EasyPTRE: anomaly infos');
    btn.src = imgPTREOK;
    btn.width = 16;
    btn.height = 16;
    bindOrionInfosPopUp(btn, coords, btn);
    return btn;
}

// Anomaly infos popup on an element: hover shows a preview, click pins it until closed
// anchor: icon animated while its popup is displayed
function bindOrionInfosPopUp(element, coords, anchor) {
    element.addEventListener('mouseenter', function () {
        if (!ptreOrionPopUpState || !ptreOrionPopUpState.pinned) {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, false);
        }
    });
    element.addEventListener('mouseleave', function () {
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor && !ptreOrionPopUpState.pinned) {
            ptreOrionPopUpState.cleanup();
        }
    });
    element.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor) {
            ptreOrionPopUpState.pinned = true;
        } else {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, true);
        }
    });
}

// Danger badge of an anomaly (PTRE summary), always displayed: same hover / click as the PTRE button (anomaly infos popup)
// Added in container (before "before" if given), recreated only when its level changes (page observer)
function addOrionDangerBadge(coords, container, before) {
    const summary = coords && ptreOrionInfos[coords] ? ptreOrionInfos[coords].summary : null;
    if (!summary) {
        return;
    }
    // Military top player in the same system (position owner included), else within the systems range
    const level = (summary.owner_top || summary.system_top > 0) ? 'danger' : summary.range_top > 0 ? 'warning' : 'safe';
    const previous = container.querySelector(':scope > .ptreOrionDanger');
    if (previous && previous.dataset.ptreOrionKey === level) {
        return;
    }
    previous?.remove();
    const badge = document.createElement('span');
    badge.className = 'ptreOrionDanger';
    badge.dataset.ptreOrionKey = level;
    const icon = document.createElement('img');
    icon.src = imgPTREOK;
    icon.width = 12;
    icon.height = 12;
    const text = document.createElement('span');
    text.className = {danger: 'ptreError', warning: 'ptreWarning', safe: 'ptreSuccess'}[level];
    text.textContent = level;
    badge.append(icon, text);
    bindOrionInfosPopUp(badge, coords, icon);
    container.insertBefore(badge, before);
}

// Info icon next to an Orion Helper badge (OGame tooltip: initPTRETooltips)
function createOrionDisableInfo() {
    const info = document.createElement('span');
    info.className = 'tooltip ptreToolbarTitle';
    info.title = 'EasyPTRE Orion Helper: it can be disabled<br>in EasyPTRE settings (Enable Orion Helper).';
    info.innerHTML = '&#9432;';
    return info;
}

// Currently displayed Orion popup: {anchor, pinned, cleanup}
let ptreOrionPopUpState = null;

const ptreMsuRates = {metal: 1, crystal: 1.5, deuterium: 3};

// Parses a displayed number ("1.234.567", "1,234,567"), ranges ("1.454 – 7.633") are ignored
function parseOrionNumber(text) {
    const value = String(text || '').replace(/[≈\s]/g, '');
    if (!value || /[–-]/.test(value)) {
        return NaN;
    }
    const digits = value.replace(/\D/g, '');
    return digits ? parseInt(digits) : NaN;
}

// Lithium cost of a scanner result: exact value from the cell tooltip, else the abbreviated text ("23,663M" / "23.663M")
function getOrionLithiumCost(card) {
    const cell = Array.from(card.querySelectorAll('.scannerResultRow:not(.header) .cell')).find(c => c.querySelector('lithium-icon'));
    if (!cell) {
        return NaN;
    }
    const exact = parseOrionNumber(cell.getAttribute('data-tooltip-title'));
    if (!isNaN(exact)) {
        return exact;
    }
    const match = cell.textContent.match(/(\d[\d.,]*)\s*M/i);
    if (!match) {
        return NaN;
    }
    // Abbreviated value: last separator is the decimal one, whatever the language
    const parts = match[1].split(/[.,]/);
    const decimals = parts.length > 1 ? parts.pop() : '0';
    return parseFloat(parts.join('') + '.' + decimals) * 1e6;
}

// Rewards of a scanner result: resources MSU (3:2:1), Lithium and Premium item rewards
// Random ships are only reported (amount text as displayed): their type is unknown, they are not counted in MSU
function getOrionRewards(card) {
    const rewards = {msu: 0, lithium: 0, hasLithium: false, hasPremium: false, randomShips: ''};
    card.querySelectorAll('.rewardLine').forEach(line => {
        const amount = parseOrionNumber(line.querySelector('.rewardAmount')?.textContent);
        if (line.querySelector('shopitem-icon.mysteryItem')) {
            rewards.hasPremium = true;
        } else if (line.querySelector('technology-icon.randomShips')) {
            rewards.randomShips = (line.querySelector('.rewardAmount')?.textContent || '?').replace(/\s+/g, ' ').trim();
        } else if (line.querySelector('lithium-icon, resource-icon.lithium')) {
            rewards.hasLithium = true;
            rewards.lithium += isNaN(amount) ? 0 : amount;
        } else {
            const icon = line.querySelector('resource-icon');
            const resource = icon && Object.keys(ptreMsuRates).find(res => icon.classList.contains(res));
            if (resource && !isNaN(amount)) {
                rewards.msu += amount * ptreMsuRates[resource];
            }
        }
    });
    return rewards;
}

// Scanner results: MSU per Lithium badge, Lithium / Premium item missions highlighted (Orion Helper feature)
function improveOrionScannerResults() {
    const target = getConfig('orionMsuTarget');
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionBox').forEach(box => box.remove());
        document.querySelectorAll('.ptreOrionHighlight').forEach(card => card.classList.remove('ptreOrionHighlight'));
        document.querySelectorAll('.ptreOrionTitle').forEach(title => title.classList.remove('ptreOrionTitle'));
        return;
    }
    const prod = getAccountData('lithiumHourlyProd');
    let boxAdded = false;
    document.querySelectorAll('.scannerResultCard').forEach(card => {
        const title = card.querySelector('.scannerResultTitle');
        if (!title) {
            return;
        }
        const cost = getOrionLithiumCost(card);
        const rewards = getOrionRewards(card);
        const ratio = cost > 0 && rewards.msu > 0 ? rewards.msu / cost : NaN;
        // Lithium cost in hours of account production (saved by the Lithium production tab)
        const hours = cost > 0 && prod > 0 ? Math.round(cost / prod) : NaN;
        // Values used by the scanner sort (attributes are not watched by the page observer)
        card.dataset.ptreOrionRatio = isNaN(ratio) ? '' : String(ratio);
        card.dataset.ptreOrionMsuValue = String(rewards.msu);
        // Nothing changed: no DOM update (would trigger the page observer again)
        const key = [ratio, hours, rewards.lithium, rewards.hasLithium, rewards.hasPremium, rewards.randomShips, target].join('|');
        const previousBox = title.querySelector('.ptreOrionBox');
        if (previousBox && card.dataset.ptreOrionMsu === key) {
            return;
        }
        card.dataset.ptreOrionMsu = key;
        previousBox?.remove();
        card.classList.toggle('ptreOrionHighlight', rewards.hasLithium || rewards.hasPremium);

        const box = document.createElement('span');
        box.className = 'ptreOrionBox';
        // Framed badge with PTRE logo (OGame tooltip: initPTRETooltips)
        const addBadge = (text, colorClass, tooltip) => {
            const badge = document.createElement('span');
            badge.className = 'tooltip ptreOrionBadge ' + colorClass;
            badge.textContent = text;
            const logo = document.createElement('img');
            logo.src = imgPTREOK;
            logo.width = 12;
            logo.height = 12;
            badge.prepend(logo);
            badge.title = tooltip;
            box.appendChild(badge);
        };
        if (rewards.hasPremium) {
            addBadge('Premium item', 'ptreWarning', 'EasyPTRE: Premium item in possible rewards');
        }
        if (rewards.hasLithium) {
            addBadge('Lithium', 'ptreWarning', 'EasyPTRE: Lithium in possible rewards' + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : ''));
        }
        if (rewards.randomShips) {
            addBadge('Random ships', 'ptreWarning', 'EasyPTRE: Random ships in possible rewards: ' + escapeHTML(rewards.randomShips)
                + '<br>Unknown types: not counted in MSU/Li');
        }
        if (!isNaN(ratio)) {
            addBadge(ratio.toFixed(2) + ' MSU/Li' + (isNaN(hours) ? '' : ' (' + hours + 'h)'),
                ratio >= target ? 'ptreSuccess' : ratio >= target * 0.75 ? 'ptreWarning' : 'ptreError',
                'MSU: ' + Math.round(rewards.msu).toLocaleString()
                + '<br>Lithium cost: ' + Math.round(cost).toLocaleString()
                + (isNaN(hours) ? '' : ' (' + hours + 'h of production: ' + prod.toLocaleString() + '/h)')
                + (rewards.lithium ? '<br>Lithium reward: ' + rewards.lithium.toLocaleString() : '')
                + (rewards.randomShips ? '<br>Random ships: not counted' : '')
                + '<br>Target: ' + target + ' MSU/Li (EasyPTRE settings)');
        }
        if (box.childElementCount > 0) {
            box.appendChild(createOrionDisableInfo());
        }
        title.classList.add('ptreOrionTitle');
        title.appendChild(box);
        boxAdded = true;
    });
    if (boxAdded) {
        initPTRETooltips('.ptreOrionBox');
    }
}

// Scanner sort options (Orion Helper feature), saved in config: also in EasyPTRE settings
const ptreOrionSortOptions = [
    {name: 'orionSortMsuLi', label: 'Sort by MSU/Li'},
    {name: 'orionSortMsu', label: 'Sort by MSU'},
    {name: 'orionDeliveryFirst', label: 'Delivery missions first'},
];

// Settings to save for a sort option: both sorts are exclusive, enabling one disables the other
function getOrionSortSettings(name, value) {
    const settings = {[name]: value};
    if (value && name === 'orionSortMsuLi') {
        settings.orionSortMsu = false;
    } else if (value && name === 'orionSortMsu') {
        settings.orionSortMsuLi = false;
    }
    return settings;
}

// Sort bar under the "Scanned anomalies" title: changes are applied at once on the displayed results
function addOrionScannerSortBar() {
    let bar = document.getElementById('ptreOrionScannerBar');
    if (!getConfig('enableOrionHelper')) {
        bar?.remove();
        return;
    }
    const title = document.getElementById('scannerResultTitle');
    if (!title) {
        return;
    }
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'ptreOrionScannerBar';
        bar.className = 'ptreOrionScannerBar';
        const logo = document.createElement('img');
        logo.src = imgPTREOK;
        logo.width = 14;
        logo.height = 14;
        bar.appendChild(logo);
        ptreOrionSortOptions.forEach(option => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.ptreOrionSort = option.name;
            input.addEventListener('change', () => {
                setConfigs(getOrionSortSettings(option.name, input.checked));
                updateOrionScannerSortBar();
                sortOrionScannerResults();
            });
            label.append(input, option.label);
            bar.appendChild(label);
        });
        bar.appendChild(createOrionDisableInfo());
        title.insertAdjacentElement('afterend', bar);
        initPTRETooltips('#ptreOrionScannerBar');
    }
    updateOrionScannerSortBar();
}

function updateOrionScannerSortBar() {
    document.querySelectorAll('#ptreOrionScannerBar input[data-ptre-orion-sort]').forEach(input => {
        input.checked = getConfig(input.dataset.ptreOrionSort);
    });
}

// Sorts the scanner results (DOM order only): delivery missions first, then MSU/Li or MSU (highest first)
// Game order is kept in data-ptre-orion-index to restore it when sort options are disabled
// Cards are moved only if the order changes: the page observer is triggered once, the next call changes nothing
function sortOrionScannerResults() {
    const holder = document.getElementById('scannerResultHolder');
    if (!holder) {
        return;
    }
    const cards = Array.from(holder.querySelectorAll(':scope > .scannerResultCard'));
    let nextIndex = cards.reduce((max, card) => card.dataset.ptreOrionIndex !== undefined ? Math.max(max, Number(card.dataset.ptreOrionIndex) + 1) : max, 0);
    cards.forEach(card => {
        if (card.dataset.ptreOrionIndex === undefined) {
            card.dataset.ptreOrionIndex = nextIndex++;
        }
    });
    const helper = getConfig('enableOrionHelper');
    const byRatio = helper && getConfig('orionSortMsuLi');
    const byMsu = helper && getConfig('orionSortMsu');
    const deliveryFirst = helper && getConfig('orionDeliveryFirst');
    // Mission type from its class (language independent)
    const isDelivery = card => card.querySelector('.scannerResultRow:not(.header) .scannerResultTypeIcon.delivery') !== null;
    const sortValue = card => {
        const value = parseFloat(byRatio ? card.dataset.ptreOrionRatio : card.dataset.ptreOrionMsuValue);
        return isNaN(value) ? -1 : value;
    };
    const sorted = cards.slice().sort((a, b) => {
        if (deliveryFirst && isDelivery(a) !== isDelivery(b)) {
            return isDelivery(a) ? -1 : 1;
        }
        if ((byRatio || byMsu) && sortValue(a) !== sortValue(b)) {
            return sortValue(b) - sortValue(a);
        }
        return Number(a.dataset.ptreOrionIndex) - Number(b.dataset.ptreOrionIndex);
    });
    if (sorted.every((card, i) => card === cards[i])) {
        return;
    }
    sorted.forEach(card => holder.appendChild(card));
    consoleDebug("[ORION] Scanner results sorted (MSU/Li: " + byRatio + " | MSU: " + byMsu + " | Delivery first: " + deliveryFirst + ")");
}

// Displays the Orion popup (top right corner), the anchor button is animated to show which anomaly it is about
function openPTREOrionPopUp(coords, html, anchor, pinned) {
    consoleDebug("[ORION] " + (pinned ? "Click" : "Hover") + " on anomaly " + coords);
    closePTREMenu();
    if (ptreOrionPopUpState) {
        ptreOrionPopUpState.cleanup();
    }

    const panel = document.createElement('div');
    panel.id = 'ptreOrionPopUp';
    panel.className = 'ptrePopup';
    // Anomaly content is HTML from PTRE, displayed as-is
    panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Orion Box</span>'
        + '<div id="btnCloseOrionPopUp" class="button btn_blue ptreHeaderBtn" title="Close">&#10005; Close</div></div>'
        + '<div class="ptrePopupBody">' + ptreSection('Anomaly [' + coords + ']', html) + '</div>'
        + '<div class="ptrePopupFooter ptreSmall">Hover an anomaly PTRE icon to preview its infos. Click it to pin this pop-up (or replace the pinned one).</div>';
    document.body.appendChild(panel);
    anchor.classList.add('ptreIconActive');

    const cleanupOrionBox = () => {
        panel.remove();
        anchor.classList.remove('ptreIconActive');
        document.removeEventListener('click', clickHandler);
        ptreOrionPopUpState = null;
    };
    const clickHandler = (event) => {
        if (!panel.contains(event.target) && event.target !== anchor) {
            cleanupOrionBox();
        }
    };
    document.addEventListener('click', clickHandler);
    document.getElementById('btnCloseOrionPopUp').addEventListener('click', cleanupOrionBox);
    ptreOrionPopUpState = {anchor: anchor, pinned: pinned, cleanup: cleanupOrionBox};
}
// ****************************************
// COMBAT SIMULATOR (page=standalone&component=combatsim, standalone mode: no game time)
// Opened in a new tab by the sim button of an anomaly wave (Orion missions tab):
// the wave is the defender, our fleet is the attacker participant 0
// Nothing is sent and nothing is clicked for the player: Save and Simulate stay the game buttons
// ****************************************

// Ship types that can be kept alone (icon: technology-icon attribute of the game)
const ptreCombatSimShipTypes = [
    {id: 207, icon: 'battleship'},
    {id: 215, icon: 'interceptor'}, // Battlecruiser
    {id: 213, icon: 'destroyer'},
    {id: 218, icon: 'reaper'},
];
// Amounts proposed for each ship type: part of the loaded fleet, or fixed amount (only if available)
const ptreCombatSimAmounts = [
    {label: '100%', ratio: 1},
    {label: '50%', ratio: 0.5},
    {label: '25%', ratio: 0.25},
    {label: '100k', fixed: 100000},
    {label: '50k', fixed: 50000},
    {label: '20k', fixed: 20000},
    {label: '10k', fixed: 10000},
    {label: '5k', fixed: 5000},
];
// Fleet of the last loaded planet, kept in this tab only: {shipId: amount}
let ptreCombatSimFleet = null;
// Our fleet section (attacker participant 0), set when its load button is clicked
let ptreCombatSimFleetContent = null;
// Selected table cell ({shipId, amount}) and box state, kept in this tab only
let ptreCombatSimSelection = null;
let ptreCombatSimBoxMinimized = false;

// Functions given to the page (jQuery handlers): Firefox sandboxes need exportFunction
function ptrePageFunction(fn) {
    return typeof exportFunction === 'function' ? exportFunction(fn, unsafeWindow) : fn;
}

function improvePageCombatSim() {
    if (!getConfig('enableSimulatorHelper')) {
        consoleDebug("[COMBATSIM] Simulator Helper disabled in settings");
        return;
    }
    console.log("[EasyPTRE] [COMBATSIM] Improving Combat Simulator Page");
    if (typeof unsafeWindow.$ !== 'function') {
        consoleDebug("[COMBATSIM] jQuery not found");
        return;
    }
    displayCombatSimBox();

    // The load button only sends a request: its fields are filled when the game receives the response
    let loadingFleetContent = null;
    document.addEventListener('click', function (event) {
        const btn = event.target.closest('.loadPlanetInfo[data-attack-type="1"][data-participant-id="0"]');
        if (btn) {
            loadingFleetContent = btn.closest('fleet-content');
        }
    }, true);
    // jQuery global event: triggered after the game response callback (fields already filled)
    unsafeWindow.$(unsafeWindow.document).on('ajaxSuccess', ptrePageFunction(function (event, xhr, settings) {
        if (!loadingFleetContent || !/[?&]action=loadPlanet(&|$)/.test(settings.url)) {
            return;
        }
        ptreCombatSimFleetContent = loadingFleetContent;
        loadingFleetContent = null;
        ptreCombatSimSelection = null;
        ptreCombatSimFleet = {};
        getCombatSimShipInputs().forEach(input => {
            ptreCombatSimFleet[input.dataset.technologyId] = parseInt(input.value) || 0;
        });
        consoleDebug("[COMBATSIM] Fleet loaded: " + JSON.stringify(ptreCombatSimFleet));
        displayCombatSimBox();
    }));
}

function getCombatSimShipInputs() {
    return ptreCombatSimFleetContent.querySelectorAll('ship-section input[name^="amount["]');
}

// Keeps only one ship type with the given amount, every other ship is set to 0
// change event: the game handles it like a manual input (unsaved warning, flight data)
function keepOnlyCombatSimShip(shipId, amount) {
    getCombatSimShipInputs().forEach(input => {
        const value = String(input.dataset.technologyId === String(shipId) ? amount : 0);
        if (input.value !== value) {
            input.value = value;
            input.dispatchEvent(new Event('change'));
        }
    });
    consoleDebug("[COMBATSIM] Only " + amount + " " + ptreShipNames[shipId] + " kept");
}

// Instructions box (top right corner)
function displayCombatSimBox() {
    let box = document.getElementById('ptreCombatSimBox');
    if (!box) {
        box = document.createElement('div');
        box.id = 'ptreCombatSimBox';
        box.className = 'ptrePopup';
        document.body.appendChild(box);
    }
    box.classList.toggle('ptreMinimized', ptreCombatSimBoxMinimized);
    if (ptreCombatSimBoxMinimized) {
        box.innerHTML = '<img class="ptreButton ptreCombatSimToggle" src="' + imgPTRE + '" width="26" height="26" title="Show EasyPTRE Simulator Helper">';
        box.querySelector('.ptreCombatSimToggle').addEventListener('click', toggleCombatSimBox);
        return;
    }
    const fleet = ptreCombatSimFleet;
    let loadStep = 'Load your fleet: reload button next to your planet (Attacker side)';
    let shipTable = '';
    if (fleet) {
        const total = Object.values(fleet).reduce((sum, amount) => sum + amount, 0);
        loadStep += ' <span class="ptreSuccess">&#10004; ' + total.toLocaleString() + ' ships</span>';
        const types = ptreCombatSimShipTypes.filter(type => fleet[type.id] > 0);
        if (types.length === 0) {
            shipTable = '<div class="ptreWarning">None of these ship types in your fleet</div>';
        } else {
            // Columns: ship types (icon and available amount), rows: amounts
            shipTable = '<table class="ptreCombatSimTable"><tr><th></th>'
                + types.map(type => '<th title="' + ptreShipNames[type.id] + '"><technology-icon regular ' + type.icon + ' sq28 bordered></technology-icon>'
                    + '<div class="ptreSmall">' + fleet[type.id].toLocaleString() + '</div></th>').join('')
                + '</tr>'
                + ptreCombatSimAmounts.map(row => '<tr><th>' + row.label + '</th>' + types.map(type => {
                    const amount = row.ratio ? Math.floor(fleet[type.id] * row.ratio) : row.fixed;
                    if (amount <= 0 || amount > fleet[type.id]) {
                        return '<td>-</td>';
                    }
                    const selected = ptreCombatSimSelection && ptreCombatSimSelection.shipId == type.id && ptreCombatSimSelection.amount === amount;
                    return '<td><div class="button btn_blue ptreButton ptreCombatSimShip' + (selected ? ' ptreSelected' : '') + '" data-ship-id="' + type.id + '" data-amount="' + amount + '">'
                        + amount.toLocaleString() + '</div></td>';
                }).join('') + '</tr>').join('')
                + '</table>';
        }
    }
    box.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Simulator Helper</span>'
        + '<div class="button btn_blue ptreHeaderBtn ptreCombatSimToggle" title="Minimize">&#8211;</div></div>'
        + '<div class="ptrePopupBody"><ol class="ptreList">'
        + '<li>' + loadStep + '</li>'
        + '<li>Select your ship type and amount' + shipTable + '</li>'
        + '<li>Save</li>'
        + '<li>Simulate until no loss</li>'
        + '</ol></div>';
    box.querySelector('.ptreCombatSimToggle').addEventListener('click', toggleCombatSimBox);
    box.querySelectorAll('.ptreCombatSimShip').forEach(btn => {
        btn.addEventListener('click', () => {
            ptreCombatSimSelection = {shipId: btn.dataset.shipId, amount: Number(btn.dataset.amount)};
            keepOnlyCombatSimShip(ptreCombatSimSelection.shipId, ptreCombatSimSelection.amount);
            box.querySelectorAll('.ptreCombatSimShip.ptreSelected').forEach(selected => selected.classList.remove('ptreSelected'));
            btn.classList.add('ptreSelected');
        });
    });
}

// Minimized box: only the PTRE icon, click to show it again
function toggleCombatSimBox() {
    ptreCombatSimBoxMinimized = !ptreCombatSimBoxMinimized;
    displayCombatSimBox();
}
const ptreTranslateLanguages = [
    ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch'], ['it', 'Italiano'], ['pt', 'Português'],
    ['pl', 'Polski'], ['nl', 'Nederlands'], ['tr', 'Türkçe'], ['ro', 'Română'], ['cs', 'Čeština'],
    ['hu', 'Magyar'], ['el', 'Ελληνικά'], ['ru', 'Русский'], ['ja', '日本語'], ['zh-CN', '中文'],
];
const ptreTranslateRootSelector = '#ptreMainWrapper, .ptrePopup, #ptreGalaxyToolBar, #ptreToasts, #ptreTopRightMenuButton, #optionPTRE, .ptreMessageButton, .ptreOrionBox, .ptreOrionDanger, .ptreOrionTransporters, .ptreOrionScannerBar';
const ptreTranslateSkipSelector = '.notranslate, [translate="no"], script, style, textarea, input, select, code, .ptreMonospace';
const ptreTranslateAttributes = ['title', 'data-tooltip-title', 'placeholder', 'aria-label'];
const ptreTranslateAttributeSelector = ptreTranslateAttributes.map(name => '[' + name + ']').join(',');
const ptreTranslateBatchMaxChars = 1500;
const ptreTranslateCacheMaxEntries = 5000;
const ptreTranslatePauseMiliSec = 5*60*1000;
const ptreTranslateNamesKey = "ptre-TranslateNames";
const ptreTranslateProtectedTerms = ['EasyPTRE', 'PTRE', 'AGR', 'OGLight', 'OGInfinity', 'OGL', 'OGI', 'GEE', 'XPD', 'Expedetector', 'Discord', 'GitHub', 'Tampermonkey', 'TM', 'MD', 'ML', 'DNP', 'MSU', 'Li', 'ID', 'API', 'F&P', 'Infinity', 'Phalanxes', 'phalanxes', 'Phalanx', 'phalanx', 'Coords', 'coords', 'Coord', 'coord'];
const ptreTranslateProtectedRegex = new RegExp('(\\b\\d+:\\d+:\\d+\\b|\\b\\d{1,2}:\\d{2}(?::\\d{2})?\\b|\\b[A-Z]{2,}-\\d+\\b|\\b(?:' + ptreTranslateProtectedTerms.map(escapePTRERegex).join('|') + ')\\b)');
const ptreTranslateProtectedRegexGlobal = new RegExp(ptreTranslateProtectedRegex.source, 'g');
const ptreTranslateSplitMarker = '\u0001split';
const ptreTranslateFixes = {
    es: {
        'Planeta izquierdo': 'Planeta abandonado',
        'planeta izquierdo': 'planeta abandonado',
        'Luna izquierda': 'Luna abandonada',
        'luna izquierda': 'luna abandonada',
        '<- detrás': '<- atrás',
    },
};
const ptreTranslateOverrides = {
    es: {
        'Overview': 'Vista general',
        'Settings': 'Ajustes',
        'Galaxy Events': 'Eventos de galaxia',
        'Fight Events': 'Eventos de combate',
        'Friends & Phalanx': 'Amigos y Phalanx',
        'Shared Data': 'Datos compartidos',
        'PTRE Targets': 'Objetivos PTRE',
        'AGR Targets': 'Objetivos AGR',
        'Shared Notes': 'Notas compartidas',
        'Help': 'Ayuda',
        'Tools Compat': 'Compatibilidad',
        'Changelog': 'Novedades',
        'Galaxy': 'Galaxia',
        'Updates': 'Actualizaciones',
        'Logs': 'Registros',
        'TM Keys': 'Claves TM',
        'Discord': 'Discord',
    },
};
let ptreTranslateNames = new Set();
let ptreTranslateNamesLoading = false;

let ptreTranslateActive = false;
let ptreTranslateLang = 'es';
let ptreTranslateCacheAll = {};
let ptreTranslateReverse = new Map();
let ptreTranslateObserver = null;
let ptreTranslateTextRecords = new WeakMap();
let ptreTranslateAttrRecords = new WeakMap();
const ptreTranslateQueue = new Set();
const ptreTranslatePending = new Set();
const ptreTranslateFailedKeys = new Set();
let ptreTranslateBusy = false;
let ptreTranslateFlushTimer = null;
let ptreTranslateSaveTimer = null;
let ptreTranslatePausedUntil = 0;
let ptreTranslateErrorShown = false;

function initPTRETranslator() {
    const stored = GM_getValue(ptreTranslateCacheKey, {});
    ptreTranslateCacheAll = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    const storedLang = GM_getValue(ptreTranslateLangKey, '');
    ptreTranslateLang = ptreTranslateLanguages.some(lang => lang[0] === storedLang) ? storedLang : getPTRETranslateDefaultLang();
    rebuildPTRETranslateReverse();
    window.addEventListener('pagehide', function() {
        if (ptreTranslateSaveTimer) {
            savePTRETranslationCache();
        }
    });
    if (GM_getValue(ptreTranslateEnabledKey, false) === true) {
        ptreTranslateActive = true;
        loadPTRETranslateNames();
        startPTRETranslateObserver();
        translatePTREAll();
    }
    updatePTRETranslateButton();
}

function getPTRETranslateDefaultLang() {
    const browserLang = String(navigator.language || '').toLowerCase();
    const found = ptreTranslateLanguages.find(lang => browserLang === lang[0].toLowerCase() || browserLang.split('-')[0] === lang[0].split('-')[0].toLowerCase());
    return found ? found[0] : 'es';
}

function getPTRETranslateLangName(code) {
    const found = ptreTranslateLanguages.find(lang => lang[0] === code);
    return found ? found[1] : code;
}

function setPTRETranslation(enabled, lang) {
    if (lang && ptreTranslateLanguages.some(item => item[0] === lang)) {
        ptreTranslateLang = lang;
        GM_setValue(ptreTranslateLangKey, lang);
    }
    rebuildPTRETranslateReverse();
    GM_setValue(ptreTranslateEnabledKey, enabled === true);
    stopPTRETranslateObserver();
    ptreTranslateActive = false;
    restorePTREOriginalTexts();
    ptreTranslateActive = enabled === true;
    if (ptreTranslateActive) {
        ptreTranslateErrorShown = false;
        ptreTranslatePausedUntil = 0;
        ptreTranslateFailedKeys.clear();
        loadPTRETranslateNames();
        startPTRETranslateObserver();
        translatePTREAll();
    }
    updatePTRETranslateButton();
}

function updatePTRETranslateButton() {
    const btn = document.getElementById('ptreMainTranslate');
    if (btn) {
        const langName = getPTRETranslateLangName(ptreTranslateLang);
        btn.classList.toggle('ptreTranslateOn', ptreTranslateActive);
        btn.innerHTML = '&#127760;<span class="ptreHeaderBtnLabel notranslate"> ' + (ptreTranslateActive ? ptreTranslateLang.toUpperCase() : 'EN') + '</span>';
        btn.title = ptreTranslateActive
            ? 'Google Translate: ' + langName + '. Click to display the original texts'
            : 'Translate EasyPTRE with Google Translate (' + langName + ')';
    }
    const checkbox = document.getElementById('ptreTranslateEnabled');
    if (checkbox) {
        checkbox.checked = ptreTranslateActive;
    }
}

function clearPTRETranslationCache() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = null;
    ptreTranslateCacheAll = {};
    rebuildPTRETranslateReverse();
    GM_deleteValue(ptreTranslateCacheKey);
    addToLogs('[TRANSLATE] Cache cleared');
    setPTRETranslation(ptreTranslateActive);
}

function startPTRETranslateObserver() {
    if (ptreTranslateObserver || !document.body) {
        return;
    }
    ptreTranslateObserver = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes') {
                if (mutation.target.closest && mutation.target.closest(ptreTranslateRootSelector)) {
                    translatePTREAttribute(mutation.target, mutation.attributeName);
                }
                return;
            }
            mutation.addedNodes.forEach(translatePTREAddedNode);
        });
    });
    ptreTranslateObserver.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ptreTranslateAttributes});
}

function stopPTRETranslateObserver() {
    if (ptreTranslateObserver) {
        ptreTranslateObserver.disconnect();
        ptreTranslateObserver = null;
    }
}

function translatePTREAddedNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
        if (node.parentElement && node.parentElement.closest(ptreTranslateRootSelector)) {
            translatePTRETextNode(node);
        }
        return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
        return;
    }
    if (node.closest(ptreTranslateRootSelector)) {
        translatePTRETree(node);
    } else {
        node.querySelectorAll(ptreTranslateRootSelector).forEach(translatePTRETree);
    }
}

function translatePTREAll() {
    if (!ptreTranslateActive) {
        return;
    }
    document.querySelectorAll(ptreTranslateRootSelector).forEach(translatePTRETree);
}

function walkPTRETextNodes(root, callback) {
    if (root.nodeType === Node.TEXT_NODE) {
        callback(root);
        return;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
        callback(node);
    }
}

function getPTRETranslatableElements(root) {
    const list = Array.from(root.querySelectorAll(ptreTranslateAttributeSelector));
    if (root.matches(ptreTranslateAttributeSelector)) {
        list.unshift(root);
    }
    return list;
}

function translatePTRETree(root) {
    walkPTRETextNodes(root, translatePTRETextNode);
    getPTRETranslatableElements(root).forEach(function(element) {
        ptreTranslateAttributes.forEach(name => translatePTREAttribute(element, name));
    });
}

function getPTRETranslateKey(text) {
    return String(text).replace(/\s+/g, ' ').trim();
}

function isPTRETranslateNeeded(key) {
    return key.length > 1 && /\p{L}{2,}/u.test(key);
}

function escapePTRERegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capitalizePTREText(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function matchPTRETranslateCase(source, translated) {
    const first = source.charAt(0);
    if (first !== first.toLowerCase() && translated.charAt(0) === translated.charAt(0).toLowerCase()) {
        return capitalizePTREText(translated);
    }
    return translated;
}

function getPTRETranslateOverride(key) {
    const overrides = ptreTranslateOverrides[ptreTranslateLang];
    return (overrides && overrides[key] !== undefined) ? overrides[key] : undefined;
}

function getPTRECachedTranslation(key) {
    const override = getPTRETranslateOverride(key);
    if (override !== undefined) {
        return override;
    }
    const cache = ptreTranslateCacheAll[ptreTranslateLang];
    if (cache && cache[key] !== undefined && cache[key] !== ptreTranslateSplitMarker) {
        return applyPTRETranslateFixes(matchPTRETranslateCase(key, cache[key]));
    }
    if (ptreTranslateFailedKeys.has(key) || ptreTranslateReverse.has(key)) {
        return key;
    }
    return undefined;
}

function addPTRETranslateReverse(key, translation) {
    if (translation === key || translation === ptreTranslateSplitMarker) {
        return;
    }
    ptreTranslateReverse.set(translation, key);
    ptreTranslateReverse.set(matchPTRETranslateCase(key, translation), key);
    ptreTranslateReverse.set(applyPTRETranslateFixes(matchPTRETranslateCase(key, translation)), key);
}

function rebuildPTRETranslateReverse() {
    ptreTranslateReverse = new Map();
    const cache = ptreTranslateCacheAll[ptreTranslateLang] || {};
    Object.keys(cache).forEach(key => addPTRETranslateReverse(key, cache[key]));
    const overrides = ptreTranslateOverrides[ptreTranslateLang] || {};
    Object.keys(overrides).forEach(key => addPTRETranslateReverse(key, overrides[key]));
}

function isPTREProtectedName(key) {
    return ptreTranslateNames.has(key);
}

function countPTREOccurrences(text, token) {
    return (text.match(new RegExp('(?:^|[^\\p{L}\\p{N}])' + escapePTRERegex(token) + '(?=$|[^\\p{L}\\p{N}])', 'gu')) || []).length;
}

function isPTREWholeTranslationValid(key, translation) {
    if (translation === ptreTranslateSplitMarker) {
        return false;
    }
    const tokens = key.match(ptreTranslateProtectedRegexGlobal) || [];
    return tokens.every(token => countPTREOccurrences(translation, token) >= countPTREOccurrences(key, token));
}

function applyPTRETranslateFixes(translation) {
    const fixes = ptreTranslateFixes[ptreTranslateLang];
    if (!fixes) {
        return translation;
    }
    return Object.keys(fixes).reduce((text, wrong) => text.split(wrong).join(fixes[wrong]), translation);
}

function mapPTRETextChunks(text, isHTML, mode, target) {
    let missing = false;
    const escape = value => isHTML ? value.replace(/</g, '&lt;').replace(/>/g, '&gt;') : value;
    const wrap = (source, value) => source.match(/^\s*/)[0] + value + source.match(/\s*$/)[0];
    const translateKey = function(key) {
        const cached = getPTRECachedTranslation(key);
        if (cached === undefined) {
            requestPTRETranslation(key, target);
            missing = true;
            return undefined;
        }
        return escape(cached);
    };
    const parts = isHTML ? String(text).split(/(<[^>]*>)/) : [String(text)];
    const out = parts.map(function(part) {
        if (isHTML && part.startsWith('<')) {
            return part;
        }
        const partKey = getPTRETranslateKey(part);
        if (!isPTRETranslateNeeded(partKey) || isPTREProtectedName(partKey)) {
            return part;
        }
        if (mode === 'original' && ptreTranslateReverse.has(partKey)) {
            return wrap(part, ptreTranslateReverse.get(partKey));
        }
        const override = getPTRETranslateOverride(partKey);
        if (override !== undefined) {
            return mode === 'original' ? part : wrap(part, escape(override));
        }
        const hasProtected = new RegExp(ptreTranslateProtectedRegex.source).test(partKey);
        if (hasProtected && !partKey.split(ptreTranslateProtectedRegex).some((chunk, index) => index % 2 === 0 && isPTRETranslateNeeded(getPTRETranslateKey(chunk)))) {
            return part;
        }
        if (!hasProtected) {
            if (mode === 'original') {
                return part;
            }
            const value = translateKey(partKey);
            return value === undefined ? part : wrap(part, value);
        }
        if (mode === 'translate') {
            const cache = ptreTranslateCacheAll[ptreTranslateLang] || {};
            const whole = cache[partKey];
            if (whole === undefined && !ptreTranslateFailedKeys.has(partKey)) {
                requestPTRETranslation(partKey, target);
                missing = true;
                return part;
            }
            if (whole !== undefined && isPTREWholeTranslationValid(partKey, whole)) {
                return wrap(part, escape(applyPTRETranslateFixes(matchPTRETranslateCase(partKey, whole))));
            }
        }
        return part.split(ptreTranslateProtectedRegex).map(function(chunk, index) {
            if (index % 2 === 1) {
                return chunk;
            }
            const key = getPTRETranslateKey(chunk);
            if (!isPTRETranslateNeeded(key) || isPTREProtectedName(key)) {
                return chunk;
            }
            if (mode === 'original') {
                return ptreTranslateReverse.has(key) ? wrap(chunk, ptreTranslateReverse.get(key)) : chunk;
            }
            const value = translateKey(key);
            return value === undefined ? chunk : wrap(chunk, value);
        }).join('');
    }).join('');
    return missing ? undefined : out;
}

function getPTREOriginalText(text, isHTML) {
    return mapPTRETextChunks(text, isHTML, 'original', null);
}

function getPTRETranslatedText(text, isHTML, target) {
    return mapPTRETextChunks(text, isHTML, 'translate', target);
}

function translatePTRETextNode(node) {
    if (!ptreTranslateActive) {
        return;
    }
    const parent = node.parentElement;
    if (!parent || parent.closest(ptreTranslateSkipSelector)) {
        return;
    }
    const value = node.nodeValue;
    let record = ptreTranslateTextRecords.get(node);
    if (record && record.translated !== null && value === record.translated) {
        return;
    }
    if (!record || value !== record.orig) {
        if (!isPTRETranslateNeeded(getPTRETranslateKey(value))) {
            ptreTranslateTextRecords.delete(node);
            return;
        }
        record = {orig: getPTREOriginalText(value, false), translated: null};
        ptreTranslateTextRecords.set(node, record);
    }
    const translated = getPTRETranslatedText(value, false, node);
    if (translated === undefined) {
        return;
    }
    record.translated = translated;
    if (node.nodeValue !== translated) {
        node.nodeValue = translated;
    }
}

function translatePTREAttribute(element, name) {
    if (!ptreTranslateActive || element.closest('.notranslate, [translate="no"]')) {
        return;
    }
    const value = element.getAttribute(name);
    if (!value) {
        return;
    }
    let records = ptreTranslateAttrRecords.get(element);
    if (!records) {
        records = {};
        ptreTranslateAttrRecords.set(element, records);
    }
    let record = records[name];
    if (record && record.translated !== null && value === record.translated) {
        return;
    }
    const isHTML = (name === 'title' || name === 'data-tooltip-title');
    if (!record || value !== record.orig) {
        record = {orig: getPTREOriginalText(value, isHTML), translated: null};
        records[name] = record;
    }
    const translated = getPTRETranslatedText(value, isHTML, element);
    if (translated === undefined) {
        return;
    }
    record.translated = translated;
    if (value !== translated) {
        element.setAttribute(name, translated);
    }
}

function loadPTRETranslateNames() {
    if (ptreTranslateNamesLoading || modeEasyPTRE !== "ingame" || !/\.ogame\.gameforge\.com$/.test(location.host)) {
        return;
    }
    const host = location.host;
    const stored = GM_getValue(ptreTranslateNamesKey, {});
    const all = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    const now = Date.now();
    Object.keys(all).forEach(function(key) {
        if (!all[key] || now - all[key].ts > 7*24*3600*1000) {
            delete all[key];
        }
    });
    if (all[host] && Array.isArray(all[host].names)) {
        ptreTranslateNames = new Set(all[host].names);
        if (now - all[host].ts < 24*3600*1000) {
            return;
        }
    }
    const fetchXML = path => fetch(location.origin + path, {credentials: 'omit'})
        .then(response => response.ok ? response.text() : '')
        .then(text => new DOMParser().parseFromString(text, 'text/xml'))
        .catch(() => null);
    ptreTranslateNamesLoading = true;
    Promise.all([fetchXML('/api/players.xml'), fetchXML('/api/alliances.xml')]).then(function(docs) {
        ptreTranslateNamesLoading = false;
        const names = new Set();
        if (docs[0]) {
            docs[0].querySelectorAll('player').forEach(player => names.add(getPTRETranslateKey(player.getAttribute('name') || '')));
        }
        if (docs[1]) {
            docs[1].querySelectorAll('alliance').forEach(function(alliance) {
                names.add(getPTRETranslateKey(alliance.getAttribute('name') || ''));
                names.add(getPTRETranslateKey(alliance.getAttribute('tag') || ''));
            });
        }
        names.delete('');
        if (names.size === 0) {
            return;
        }
        ptreTranslateNames = names;
        all[host] = {ts: Date.now(), names: Array.from(names)};
        GM_setValue(ptreTranslateNamesKey, all);
        consoleDebug('[TRANSLATE] ' + names.size + ' player and alliance names protected');
        if (ptreTranslateActive) {
            setPTRETranslation(true);
        }
    });
}

function requestPTRETranslation(key, target) {
    if (Date.now() < ptreTranslatePausedUntil) {
        ptreTranslateFailedKeys.add(key);
        return;
    }
    ptreTranslateQueue.add(key);
    ptreTranslatePending.add(target);
    schedulePTRETranslateFlush(50);
}

function schedulePTRETranslateFlush(delay) {
    if (ptreTranslateFlushTimer) {
        return;
    }
    ptreTranslateFlushTimer = setTimeout(flushPTRETranslateQueue, delay);
}

function flushPTRETranslateQueue() {
    ptreTranslateFlushTimer = null;
    if (ptreTranslateBusy || !ptreTranslateActive) {
        return;
    }
    const lang = ptreTranslateLang;
    const batch = [];
    let size = 0;
    for (const key of ptreTranslateQueue) {
        const known = ptreTranslateCacheAll[lang];
        if ((known && known[key] !== undefined) || getPTRECachedTranslation(key) !== undefined) {
            ptreTranslateQueue.delete(key);
            continue;
        }
        if (batch.length > 0 && size + key.length > ptreTranslateBatchMaxChars) {
            break;
        }
        batch.push(key);
        size += key.length + 1;
    }
    batch.forEach(key => ptreTranslateQueue.delete(key));
    if (batch.length === 0) {
        applyPTREPendingTranslations();
        return;
    }
    ptreTranslateBusy = true;
    consoleDebug('[TRANSLATE] Translating ' + batch.length + ' texts (' + lang + ')');
    googleTranslatePTRETexts(batch, lang)
        .then(function(translations) {
            if (!ptreTranslateCacheAll[lang]) {
                ptreTranslateCacheAll[lang] = {};
            }
            batch.forEach(function(key, i) {
                let translation = translations[i] || key;
                if (new RegExp(ptreTranslateProtectedRegex.source).test(key) && !isPTREWholeTranslationValid(key, translation)) {
                    translation = ptreTranslateSplitMarker;
                }
                ptreTranslateCacheAll[lang][key] = translation;
                if (lang === ptreTranslateLang) {
                    addPTRETranslateReverse(key, translation);
                }
            });
            schedulePTRETranslationSave();
        })
        .catch(function(error) {
            batch.forEach(key => ptreTranslateFailedKeys.add(key));
            ptreTranslatePausedUntil = Date.now() + ptreTranslatePauseMiliSec;
            ptreTranslateQueue.forEach(key => ptreTranslateFailedKeys.add(key));
            ptreTranslateQueue.clear();
            addToLogs('[TRANSLATE] ' + error.message);
            if (!ptreTranslateErrorShown) {
                ptreTranslateErrorShown = true;
                displayPTREPopUpMessage('<span class="notranslate">Google Translate: ' + escapeHTML(error.message) + '. Original texts are displayed.</span>', 'warning');
            }
        })
        .then(function() {
            ptreTranslateBusy = false;
            applyPTREPendingTranslations();
            if (ptreTranslateQueue.size > 0) {
                schedulePTRETranslateFlush(250);
            }
        });
}

function applyPTREPendingTranslations() {
    const targets = Array.from(ptreTranslatePending);
    ptreTranslatePending.clear();
    targets.forEach(function(target) {
        if (!target.isConnected) {
            return;
        }
        if (target.nodeType === Node.TEXT_NODE) {
            translatePTRETextNode(target);
        } else {
            ptreTranslateAttributes.forEach(name => translatePTREAttribute(target, name));
        }
    });
}

function googleTranslatePTRERequest(text, lang) {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&dt=t&tl=' + encodeURIComponent(lang) + '&q=' + encodeURIComponent(text);
    return new Promise(function(resolve, reject) {
        GM_xmlhttpRequest({
            method: 'GET',
            url: url,
            timeout: ptreHttpTimeoutMiliSec,
            nocache: true,
            anonymous: true,
            onload: function(response) {
                if (response.status !== 200) {
                    reject(new Error('HTTP ' + response.status));
                    return;
                }
                let data;
                try {
                    data = JSON.parse(response.responseText);
                } catch (e) {
                    reject(new Error('Invalid response'));
                    return;
                }
                const segments = (data && Array.isArray(data[0])) ? data[0] : [];
                resolve(segments.map(segment => (segment && typeof segment[0] === 'string') ? segment[0] : '').join(''));
            },
            onerror: function() {
                reject(new Error('Unable to reach Google Translate'));
            },
            ontimeout: function() {
                reject(new Error('Timeout'));
            }
        });
    });
}

function googleTranslatePTRETexts(texts, lang) {
    return googleTranslatePTRERequest(texts.join('\n'), lang).then(function(full) {
        const lines = full.split('\n').map(line => getPTRETranslateKey(line));
        if (lines.length === texts.length) {
            return lines;
        }
        consoleDebug('[TRANSLATE] Batch split mismatch (' + lines.length + '/' + texts.length + '): one request per text');
        return texts.reduce(function(chain, text) {
            return chain.then(list => googleTranslatePTRERequest(text, lang).then(result => list.concat([getPTRETranslateKey(result)])));
        }, Promise.resolve([]));
    });
}

function schedulePTRETranslationSave() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = setTimeout(savePTRETranslationCache, 2000);
}

function savePTRETranslationCache() {
    clearTimeout(ptreTranslateSaveTimer);
    ptreTranslateSaveTimer = null;
    const stored = GM_getValue(ptreTranslateCacheKey, {});
    const all = (stored && typeof stored === 'object' && !Array.isArray(stored)) ? stored : {};
    Object.keys(ptreTranslateCacheAll).forEach(function(lang) {
        const merged = Object.assign({}, all[lang] || {}, ptreTranslateCacheAll[lang]);
        const keys = Object.keys(merged);
        keys.slice(0, Math.max(0, keys.length - ptreTranslateCacheMaxEntries)).forEach(key => delete merged[key]);
        all[lang] = merged;
        ptreTranslateCacheAll[lang] = merged;
    });
    GM_setValue(ptreTranslateCacheKey, all);
}

function restorePTREOriginalTexts() {
    document.querySelectorAll(ptreTranslateRootSelector).forEach(function(root) {
        walkPTRETextNodes(root, function(node) {
            const record = ptreTranslateTextRecords.get(node);
            if (record && record.translated !== null && node.nodeValue === record.translated) {
                node.nodeValue = record.orig;
            }
        });
        getPTRETranslatableElements(root).forEach(function(element) {
            const records = ptreTranslateAttrRecords.get(element);
            if (!records) {
                return;
            }
            Object.keys(records).forEach(function(name) {
                const record = records[name];
                if (record.translated !== null && element.getAttribute(name) === record.translated) {
                    element.setAttribute(name, record.orig);
                }
            });
        });
    });
    ptreTranslateTextRecords = new WeakMap();
    ptreTranslateAttrRecords = new WeakMap();
    ptreTranslateQueue.clear();
    ptreTranslatePending.clear();
}

function ptreNoTranslate(html) {
    return '<span class="notranslate">' + html + '</span>';
}
