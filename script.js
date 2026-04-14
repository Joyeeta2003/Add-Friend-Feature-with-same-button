let sta = document.querySelector(".status");
let btn = document.querySelector("button");

let flag=0;
btn.addEventListener("click",function(){
   sta.classList.toggle("checked");
   if(flag === 0){
    btn.innerHTML="Remove Friend";
    flag++;
   }else{
     btn.innerHTML="Add Friend";
     flag--;
   } 
})