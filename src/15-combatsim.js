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
