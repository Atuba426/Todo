

 

  let btn=document.querySelector("button");


let inp=document.querySelector("input");
inp.addEventListener("keydown",function(event){
  if(event.key==="Enter"){
    addTask();
  }
});
function addTask(){
  if(inp.value=== ''){
    alert('First Add your Task');
} else {
let ul=document.querySelector("ul");


  let item= document.createElement("li");
  item.innerText=inp.value;
  ul.appendChild(item);
  inp.value="";
  let delbtn=document.createElement("span");
delbtn.innerText='\u00d7';
item.appendChild(delbtn);
ul.appendChild(item);
inp.value="";
saveData()
}
};

let listContainer=document.getElementById("list-container");
listContainer.addEventListener("click",(el)=>{
  if(el.target.tagName=="LI"){
    el.target.classList.toggle("checked")
    saveData()
  }
  else if (el.target.tagName=="SPAN"){
    el.target.parentElement.remove()
    saveData()
  }
   
  
});
function saveData(){
  localStorage.setItem("tasks",listContainer.innerHTML)
}
function showData(){
 listContainer.innerHTML=localStorage.getItem("tasks");

}
showData();