"use strict";
// Session-only display preferences. No browser storage or network requests.
const displayDefaults = Object.freeze({size:100,density:"comfortable",contrast:false});
let displayPreferences = {...displayDefaults};
function applyDisplayPreferences(){
 document.documentElement.style.setProperty("--text-scale", String(displayPreferences.size / 100));
 document.documentElement.style.setProperty("--row-padding", ({compact:"10px",comfortable:"16px",spacious:"24px"})[displayPreferences.density]);
 document.body.classList.toggle("higher-contrast", displayPreferences.contrast);
 for(const input of document.querySelectorAll('input[name="textSize"]')) input.checked = Number(input.value) === displayPreferences.size;
 document.getElementById("rowSpacing").value = displayPreferences.density;
 document.getElementById("highContrast").checked = displayPreferences.contrast;
 document.getElementById("settingsFeedback").textContent = `Text size ${displayPreferences.size} percent. ${displayPreferences.density} rows. Higher contrast ${displayPreferences.contrast ? "on" : "off"}.`;
}
function openSettings(){
 applyDisplayPreferences();
 const dialog=document.getElementById("settingsDialog");
 if(!dialog.open)dialog.showModal();
}
document.getElementById("settingsBtn").addEventListener("click",openSettings);
for(const input of document.querySelectorAll('input[name="textSize"]')) input.addEventListener("change",()=>{const value=Number(input.value);if([100,115,130,150].includes(value)){displayPreferences.size=value;applyDisplayPreferences();}});
document.getElementById("rowSpacing").addEventListener("change",event=>{if(["compact","comfortable","spacious"].includes(event.target.value)){displayPreferences.density=event.target.value;applyDisplayPreferences();}});
document.getElementById("highContrast").addEventListener("change",event=>{displayPreferences.contrast=event.target.checked;applyDisplayPreferences();});
document.getElementById("resetDisplay").addEventListener("click",()=>{displayPreferences={...displayDefaults};applyDisplayPreferences();});
applyDisplayPreferences();
