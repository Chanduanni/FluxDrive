/* 🎬 SCENARIO OPEN
function openScenario(type) {
    if (type === "home") {
        document.getElementById("homeScenario").style.display = "block";
    }
}
let battery = Math.floor(Math.random() * 60) + 20;    
*/

// 🔋 GLOBAL STATE
let randomChance = Math.random();
let battery;
if(randomChance < 0.15){

    // 15% chance low battery
    battery = Math.floor(Math.random() * 11) + 5;

}else{

    // normal battery
    battery = Math.floor(Math.random() * 61) + 20;
}
let power = 3.3;
let cost = 0;
let interruptionShown = false;

// ========================
// 🔄 TOGGLE SYNC (UI ↔ REAL)
// ========================
let realToggle = document.getElementById("chargeToggle");     // hidden (logic)
let uiToggle = document.getElementById("chargeToggleUI");     // visible (UI)

// UI → REAL
uiToggle.addEventListener("change", function () {
    realToggle.checked = this.checked;
});

// REAL → UI
realToggle.addEventListener("change", function () {
    uiToggle.checked = this.checked;
});



// 🔔 SYSTEM ALERT
let lastAlert = "";

function showSystemAlert(message, type) {
    if (message === lastAlert) return;
    lastAlert = message;

    const alertBox = document.getElementById("systemAlert");

    alertBox.innerText = message;
    alertBox.className = "system-alert " + type;

    setTimeout(() => alertBox.classList.add("show"), 10);

    setTimeout(() => {
        alertBox.classList.remove("show");
        lastAlert = "";
    }, 2500);
}


// ========================
// ⚡ MAIN LOOP
// ========================
setInterval(() => {

    let isCharging = realToggle.checked;
    let plug = document.getElementById("plugIcon");
    let plugCard = document.getElementById("plugCardIcon");

    // 🔌 CHARGING LOGIC
    if (isCharging && battery < 100) {

        battery++;   // grade increase 
        cost += 2;

        plug.classList.add("glow");
        plugCard.classList.add("glow");
    
        document.getElementById("statusText").innerHTML =
            'Charging <img src="sustainable-energy.gif" class="charge-icon">';

        document.getElementById("speedText").innerText =
            document.getElementById("ecoToggle").checked ? "Eco Charging" : "Fast Charging";

        // 🎬 MID-INTERRUPTION TRIGGER
        if (!interruptionShown && battery >= 35) {

            interruptionShown = true;

            setTimeout(() => {
                showInterruption();
            }, 3000);
        }

    } 

    else if (battery >= 100) {

        battery = 100;
        realToggle.checked = false;

        plug.classList.remove("glow");
        plugCard.classList.remove("glow");

        // ✅ Charging card
        document.getElementById("statusText").innerHTML =
            'Fully Charged <img src="fully-charged.png" class="charge-icon">';

        //document.getElementById("timeText").innerText = "⏱ Done";
    }

    else {

        plug.classList.remove("glow");
        plugCard.classList.remove("glow");

        document.getElementById("statusText").innerText = "Stopped";
        document.getElementById("speedText").innerText = "--";
    }


    // 🔋 BATTERY UI
    document.getElementById("batteryFill").style.width = battery + "%";
    if (battery === 100) {
        document.getElementById("batteryText").innerHTML =
            '100% <img src="fully-charged.png" class="charge-icon">';
    } else {
        document.getElementById("batteryText").innerText = battery + "%";
    }

    // ⏱ TIME (GLOBAL - ALWAYS RUN)
    if (battery >= 100) {
        document.getElementById("timeText").innerText = "⏱ Done";
    } else {
        let remaining = 100 - battery;
        let minutes = remaining * 2;
        let hours = Math.floor(minutes / 60);
        let mins = minutes % 60;

        document.getElementById("timeText").innerText =
            "⏱ " + hours + "h " + mins + "m remaining";
    }
    
     
    // ⚡ POWER
    power = battery > 80 ? 1.5 :
        (document.getElementById("ecoToggle").checked ? 2.0 : 3.3);

    document.getElementById("powerText").innerText = power + " kW";

    // 🎨 BATTERY COLOR
    let batteryIcon = document.getElementById("batteryIcon");
    let batteryImg = document.getElementById("batteryImg");

    if (battery <= 10) {
        batteryIcon.style.background = "#f60606";
        batteryImg.src = "red.png";
    } 
    else if (battery <= 30) {
        batteryIcon.style.background = "#f95e0a";
        batteryImg.src = "orange.png";
    } 
    else if (battery <= 60) {
        batteryIcon.style.background = "#ffff2f";
        batteryImg.src = "yellow.png";
    } 
    else if (battery <= 99) {
        batteryIcon.style.background = "#64e12e";
        batteryImg.src = "liteGreen.png";
    }
    else {
        batteryIcon.style.background = "#64e12e";
        batteryImg.src = "fully-charged.png";
    }

    // ⚠ ALERT GLOW
    let alertIcon = document.getElementById("alertIcon");
    if (battery <= 30) {
        alertIcon.classList.add("alert-glow");
    } else {
        alertIcon.classList.remove("alert-glow");
    }

}, 2000);





