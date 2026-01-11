  /** javascript Objec
   * let ตัวแปร={ name : value ,name : value}
   * การเข้าถึง = ชื่ิตัวแปร.name  คล้าย dic ในpython
   */
let product ={
    name : "เม้าส์" ,
    price : 1500,
    color : "red",
    size : "M",
    category : "it",
    
    displayProduct(){    
        return"ชื่อสินค้า ="  +this.name +  "ราคาสินค้า ="  +this.price+"สีสินค้า ="  +this.color ;
    }  
};
console.log(product.displayProduct());  //แสดงผลคั้งเดียวจบ
console.log("ชื่อสินค้า=",product.name);
console.log("ราคาสินค้า=",1500,"บาท");
console.log("สีของสินค้า=","สี",product.color);
console.log("ขนาดของสินค้า=",product.size);
console.log("หมวดสินค้า=",product.category);
 //ถ้าแบบarrey console.log(product.name) ทีละตัว
 //การใช้ confirm =สร้างปุ๋มคลิ๊กใน html

function acceptdata(){
    let result = confirm("คุณต้องการให้โอนเงินเข้าบัญชีโดยอัตโนมัติหรือไม่?");
    if(result){
        console.log("โอนเงินอัตโนมัติเรียบร้อย");
    }else{
        console.log("ยกเลิกการโอนโดยอัตโนมัติ");
    }
}
     //การเข้าถึงหรือเชือม java กับ html css ต้องดูcodทั้งhtmlให้สัมพันกับjava
     // .getElementByIdใช้กับ Idเท่านั้น  ,querySelector=Class
     // การใช้ java เปลี่ยนเนื้อหาใน  html


const title = document.getElementById('demo');
const title2 = document.getElementById('cemo');
const content = document.querySelector('.bemo');
const dodee =document.getElementById('thainame');

function displayText(){

    title.innerText="โจโจ้";
    title2.innerText="เจ เจ เรียน ai";
    content.innerText="เจนนี่เรียนอยู่ ม.2";
       //การใช้  javaกับ style css
    title.style.color="blue";
    title.style.backgroundColor="yellow";
    title.style.fontSize="40px";

    title2.style.color="red";
    title2.style.backgroundColor="yellow";
    title2.style.fontWeight="bold";
    title2.style.fontStyle="italic";
    title2.style.fontSize="25px";

    content.style.color="blue";
    content.style.fontSize="20px";
    content.style.fontWeight="br";
    dodee.style.color="yellow";
    dodee.style.backgroundColor="red";
}


    // let ใช้เรียกตัวแปรในกลุ่มที่ไว้ประมวลผลหรือการคำนวน
    // cons=ใช้แบบเปลี่ยนชื่อ ค่าที่คงที่

function changeName(){
    const nametag=document.getElementById("thainame");
    if (nametag.innerText==="เฉลิมเกียรติ"){
        nametag.innerText="โจ โจ้";
    }else{
        nametag.innerText="เฉลิมเกียรติ";
    }
}

   // DOM Node =Document Object Model

    const textAll =document.querySelectorAll('p'); //ดูเทรคทั้งหมดว่าเป็นรูปแบบไหน
    console.log(textAll);  //=แสดงทั้งหมดจะอยู่ในรูป arrey(list)
   
    console.log(textAll[0])   //แสดงในconsole=รูปแบบ+ชื่อที่ตั้ง
    console.log(textAll[1]) 
    console.log(textAll[1].innerHTML); // เป็นแบบไม่อยากดูรูปแบบแต่ดูผล
    console.log(textAll[4].innerHTML);
    let message=textAll[5].innerHTML;//=เก็บไว้ในตัวแปรแล้วเอาตัวแปรมาแสดง[5แทน]
    console.log(message) ;

        // การสร้างแทรคให่ม  (id  <u>)=node แม่

    const menu =document.getElementById('menu'); 
    let count = 1; 
    function additem(){
       const item =document.createElement('li'); //createElement=สร้าง elementใหม่(li)=nodeลูก
       item.innerText ="รายการที่"+(count++);  //ตัวแปรitem(li)=แสดงข้อความ itemsหน้าจอ
       menu.appendChild(item);   // .appendchild=สร้างnodeลูกไปต่อnodeแม่=(ul)
    }

    
           //การลบรายการออก(ต้องการลบรายการ2)
    const mainmenu =document.getElementById("menu1");
    const  myitem =document.getElementById("item2");
  

    function deleteitem(){
        mainmenu.removeChild(myitem); //.removeChild=การลบ

    }
          //การแทนที่รายการ(รายการ4)  

    const itemB=document.getElementById("item4");
    const newitem=document.createElement("li")  //create=การเพิ่ม
    newitem.innerText="ลาบ";
    
   

    function replaceitem(){
        menu1.replaceChild(newitem,itemB);
    }  
      
   
        
      
       
    

     





