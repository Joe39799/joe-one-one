function welcome(){
    alert("ยินดีต้อนรับเข้าสู่หน้าเว็บของเรา");     //เรืิมใช้ event onload
}
function hightlight(obj){
    obj.style.background="yellow";
}

function unhightlight(obj){
    obj.style.background="red";
}


function getmenu(){
    const menu=document.getElementById("menu");
    const display=document.getElementById("display");
    console.log(menu.value);
    console.log(display);
    display.innerText=menu.value;

}

function hightlight1(menu1){
    menu1.style.background="yellow";
}

function unhightlight1(menu1){
    menu1.style.background="green";
}
function hightlight2(menu2){
    menu2.style.background="red";
}
function unhightlight2(menu2){
    menu2.style.background="blue";
}
      //การใช้ event .aadEventlistener
const menu=document.getElementById("menu");
const display=document.getElementById("display")

menu.addEventListener("change",getmenu)
function getmenu(){
    display.innerText=menu.value;
   
}

const name1=document.getElementById("joe");
//const display1=document.getElementById("display");
joe.addEventListener("change",name1)
function getname1(){
    joe.innerText=name1.value

}
const btn=document.getElementById("btn");
btn.addEventListener("click",showwelcome);
function showwelcome(){
    alert("ยินดีต้อนรับสู่การเรียน");
}