// 🔋 BATTERY CLICK ALERT
document.getElementById("batteryIcon").onclick = function () {

    if (battery <= 15) {
        showSystemAlert("⚠ Battery Critical! Please Charge", "critical");
    } 
    else if (battery <= 30) {
        showSystemAlert("⚠ Battery Low, Plug it", "low");
    }
    else if (battery <= 60) {
        showSystemAlert("⚠ " + battery + "% - Need to charge", "low");
    } 
    else {
        showSystemAlert("🔋 Battery: " + battery + "%", "normal");
    }
};


// 🔔 ALERT POPUP Card
document.getElementById("alertIcon").onclick = function () {
    openAlertPopup();
};

function openAlertPopup() {

    if (battery <= 30) {

        let levelText = document.getElementById("alertLevel");
        let conditionText = document.getElementById("alertCondition");

        levelText.innerText = battery + "%";

        if (battery <= 10) {
            conditionText.innerText = "Critical";
        } 
        else {
            conditionText.innerText = "Low";
        }

        document.getElementById("alertPopup").style.display = "block";
    } 
    else {
        // optional feedback
        showSystemAlert("✅ Battery Normal", "normal");
    }
}



function closeAlert() {
    document.getElementById("alertPopup").style.display = "none";
}


// 🔌 BUTTON ACTIONS
document.querySelector(".plug-btn").onclick = function () {
    realToggle.checked = true;
    interruptionShown = false;

    document.getElementById("plugCardIcon").classList.add("glow");
    document.getElementById("plugCardIcon").innerHTML =
            '<img src="plug-on.png" class="icon-img">';
    
    // ✅ reset nav icon properly
    document.getElementById("navCardIcon").classList.remove("glow");
    document.getElementById("navCardIcon").innerHTML =
        '<img src="maps.png" class="icon-img">';

    closeAlert();

    document.getElementById("autoAlert").innerText = "⚡ Charging started";
    document.getElementById("autoAlert").style.display = "block";
};



document.querySelector(".station-btn").onclick = function () {

    realToggle.checked = false;
    document.getElementById("plugCardIcon").classList.remove("glow");

    closeAlert();

    findStation();

    document.getElementById("autoAlert").innerText =
        "📍 Nearby stations loaded";
    document.getElementById("autoAlert").style.display = "block";

    // ✅ ENABLE BUTTON (ONLY ONCE)
    let btn = document.getElementById("viewMapBtn");
    btn.disabled = false;
    btn.classList.add("active");
};



// ---- 📱 INTERRUPTION -----
function showInterruption() {
    document.getElementById("interruptionBox").style.display = "block";
    // ✅ UPDATE BOTTOM PANEL TEXT
    document.getElementById("interruptText").innerText =
        "⚠ Urgent: Office call — need to leave";
}




// 👉 USER CHOOSES OUTSIDE   -- this right mid-interupt box option two switch outside page
/* 🚗 GO OUTSIDE FLOW */
function goOutside(mode) {

    let home = document.getElementById("homeScenario");
    let outside = document.getElementById("outsideScenario");

    // hide interruption
    document.getElementById("interruptionBox").style.display = "none";

    // stop charging (home)
    realToggle.checked = false;
    document.getElementById("plugCardIcon").classList.remove("glow");

    let chatBox = document.getElementById("outsideChat");

    // 🚀 DIRECT MODE (NO ANIMATION)
    if (mode === "direct") {

        home.style.display = "none";
        outside.style.display = "block";

        // ✅ initial UI
        document.getElementById("outsideStatus").innerText = "🔌 Connected";

        // ✅ BUTTON (IMPORTANT FIX)
        chatBox.innerHTML =
            '<button id="startChargeBtn" class="charge-btn">⚡ Start Charging</button>';

        // ✅ attach click AFTER creation
        document.getElementById("startChargeBtn").onclick = function () {

            this.disabled = true;

            document.getElementById("outsideStatus").innerText = "⚡ Charging Active";
            chatBox.innerText = "⚡ Fast charging started...";

            startOutsideSystem(); // 🔥 START HERE

            document.querySelector(".activity-card")
            .classList.add("activity-glow");
        };

        return;
    }

    // 🧠 NORMAL FLOW (WITH STORY)
    let bubble = document.getElementById("chatBubble");

    if (selectedStation !== "") {
        bubble.innerText = "🚗 Heading to " + selectedStation + " for fast charging ⚡";
    } else {
        bubble.innerText = "🚗 Finding nearby fast charging station...";
    }

    bubble.style.display = "block";

    setTimeout(() => {

        home.classList.add("fade-out");

        setTimeout(() => {
            home.style.display = "none";
            outside.style.display = "block";
            outside.classList.add("fade-in");

            // ✅ same button logic here also
            document.getElementById("outsideStatus").innerText = "🔌 Connected";

            chatBox.innerHTML =
                '<button id="startChargeBtn" class="charge-btn">⚡ Start Charging</button>';     // here.. is the button added 
 
            document.getElementById("startChargeBtn").onclick = function () {

            this.disabled = true;

            // ✅ SHOW BOTTOM LIVE CARDS
            document.querySelector(".outside-bottom").style.display = "flex";

            document.getElementById("outsideStatus").innerText = "⚡ Charging Active";

            chatBox.innerText = "⚡ Fast charging started...";

            startOutsideSystem();

            document.querySelector(".activity-card")
            .classList.add("activity-glow");
        };

        }, 800);

    }, 2000);
}




