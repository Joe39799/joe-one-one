// for loop= for(ค่าเริ่มต้นของตัวแปร;เงื่อนไข;ค่าเปลี่ยนของตัวแปร)
// for(let i=1;i<=5;i++){}
// คำสั่งเมื่อเงื่อนไขเป็นจริง
//forใช้สำหรับการรู้จำนวนรอบ
for(let count =1;count<=5;count++){ //+2คือเพิ่มทีละ2
    console.log("hello");
}       
      // while loop=ไม่รู้รอบถ้าเป็นจริงทำไปเรื่อยแต่สั่งเบรดได้ ไม่ต้องกำหนดตัวแปรได้
let num =1;
while(true){
    if(num===8)break;
    num++;
    console.log(num);
}
for(ber =1;ber<=10;ber++){
    if(ber==5)break;    // การใช้ breakรอบ5=6,7ไม่ต้องทำค่อ
    console.log("ได้=",ber);
}
console.log("จบโปรแกรม")
for(bath =1;bath<=6;bath++){
    if (bath==3)continue;   //=ข้ามรอบนี้นอกนั้นทำ
    console.log("เป็น=",bath)
}
console.log("จบ")
     //null ,undefined ,NaN
let a ;          // ประกาศตัวแปรแต่ไม่ใส่ค่า
console.log(a);   //a=undefiend(ค่าเริ่มต้น)
let b=null;     //null=ไม่มีค่าอะไรเลยแต่ถ้านำไปเปรียบเทียบตัวมันจะกลายมีค่าเป็นfalse  
if(!b){
    console.log("b is null");
}else{
    console.log("b not null");
}
let c =10+"ก";      //เป็นเลข+ข้อความ=ได้ค่าเป็นNaN
console.log(c);
let d =10-"ข";      //ทำไม่ได้=NaN=not a number
console.log(d);


