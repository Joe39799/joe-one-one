//if statment =if(เงื่อนไขเป็นจริง){
//                 }
let age =20;
let age1=15
let age2=13
let age3=10
if(age>= 15){
    console.log("คุณเป็นวัยรุ่น")
}
if(age1>=15&&age1<=23){
    console.log("คุณเข้ามหาลัย")
}
if(age2>=16 && age2<=22){    //ไม่แสดงผลเนื่องจากผิดเงื่อนไข
    console.log("คุณเป็นเยาวชน")
}
if(age2>=16 || age2<=22){ //เข้าเงื่อนไข1ตัว ไม่เข้า1ตัว แต่รันได้เพราะใช้ หรือ||
    console.log("คุณเป็นเยาวชน")
}
if(age3 !=5){      // != มีความหมาย ไม่เท่ากับ
    console.log("ไม่สามารถเข้าชมฟรีได้") //ตัวแปรอายุุ10แต่เงื่อนไขเราอายุไม่=5เข้าไม่ได้
}
let Balance =1000;    // balance=ยอดเงินคงเหลือ
let Withdraw =500;  //withdarw=ถอนเงิน    
  
if(Withdraw <= Balance){
    console.log("คุณถอนเงินไ้ด้=",Withdraw)
    console.log("ยอดเงินคงเหลือ=",Balance-=Withdraw)
}
let Balance1 =2000;//ถ้ากด2000จะแสดงผลที่ if=ถอนได้
let withdarw1 =2500;//กดถอน2500ผลเลยไปแสดงที่else=เงินไม่พอ
if(withdarw1 <= Balance1){
    console.log("ถอนเงินไ้ด้")
}else{                        //ถ้าเป็นelseเขียนต่อ } เลย
    console.log("ยอดเงินไม่พอ")
}
//แบบ if หลายเงื่อนไข
let score =80;
if(score >=80){        //เงื่อนไขแรกผ่าน=ไม่ตองเช็ดเงื่อนไขอื่น
    console.log("ได้= A"); //Aไม่ใช่ตัวแปร("ได้=",A)จึงเขียนไม่ได้หาAไม่เจอ
}
else if(score>=70 && score <79){
    console.log("ได้= B");
}                       // else if=ขึ้นบันทรรดใหม่
else if(score>=60 && score<69){
    console.log("ได้= C")
}
else if(score>=50 && score <60){
    console.log("ได้= D")
}else{                   // else=เขียนต่อเลย
    console.log("ได้= F")
}
// การเขียน if else แบบลดรูป =ternary operator
let scores = 55;
let pass = scores>50 ? "ผ่านเกณท์" : "ไมผ่านเกณท์";
console.log(pass) //?คือ(ใช่ไหม=ใช่=ผ่าน),, :=ถ้าไม่=ไม่ผ่าน //    ?=if  :=else 
             
// การเขียน if ซ้อน if 
let age4 =16;         //ตัวแปรกำหนดค่าไว้
if(age4<=15){        //เงื่อนไขหลักเป็นจริงหรือไม่ ถ้าจริง=ไปต่อเพื่อเช็ดเงื่อนไขย่อย
    if(age4==15){
        console.log("ม.3");
    }
    else if(age4==14){
        console.log("ม.2")
    }
    else if(age4==12){
        console.log("ม.1")
    }else{
        console.log("ประถม")
    }
}else{
    console.log("ม.ปลาย")    //elseหลักคู่ if หลัก
}
     //Switch(if);Case.(console.log)./.default(else)
let info =0                             //0=ปิดไฟ  1=เปิดไฟ
let light;
switch(info){           //...if(info==0); else if(info==1)
    case 0: light ="เปิดไฟ"        //..console.log("เปิดไฟ")
    break               // เมื่อเจอเงื่อนไขที่ทำตามตัวแปรแล้วให้หยุด
    case 1:light = "ปิดไฟ"         //..console.log("ปิดไฟ")
    break
    default:light ="ไม่พบข้อมูล"            //.ไม่เจอเงื่อนไขเลย
}
console.log(light);             // เอา lightมาเช็ด
//ตัวอย่างโปรแกรมเลขคู่ /เลขคี่
let z= 49;
if (z % 2 ==0){
    console.log("เป็นเลขคู่")

}else{
    console.log("เลขคี่")
}
let M=50 , N =50
if(M>N){
    console.log("M มีค่ามากสุด")
}
else if(M < N){
    console.log("Nมีค่ามากสุด")
}else{
    console.log("M มีค่าเท่ากับ N")
}










            





 












