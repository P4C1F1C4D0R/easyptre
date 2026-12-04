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
                    'Player: ' + pseudo + ' | Fleet points: <b>' + setNumber(reponse.top_sr_fleet_points) + '</b> | <a href="' + buildPTRELinkToPlayer(playerID) + '" target="_blank">PTRE Profile</a> | <a href="' + reponse.top_sr_link + '" target="_blank">Best Spy Report</a><br><br>'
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
// onDone always receives an object {"g:s:p": html} (empty on failure)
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
            for (const [coords, html64] of Object.entries(reponseDecode.anomalies || {})) {
                anomalies[coords] = decodeBase64UTF8(html64);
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

// This function sends commun data to Team
// Like:
// - Phalanx levels
// And gets Team data back (Hot / DNP players, galaxy events)
// pushData = false: pull only, nothing is sent (no phalanx insert on PTRE side)
function syncDataWithPTRE(mode = "auto", pushData = true) {
    const currentTime = getIGCurrentTS();
    console.log("[EasyPTRE] [DATA] Syncing data" + (pushData ? "" : " (pull only)") + ". IG TS: "+currentTime);
    const teamKey = getConfig('teamKey') || "notk";
    const params = {
        team_key: teamKey,
        cooldown: getConfig('checkForUpdateCooldown'),
        galaxy_api_update_timestamp: getConfig('galaxyAPIUpdateIGTS')
    };

    if (mode == "auto") {
        params.mode = "a";
    }
    if (getConfig('enableBetaMode')) {
        params.beta = 1;
    }

    // Push data to PTRE
    const dataJSON = pushData ? GM_getValue(ptreDataToSync, '') : undefined;
    ptreRequest(urlPTRESyncData, {params: params, body: dataJSON})
        .then(function(reponseDecode) {
            if (reponseDecode.code == 1) {
                consoleDebug("[DATA] Received data from PTRE. TS "+reponseDecode.timestamp);
                // Update Team name
                setConfig('teamName', reponseDecode.team_name);

                // Update highlighted players received from PTRE
                GM_deleteValue(ptreHighlightedPlayers);
                var temp = reponseDecode.player_highlight_array;
                // Convert TS from Unix to IG (ts received is a duration, not a TS)
                Object.keys(temp).forEach(i => {
                    if (temp[i].ts && temp[i].ts > 0) {
                        temp[i].ts += currentTime;
                    }
                });
                GM_setValue(ptreHighlightedPlayers, temp);

                // Update Galaxy Events positions received from PTRE
                const galaxyEventsList = JSON.parse(JSON.stringify(reponseDecode.galaxy_events_array));
                GM_setValue(ptreGalaxyEventsPos, galaxyEventsList);

                // Update configuration
                updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, reponseDecode.last_update_ts);
                setConfigs({
                    lastSharedDataSync: currentTime,
                    lastUpdateCheck: currentTime,
                    galaxyAPIUpdateIGTS: convertUnixTSToIGTS(reponseDecode.galaxy_api_update_timestamp)
                });

                // Update info in menu
                updateHtmlById("ptreLastDataSyncField", getLastUpdateLabel(currentTime));

                // Galaxy page already displayed: re-color PTRE icons with the new data
                if (/component=galaxy/.test(location.href)) {
                    refreshGalaxyHighlights();
                }
            } else {
                addToLogs('[SYNC DATA] ' + reponseDecode.message_debug);
            }
            consoleDebug('[FROM PTRE] ' + reponseDecode.message);
            displayMessageInSettings(reponseDecode.message_debug);
            updateHtmlById("ptreLastDataSyncMessageField", reponseDecode.message_debug);
        })
        .catch(function(error) {
            displayMessageInSettings(getPTRERequestErrorLabel(error));
            updateHtmlById("ptreLastDataSyncMessageField", getPTRERequestErrorLabel(error));
        });
}

// Action: Sync targets
function syncTargets(mode) {
    const currentTime = getIGCurrentTS();
    const ptreStoredTK = getConfig('teamKey');
    var AGRJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    var PTREJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    var targetList = [];
    var targetListTemp;
    var player;
    var nb_private = 0;

    if (ptreStoredTK == '') {
        displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        return -1;
    }

    // Create full target list
    if (AGRJSON != '' && PTREJSON != '') {
        targetListTemp = JSON.parse(AGRJSON);
        var targetListPTRE = JSON.parse(PTREJSON);
        targetListTemp = targetListTemp.concat(targetListPTRE);
    } else if (AGRJSON != '') {
        targetListTemp = JSON.parse(AGRJSON);
    } else if (PTREJSON != '') {
        targetListTemp = JSON.parse(PTREJSON);
    } else {
        targetListTemp = [];
    }

    // Remove private targets from list
    const privateTargetIds = getPrivateTargetIds();
    targetListTemp.forEach(function(item) {
        if (privateTargetIds.has(String(item.id))) {
            //consoleDebug("Ignoring " + item.pseudo);
            nb_private++;
        } else {
            player = {id: item.id, pseudo: item.pseudo};
            targetList.push(player);
        }
    });

    // Sync to PTRE
    ptreRequest(urlPTRESyncTargets, {params: {version: GM_info.script.version, team_key: ptreStoredTK}, body: targetList})
        .then(function(reponseDecode) {
            if (reponseDecode.code == 1) {
                // Rebuild entire local PTRE list (players already in AGR list are skipped)
                const agrJSON = GM_getValue(ptreAGRPlayerListJSON, '');
                const agrIds = new Set(agrJSON != '' ? JSON.parse(agrJSON).map(p => String(p.id)) : []);
                const addedIds = new Set();
                const newPTREList = [];
                (reponseDecode.targets_array || []).forEach(function(incomingPlayer) {
                    const id = String(incomingPlayer.player_id);
                    if (!agrIds.has(id) && !addedIds.has(id) && newPTREList.length < ptreTargetListMaxSize) {
                        addedIds.add(id);
                        newPTREList.push({id: incomingPlayer.player_id, pseudo: incomingPlayer.pseudo});
                    }
                });
                GM_setValue(ptrePTREPlayerListJSON, JSON.stringify(newPTREList));
                var count = newPTREList.length;

                // Update configuration
                setConfig('lastTargetsSync', currentTime);

                // Update info in menu
                displayMessageInSettings(nb_private + ' private targets ignored. ' + reponseDecode.message + ' ' + count + ' new targets added.');
                updateHtmlById("ptreLastTargetsSyncField", getLastUpdateLabel(currentTime));

                // Refresh targets list if displayed
                if (document.getElementById('targetsListDiv')) {
                    displayPTRETargetsList();
                }
            } else {
                displayMessageInSettings(reponseDecode.message);
                addToLogs('[SYNC TARGETS] ' + reponseDecode.message);
            }
            updateHtmlById("ptreLastTargetsSyncMessageField", reponseDecode.message);
        })
        .catch(function(error) {
            displayMessageInSettings(getPTRERequestErrorLabel(error));
            updateHtmlById("ptreLastTargetsSyncMessageField", getPTRERequestErrorLabel(error));
        });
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

