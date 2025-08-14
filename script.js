let saveEl=document.getElementById("save-el")
let countEl=document.getElementById("count-el")
let count=0
function increment(){
    count=count+1
    //countEl=document.getElementById("count-el").innerText=count
    countEl.textContent=count
    //console.log(count)
}
function save(){
    countStr=count+"-"
    saveEl.textContent+=countStr
    countEl.textContent=0
    count=0
}
