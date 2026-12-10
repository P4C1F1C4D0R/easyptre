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

