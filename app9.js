  // arrow function =เขียนโค๊ดได้สั้น กระชับ
    //=> เริ่ม ES6
    //แบบเดิม
function fullname(fname,lname){
    return fname+lname
}

console.log(fullname("chalerm",   "subkha"));

 // แบบใหม่ =arrow

 fullname=(fname,lname,age)=> fname+lname    //  => เป็นเหมือนคำสั่ง return
  console.log(fullname("joe","subkha"));

  Setage=(age)=>"อายุ ="+age
  console.log(Setage(20));

Myname=(fname,lname,age,address) => fname+lname+age +address  
    

 console.log(Myname("joe","subkha",20,"โคราช"));
    //ถ้าพารามิเตอร์เยอะให้ทำงานร่วมกับ object( dict ใน python)=อ่านโค๊ดง่าย

    const customer={
      username : "เจ เจ",
      age: 20,
      address :'ขอนแก่น',

    }
console.log(customer);       //อีกแบบ=เก็บในตัวแปรอีกที ถ้าตั้งเหมือนใส่ตัวเดียวได้


const username ="เจ เจ"
const age = 20
const address = "ขอนแก่น"       // ถ้าตั้งเหมือนกันใส่ตัวเดียวได้
const customer1 ={           // cons customer1
    username1  : username,    //   username,
    age1  : age,             //    age,
    address1 : address        //   address,
}

console.log(customer1);       // หรือเขียนแบบบันทัดเดียว

const customer2={username,age,address}
console.log(customer1)

    //การทำชุดข้อความยาวๆให้ขึ้นบันทัดใหม่โดยใช้เครื่ิองหมาย `` โดยกดปุ๋ม Altค้างไว้แล้วกด96 แล้วปล่อยปุ๋ม
     //เพราะ '' หรือ  "  "   ที่แสดง ข้อความใช้ได้เฉพาะแสดง 1บันทัดเท่านั้นขึ้นบันทัดใหม่ใช้ไม่ได้                         
    const Home =`ชื่อลูกค้า :เด็กหญิงเจนนี่
    ที่อยู 141/3 ถ.เดินดี อ.เมือง จ.นนทบุรี
    เบอร์โทร =121212`
    console.log(Home);
     
    //การแทรกค่าตัวแปรในชุดข้อความ
     
const Home1=`ชื่อลูกค้า : นายเจ เจ
ที่อยู่ 100 ถ.ลาดยาง อ.เมือง จ.สิง
โทรมา= 222222`
let seename ="นาย โจ้"
let city ="อุดร"
let tel =333333

const Home2 =`ชื่อลูกค้า :${seename}
ที่อยู่ ${city}
โทรหา = ${tel}`
console.log(Home2);

 //การกระจายสมาชิกใน array มาใช้งานโดยใช้ ... หน้าตัวแปร= spread operator

const num1 =[100,200,300] 
const num2 =[10,20,...num1]
console.log(num2);

const colors = ["ดำ","แดง","เขียว"]
const mycolors = ["ขาว","ส้ม",...colors]
console.log(mycolors);

const newcolors =["ม่วง","ฟ้า"]
mycolors.push(...newcolors);              // .push=การเพิ่ม=แค่ตัวเดียวจึงเติม ... =ตัวกระจาย
console.log(mycolors);




summation =(x,y)=>{
  return x+y
}
console.log(summation(50,100));
console.log(summation(350,300));

//  Rest parameter = ... ใน function =,มีพาราหลายตัวโดยที่ไม่ต้องแสดงแต่แรก

summation1 =(...numberArrey)=>{      //...กระจายเลขที่เป็น arrey หลายจำนวน
  let total = 0                     // =ให้ค่าเริ่มต้น =0
  for(let number of numberArrey)  total += number  //สร้างตัวแปร numberของnumberarrey เ้าทาบวกแบบวน loop
  return total         //= เริ่มที่ 0+ ,500, +1000, +500,+ตามพารามิเตอร์ที่ใส่
}

console.log(summation1(500,1000));
console.log(summation1(500,1000,500));
console.log(summation1(500,1000,500,333));
console.log(summation1(500,1000,105,508,20000));
 
 // การสลายโครงสร้าง Destructuring

 const colors1 = ["เขียว","แดง","เหลือง"] 
 //const [green,red,yellow] =colors1    //สร้างตัวแปร green=เขียว, ...=3 ตัว
  
 const [green,,] = colors1
 const [,red,] =colors1
 const [,,yellow] =colors1
 //const [green,,yellow] =colors1


 console.log(colors1);
 console.log(green);
 console.log(red);
 console.log(yellow);

 const colors2 = ["ดำ","ขาว","น้ำเงิน"] //=มี3สีแต่เราเก็บในตัวแปรแค่ 2 =เรียกตัว2ไม่ได้
 const [blue,,black]= colors2

 console.log(colors2);
 console.log(blue);
 console.log(black);

 const product ={              //object =dictpython
     productName : "คอมพิวเตอร์",
     price : 10000 ,
     stock : 10                         

 }

