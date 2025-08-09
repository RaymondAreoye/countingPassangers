let welcomeEl = document.getElementById("welcome-el")
let sevaEl = document.getElementById("seva-el")
let wel = 0
let seva =  wel 

function welcomes() {
  wel = wel + 1
  welcomeEl.innerText = wel
}
function save() {
  let welString =  wel + " - "  
  sevaEl.textContent += welString
  //console.log(seva)
} 
function reset() {
  wel = wel - wel
  welcomeEl.innerText = wel
}
  

