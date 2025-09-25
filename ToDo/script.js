const inputBox=document.getElementById('inputBox');
const listContainerBox=document.getElementById('list-containerBox');

function AddList(){
    if(inputBox.value === ''){
        alert("Add List");
    }else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainerBox.appendChild(li);
       let spen = document.createElement('span');
       spen.innerHTML="\u00d7";
       li.appendChild(spen);
    }
     inputBox.value = '';
     saveData();
}

listContainerBox.addEventListener("click",function(e){
    if(e.target.tagName=== "LI"){
        e.target.className ="check";
        saveData();
    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
})

function saveData(){
    localStorage.setItem("Data",listContainerBox.innerHTML);
}

function getData(){
    listContainerBox.innerHTML = localStorage.getItem("Data");
}

getData();