const name1 = product.productName       //ใช้ในรูปแบบเดิม
const price = product.price
const stock = product.stock

console.log(product);
console.log(name1);

       // ใช้รูปแบบใหม่ สลาย

const product1 = {
  productName1 : " ipad" ,
  price1 : 2000 ,
  stock1 : 5
}                             
//const {productName1 : pro ,price : pri , stock : st} =product1
//  pro=ตัวแปรเก็บค่าของproductName1,....จะให้ดีตั้งตัวแปรเหมือน ตัวคุณสมบัติเช่น
//const {productName1 : productName1, price1 : price1, stock1 : stock1} =product1

const {productName1,price1,stock1} =product1   //ตั้งงเหมือนกัน=เขียนอันเดียวได้เลย
console.log(product1);
console.log(productName1);
console.log(price1);
console.log(stock1);

// default parameter =การกำหนดค่าเริ่มต้นให้หับพารามิเตอร์

getDataCustomer = (customerName,customerAddress= "กรุงเทพ") =>{

    // if(!customerAddress){
    // customerAddress = "กรุงเทพ"     //=ถ้าไไม่ใส่พาราที่อยู่ให้อยู่ในค่าเริ่มต้นคือกรุงเทพ
    // = ถ้าไม่ใส่ค่าเริ่มต้นพาราต้องมาเช็ด if ! =ถ้าไม่

  const  address  =`ชื่อลูกค้า : ${customerName}
  ที่อยู่ ${customerAddress}`
  return address
}
console.log(getDataCustomer("โจ โจ้","โคราช"));
console.log(getDataCustomer("เจ เจ","ขอนแก่น"));
console.log(getDataCustomer("เจนนี่"));          //ไ่ม่ใส่พารา=ให้อยู่ที่ค่าเร่ิ่มต้น

  //การแปรง arrey เป็น strinng

  const data =[100,200,300,true,"การดา"]
  console.log(data) 
 
  console.log(data.join())     //ทำให้เป็น string  แล้วไปแสดงใหม่ จะขั้นด้วย ,
                             //ถ้า .join()=ขั้นด้วย , ถ้า .join("|")=จขั้นด้วยสัญญาลักษณ์ที่ใส่ใน ""

  console.log(data)            // เป็น arrey คืนได้

    //การต่อ arrey

  const data1 =[10,20,30,"ไก่"]
  const data2 =[22,33,"jo"]
 const  alldata = data1.concat(data2)     // concat = การต่อ arrey แล้วเป็นข้อความด้วย
 console.log(alldata)                 //=เอา data1 แล้วต่อด้วยdata2
  
   // push = เอาสมาชิกไปต่อท้ายใน arrey

const data3 = [5,6,7]  
console.log(data3); 
data3.push(100)               //=การเพิ่มทีละตัว และเพิ่มทีละตัวได้เรื่อยๆ
console.log(data3)
data3.push(200)
console.log(data3)
  //data3.push([10,20,30])     // เพิ่มทีละหลายตัวได้กรณีเป็นชุดที่อยู่ในรูป arrey
console.log(data3)           // แต่ต้องใส่ ... แสดงการกระจายด้วย ถ้าไม่ใส่จะแสดงในรูป arrey
data3.push(...[70,80,90])
console.log(data3)

  // pop = เอาสมาชิกตัวสุดท้ายออก   

data3.pop()
console.log(data3)
data3.pop()
console.log(data3)

  // shift= เอาสมาชิกตัวตัวหน้าออกทีละตัว  unshift = เพิ่มสมาชิกตัวหน้า

data3.shift()
console.log(data3)
data3.shift()
console.log(data3)
data3.unshift(999)
console.log(data3)
data3.unshift(...[888,777])
console.log(data3)

 // splice = ลบสมาชิกช่วงกลาง ต้องระบุตำแหน่งที่จะลบและจำนวนที่จะลบ

const data4 = [1,3,5,7,9,11,13,15]   // 1 คือตำแหน่งindex ที่จะลบ 3 = จำนวนตัวที่จะลบ = 3,5,7
console.log(data4)
data4.splice(1,3) 
console.log(data4)
data4.splice(2,2,999)              // =ลบ index ที่ 2 จำนวน 2 ตัว และเพิ่มสมาชิกเข้าแทนโดยบอกค่าไปได้เลย
console.log(data4)

  // slice = การดึงสมาชิกมาใช้

const data5 = [10,20,30,40,50,60,70]
console.log(data5)                  //= เราจะดึง index ที่ 1(20) ถึงindex 3 =20,30,40 แต่การระบุ
const Xdata5 = data5.slice(1,4)     // index 3 ต้องระบุเลขก่อนถึง 4 จึงเท่ากับเลข 3 ตามหลักlist
console.log(Xdata5)               // X= ตัวแปรเก็บค่า data5 ที่ที่ทำการ slice
 

  





