const add = document.querySelector("#add");
const text = document.querySelector('h5');
const rmv = document.querySelector("#rmv");

let flag = true;
add.addEventListener('click',function(){
    if(flag){
    text.innerText = "Friends";
    text.style.color="green"
    add.innerHTML = "Remove";
    add.style.backgroundColor ="rgb(225, 225, 235)";
    add.style.color = "black";
    flag = false;
    }else{
    text.innerText = "Stranger";
    text.style.color="crimson"
    add.innerHTML = "Add Friend";
    add.style.backgroundColor ="cornflowerblue";
    add.style.color = "white";
    flag = true;
    }
   
});

// rmv.addEventListener('click',function(){
//     text.innerText="Stranger";
//     text.style.color="crimson";
// })