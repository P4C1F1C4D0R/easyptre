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