// 👉 USER STAYS
function stayHere() {

    document.getElementById("interruptionBox").style.display = "none";
    
    document.getElementById("interruptText").innerText = "No alerts";  // ✅ reset

    document.getElementById("autoAlert").innerText =
        "⚡ Continuing charging...";
}


function findStation() {

    closeAlert();

    // stop charging
    realToggle.checked = false;



    // ✅ AUTO ACTIVATE NAV ICON
    let nav = document.getElementById("navCardIcon");

    nav.classList.add("glow");
    nav.innerHTML = '<img src="navIcon.png" class="nav-img">';

    // optional: reset plug icon
    document.getElementById("plugCardIcon").classList.remove("glow");
    document.getElementById("plugCardIcon").innerHTML =
        '<img src="plug-off.png" class="icon-img">';

    // show bottom panel
    document.getElementById("bottomPanel").style.display = "flex";

    let text = "";
    let distance = "";

    if (battery <= 10) {
        text = "⚠ Critical! Nearest station only";
        distance = "1.2 km";
    } 
    else if (battery <= 30) {
        text = "Better charge soon";
        distance = "2.5 km";
    } 
    else {
        text = "Stations available nearby";
        distance = "4.0 km";
    }

    document.getElementById("stationText").innerText =
        text + " • " + distance;
    
    document.getElementById("viewMapBtn").disabled = false;
}

function closeStation() {
    //document.getElementById("stationCard").classList.remove("active");
}



/*---- Bottom card starts here ----*/
function showStationPanel() {

    document.getElementById("panelContent").innerHTML = `
        <h3>📍 Nearby Stations Found</h3>
        <p>Fast Charging Available ⚡</p>
        <p>Distance: 2.3 km</p>

        <button onclick="openMap()">View Stations</button>
        <button onclick="clearPanel()">Close ❌</button>
    `;
}
function clearPanel() {
    document.getElementById("panelContent").innerHTML = "";
}



/* ---- map  ---- */
function openMap() {
    document.getElementById("mapOverlay").style.display = "flex";

    // remove glow after click
    document.getElementById("viewMapBtn").classList.remove("map-glow");
}

function closeMap() {
    document.getElementById("mapOverlay").style.display = "none";
}

// button click
document.getElementById("viewMapBtn").onclick = openMap;


let selectedStation = "";

function selectStation(name) {

    selectedStation = name;

    // close map
    document.getElementById("mapOverlay").style.display = "none";

    // small delay → then chat
    setTimeout(() => {
        showChat();
    }, 800);
}

function showChat() {

    let bubble = document.getElementById("chatBubble");
    bubble.innerText = "💬 Let’s go to nearest station for fast charging 🚗";
    bubble.style.display = "block";

    // after showing → move to transition
    setTimeout(() => {
        goOutside();
    }, 2000);
}


/* --- Main page --- */
function openScenario(type) {

    // 🔻 Hide main page sections
    document.querySelector(".hero").style.display = "none";
    document.querySelector(".interior").style.display = "none";
    document.querySelector(".scenarios").style.display = "none";
    document.querySelector(".header").style.display = "none";

    if (type === "home") {
        // 🏠 Show Home Scenario
        document.getElementById("homeScenario").style.display = "block";
    }

    if (type === "road") {
        goOutside("direct");
    }
}





/* ---- Outside secnario starts ----- */

