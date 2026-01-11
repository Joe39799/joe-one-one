//function แบบที่ 1.ไม่มีการรับและส่งค่า
function Hi(){
    console.log("สวัสดีครับ");
}
Hi();              // การเรียกใช้ฟังชั่น

function message(){
    console.log("คุณถูกรางวัลที่หนึ่ง")  
}
message();
function displayName(){
    console.log("เฉลิมเกียรติ สืบค้า");
}
displayName();

  // ฟังชั่นแบบ 2.มีการรับค่าเข้ามาทำงาน

function plusNamber(a){    //a=พารามิเตอร์รับค่าแบบ 1ค่า
    console.log("เลขที่ส่งมาคือ=",a);
}
plusNamber(5);      //5=อากิเม้นที่จะส่งค่าไปให้ พารามิเตอร์ที่ตั้งไว้ 

function plusber(b){
    console.log("ชื่อที่ส่งมาคือ=",b)
}
let z="โจ โจ้ "   //ปกติเร่าเรียกใช้ fแบบ plusber(โจโจ้)ได้เลยเพราะเป็นอากิเม้นที่จะรอส่งไปหาพารา
plusber(z) ;    //แต่เราเอา(โจโจ้)มาเก็บไว้ในตัวแปร z(ตั้งขึ้นมาเผื่อเอาไปใช้ที่อื่นได้)

function Fullname(fname,lname,age){
    console.log("ชื่อจริง=",fname,"นามสกุล=",lname,"อายุ=",age)
}    
Fullname("โจ้","แสนดี",20); //=อากิเม้นครบ3ตัว
Fullname("ดา","บ้านนา");  // ไม่ครบจะใส่ค่าdefalesให้
Fullname("การ");
function add(x,y){
    let totle = x+y; //เอาค่าx+yเก็บไว้ตัวแปร totle
    console.log("ผลบวก=",totle);
}
add(20,10);      //=เรียกใช้ ใส่ค่าอากิเม้นเพื่อส่งไปพารา
add(200,50);

  // f แบบ3.มีการ reture ค่าออกไป อาจเอาไปที่อื่น

function getnameber() {
    return 357999;
}
let mypassword =getnameber();
console.log("รหัสผมคือ=",mypassword)

function getSum(){
    return 100*20;
}    
let result=getSum();
console.log("ผลลัพธ์=",result)

function myAddress(){
    let city = "โคราช"   //เอาโคราชไว้ในตัวแปร city
    return city
}
city=myAddress()
console.log("ที่อยู่ของบ้านผมคือ=",city);
console.log("ที่อยู่คือ=",myAddress());

  // f แบบ 4. มีรับค่าและส่งค่า และ return ค่าออกไป

function setSalary(salary){
    let bonus = 10000;
    return salary+bonus;  //ค่าใน setsalaryจะ=ค่าที่returnออกมาคือsalary+bonus
}  
let totle = setSalary(45000);
console.log("รายได้รวมเดือนนี้=",totle);

function setIncome(salary){
    let commission =5000;
    return salary+commission;
}
let person1 =setIncome(20000);
person1*=0.97      //หักภาษี3%
console.log("รายได้รวมคือ=",person1)

let person2 =setIncome(30000);
person2 *=0.97
console.log("รับรายได้=",person2)

  // f แบบมีค่าเริ่มต้น

function Namehome(fname,lname,home="โคราช"){
console.log("ชื่อ=",fname,"นามสกุล=",lname,"ที่อยู่=",home);
}
Namehome("โจ้","มาดี","น่าน");
Namehome("เจ","มาไกล","ขอนแก่น");
Namehome("เจน","มาดา");    //ไม่ส่งค่าจังหวัดให้จึงไปใช้ค่าเริ่มต้นในพาราทีหำหนดให้

function Employee(name,department,salary=20000){
console.log("ชื่อ",name,"แผนก",department,"เงินเดือน=",salary)
}
Employee("โจ้","ขาย",30000);
Employee("เจ","โปรแกรมเมอร์",40000);
Employee("เจน","บัญชี");   // เงินเดือน=20000เท่าค่าเริ่มต้น 

   // ขอบเขตตัวแปร

let a = 100;   //ต้วแปรนอก f จะแสดงผลทั้งในและนอก f=global variable 
let b =80;
let x = 1000;

function showdata(){
    let a = 70;
    let c = 50;     //ตัวแปรอยู่ในฟังชั่นจะแสดงผลเฉพาะใน f= local variable
    let d = 25;     //=แสดงงในวงเล็บ{เท่าน้ัน}
    console.log("a ในฟังชั่น =",a)
    console.log("ิc ในฟังชั่น =",c) 
    console.log("d ในฟังชั่น =",d) 
    console.log("x นอกฟังชั่น=",x) //เอาจากนอกfมาเรียกในfได้เพราะx=global 
   
}
showdata();
console.log("a นอกฟังชั่น =",a) 
console.log("b นอกฟังชั่น =",b)  //console.log("c ในฟังชั่น=",c)







       




  
    

