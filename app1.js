let name="เจ เจ",age=19;                    //การสร้างตัวแปรและกำหนดค่าให้โดยมีletนำ
                                  //ตัวแปรห้ามซ้ำคำสงวนแต่ถ้าจำเป็นให้มี _ หรือ$ (ดอลล่า)  
console.log(name);                                //ให้แสดงผลในเบราเซอร์ส่วนconsole
console.log("อายุ=",age);                                   //ใส่ข้อความขยายให้ได้
                                //ให้แสดงผลในหน้าเว็บ
name="เจ เจนนี่";                                //เราจะเปลี่ยนชื่อให่ม   let=เปลียนค่าได้
console.log(name)                                       //การเปลี่ยนชื่อหรือค่าตัวแปร
const vat=0.07                                    //constนำ=ให้เป็นค่าคงที่เปลี่ยนไม่ได้
console.log(vat);
                          //vat=0.08 //ค่าจะไม่เปลี่ยนให้เหมือนชื่อเพราะมีconts(ค่าคงที่)
                                                    //ชนิดข้อมููล จะคล้ายของpython
let money=  500;                                                 //number(int)
let price= 80.5 ;                                              //number float
let name1 ="่ja ja"

console.log(money);
console.log(price);
console.log(name1);
console.log(typeof(money));                           //typeof=การเช็ดtypeของตัวแปร
console.log(typeof(name1));
                                              //การแปรงชนิดข้อมูลข้อความเป็นตัวเลข
let age1 =parseInt("20.5");      //ในวงเว็บถือว่าเป็นข้อความ parseint=เปลี่ยนข้อความเป็นnumber int=จำนวนเต็ฒ
let age2 =parseFloat("19.5");                               //เปียนเป็นทศนิยม
let age3 =+ ("15.5")                                // +เป็นตัวเปลียนให้ได้เลย
console.log(age1)
console.log(age2)
console.log(age3)
console.log(age3+30)                               //เปลียนแล้วคำนวนทางคณิตได้เลย
                                                   //การเปลียนตัวเลขเป็นข้อความ
let price1 =50                                       //จะไม่มีการเปลียน
let price2 =60 +""                                          //วิธีที่1
let price3 =70  .toString();                                 //วิธี2
console.log(price1)
console.log(price2)
console.log(price3)