document.getElementById("outsideScenario").style.display = "none";

let outsideRunning = false;
// let outsideBattery = 90; - replace all this outside or change randomly both ? should not fight each other.
function startOutsideSystem() {

    if (outsideRunning) return;
    outsideRunning = true;

    let status = document.getElementById("outsideStatus");
    let chat = document.getElementById("outsideChat");

    // ✅ Charging already started (triggered by button)
    status.innerText = "⚡ Charging Active";

    document.querySelector(".battery-ring")
    .classList.add("charging-active");

    document.getElementById("slotStatus").innerText = "1 Available";
    document.getElementById("queueStatus").innerText =
        battery < 70 ? "1 Vehicle Waiting" : "No Waiting";

    document.getElementById("networkStatus").innerText =
        "Fast DC Connected";


    let outsideInterval = setInterval(() => {

        let outside = document.getElementById("outsideScenario");

        if (outside.style.display === "none") {
            clearInterval(outsideInterval);
            outsideRunning = false;
            return;
        }

        // 🔋 Charging logic
        if (battery < 100) {
            battery++;
            cost += 5;

            // ✅ ADD HERE (charging running)
            document.querySelector(".charging-card").classList.add("active-card");

        }

        // UI update
        document.getElementById("outsideBattery").innerText = battery + "%";
    
        let degree = battery * 3.6;
        document.querySelector(".battery-ring").style.background =
        `conic-gradient(#00ff99 ${degree}deg, #1c1c1c ${degree}deg)`;
        document.getElementById("outsideTime").innerText = (100 - battery) + " min";
        document.getElementById("outsideCost").innerText = "₹" + cost;
        document.getElementById("outsideSpeed").innerText = "DC Fast";

        // ✅ FULL
        if (battery >= 100) {

            // ev app update
            document.getElementById("evNotifyIcon")
            .src = "after-notify.png";
            evNotifyIcon.classList.add('icon-size')

            // 📱 EV app notification
            setTimeout(() => {

                document.getElementById("evNotify")
                .classList.add("show");

            }, 1500);
             

            // ✅ SHOW COMPLETE NOTIFICATION
            document.getElementById("chargeCompletePopup")
            .classList.add("show");

            navigator.vibrate?.(200);

            setTimeout(() => {

                document.getElementById("chargeCompletePopup")
                .classList.remove("show");

                document.querySelector(".battery-ring")
                .classList.remove("full-charge-glow");

            }, 5000);

            document.querySelector(".battery-ring")
            .classList.add("full-charge-glow");

            document.querySelector(".battery-ring")
            .classList.remove("charging-active");

            status.innerText = "✅ Fully Charged";
            chat.innerText = "🔋 Charging complete";

            setTimeout(() => {
                status.innerText = "🔌 Unplugged";
                chat.innerText = "🔌 Cable removed";

                setTimeout(() => {
                    status.innerText = "🚗 Ready to Go";
                    chat.innerHTML = `
                        <div>🚗 You can start your journey</div>

                        <button id="driveNowBtn" class="drive-btn">
                            🚗 Drive Now
                        </button>
                    `;
                    document.getElementById("driveNowBtn")
                    .onclick = startJourney;
                }, 2000);

            }, 2000);

            document.getElementById("slotStatus").innerText =
                "Charging Complete";

            document.getElementById("queueStatus").innerText =
                "Next Vehicle Ready";

            document.getElementById("networkStatus").innerText =
                "Session Ended";

            clearInterval(outsideInterval);
            outsideRunning = false;
        }

    }, 2000);
}




/* ===== PHASE 8.2 ===== */
function toggleActivityMenu(){

    let menu = document.getElementById("activityMenu");

    if(menu.style.display === "flex"){

        menu.style.display = "none";
    }

    else{

        menu.style.display = "flex";
    }
}


function selectActivity(activity, event){

    event.stopPropagation();

    document.getElementById("userActivity")
    .innerText = activity;

    document.getElementById("activityMenu")
    .style.display = "none";

    // ✅ REMOVE GLOW
    document.querySelector(".activity-card")
    .classList.remove("activity-glow");
}



function startJourney(){

    let car =
    document.querySelector(".outside-car");

    let outside =
    document.getElementById("outsideScenario");

    // 🚗 car animation
    car.classList.add("drive-start");

    // ✨ body glow
    document.body.classList.add("journey-mode");

    // 🎬 transition
    setTimeout(() => {

        outside.style.opacity = "0";

    }, 800);

    // ✅ final screen
    setTimeout(() => {

        outside.style.display = "none";

        document.getElementById("journeyScreen")
        .classList.add("show");

    }, 1800);
}