 // การวน loop array มี  for ,for if, for Eack , for of

 const data = [10,20,30,40,50]
 console.log(data[0])            // การดึงดูสมาชิกทีละตัว
 console.log(data[2])
 
 for(let i = 0 ; i < data.length; i++){
    console.log(data[i]);
 }  

const data1 = [1,2,3,4,5]                      // for
for(let i = 0; i < data1.length; i++){  
console.log(`ลำดับที่ ${i} = ${data1[i]}`);    
}

const data2 = [100,200,300,400,500]
for(let n = 0 ; n <=data2.length; n++){       // for if พ่วงการใช้ break
    if(data2[n] >= 300) break
    console.log(`ลำดับที่ ${n}= ${data2[n]}`);
}

const data3 = [3,5,7,9,11,13,15]
for(let k = 0 ; k <data3.length; k++){       // for if พ่วงการใช้ continue
    if(data3[k] === 9) continue
    console.log(`ลำดับที่ ${k}= ${data3[k]}`);
}

const data4 = [2,4,6,8,10]         // ใช้ break,continue ใน if ไม่ได้ เขียน มี if ได้
data4.forEach(e =>{ 
                    // .forEach = วน loop ,e=element=ย่อได้ ใช้ง่าย
    console.log(e)                 
})

const data5 = [11,21,31,41,51]
data5.forEach(e =>{
    if(e >=41){
        console.log("สวัสดีทุกท่าน")
    } 
    console.log(`สมาชิกใน array data5 = ${e}`) ;    
});

const data6 = [11,22,33,44,55]
let sum = 0
data6.forEach(e =>{          // = ผลรวมเลขในแต่ละรอบ
    sum+=e
    console.log(`ผลรวม = ${sum}`)
});


  // for of =for loop + for if   =ใช้  break , continue ได้

  const data7 = [12,24,36,48]
  for (const e of data7){
    console.log(`สมาชิก array data7 = ${e}`);
  }

const data8 = [13,23,33,43]
for(const e of data8){
    if(e >= 33) break
    console.log(e)
}

const data9 = [1,2,3,4,5,6,7]
for(const e of data9){
    if ( e === 4) continue
    console.log(e)
}

 // การค้นหาข้อมูลใน array
 // indexOf(ข้อมูล)=ผลการค้นหาจะได้ตำแหน่ง index ถ้าไม่เจอได้ = -1
 //find(ข้อมูล)=    "..........." =ข้อมูลที่มีในarray, "......." = undefined
 //find Index(ข้อมูล)="........"=ตำแหน่ง Index , "....." = -1
 
 const colors = ['แดง','เขียว','น้ำเงิน','ม่วง','ขาว']
 console.log(colors)
 //const index = colors.indexOf('แดง')
 const index = colors.indexOf('ขาว')
 //const index = colors.indexOf('ดำ')
 console.log(index) 

 const search = colors.find( e => e==='เขียว') 
 console.log(search);

 const fould = colors.find( e=> e==='เหลือง')
 console.log(fould);

 const keeb = colors.findIndex(e => e==='ม่วง')
 console.log(keeb);
                   //  สรุป indexOf ให้ผล = findIndex

 // array .mab = การให้ arrayก้อนที่1 ทำอะไร แล้วได้ array ก้อนที่2 ออกมา

 const number = [1,2,3,4]
 const newnumber = number.map( e => e*2)       // สมาชิกจะเหลือเท่าเดิม
 console.log(number);
 console.log(newnumber);

const number1 =[2,4,6,8]
const newnumber1 = number1.map( e=> e**2)   //   e**2 =  e*e = e ยกกำลัง2
console.log(number1);
console.log(newnumber1); 

const thaidata = ['ผนตก','แดดออก','ฟ้าคะนอง','พายุ','หมอก','อากาศดี','มืด']
console.log(thaidata);

const showthaidata = thaidata.map((e ,i) =>{     // การ mapข้อมูล กับเลข
    return ` วันที่ ${i+1} , มีสภาพอากาศ = ${e}`
} )
console.log(showthaidata);

const dataDay = [
    { day :'01/05/2568', weather : 'แดดร้อน' , temp : 30},
    { day :'02/05/2568', weather : 'ฝนตก' , temp : 25},
    { day :'03/05/2568', weather : 'หมอกลง' , temp : 20},
]

const showdataday = dataDay.map( e => e.weather)   //=ได้ value 
//const showdataday = dataDay.map( e =>e.temp)
console.log(showdataday);

// array filter ตัวคัดกรองที่ผ่านเงื่อนไข ส่ง arayไปคัด ได้มาไปเก็บในตัวแปรตัวใหม่
//  จะไได้ค่าทาง ตรรกศาสตร์   ได้ array ก้อนใหม่

const data10  = [15,25,35,45,55,65]         //  => คือ call black function
const resalt = data10.filter( e =>{
    return e>35
})
console.log(data10);
console.log(resalt); 

const data11 = [17,27,37,47,57,67]
const canresalt = data11.filter( e => e>37)  // เขียนลดรูปได้
console.log(canresalt);

const data12 = [
    {name :'เจ เจ' ,salary : 50000 , department : 'โปรแกรมเมอร์'},
    {name :'เจน เจน' ,salary : 40000, department : 'บัญชี'},
    { name :'เจด เจด' ,salary : 35000 , department : 'ฝ่ายขาย'},
    { name :'เจีย' ,salary : 30000 , department : 'การตลาด'},
    { name :'โจ โจ้' ,salary : 35000, department : 'โปรแกรมเมอร์'}
]      
const show= data12.filter(e=>e.salary>30000).filter( e=>e.department==='โปรแกรมเมอร์')
console.log(show);      // สามารถตรวจเงื่อนไขได้มากกว่า 1 อันนี้ตรวจ 2 เงื่อนไข
                        //  สมาชกจะเหลือตามเงื่อนไข

// array reduce = นำ array มาทำอะไรแล้วได้ผลการทำมา = array มา 1 ก้อน
// array.reduce  = หาผลบวกของแต่ละตัวของสมาชิก โดยกำหนดให้มีค่าเริ่มต้นด้วย
// array.reduce (( ค่าที่ถูกประมวณผล , e)  =>{} , ค่าเริ่มต้น) //, ค่าเริ่มต้น total=0

const data13 = [10,20,30,40]                //= การเขียนลดรูป
const total = data13.reduce(( e,value)=>e+value,0)    // 0= ค่าเริ่มต้น
console.log(`ผลรวมของตัวเลข=${total}`)


  // ที่มาจาก การเขียนเต็ม   (ค่าเริ่มต้น) 0+e1=valua1( 0+10) ,10+e2=10+20=value2(30)
                                         // ไปเรื่อยๆตามสมาชิก ( e ที่มี)

  const data14 = [20,20,30,40]                   //= การเขียนเต็ม
 const summation = data14.reduce((value,e) => { 
    const total = e+value
     return total                    
  },0)              // 0 ตัวนี้=valueเริ่มต้น(0) ,  0+e(1)  =20 =total ไปเป็น value1             
                   // value1+e2(20) =20+20=(40 )=total ไปเป็น value2
                    // value2+e3(30) =40+30=(70) =total ไปเป็น vsalue3
                    // value3+e4(70) =70+ 40(110) = total =ผลรวมสุดท้ายที่ใช้  e     
  console.log(summation)    // (e) ตัวที่ 4 ครบจำนวน = 110
 
   // ทำงานกับ object(dict)        cart=ตะกล้า

const cart = [                         // ใส่ [ ]เพราะเป็น array
    { name : 'กระเป๋า', price : 500} ,
    { name : 'กระปุุก', price : 200} ,                               // {  } object(dict)
    { name : 'ipad', price : 1000} ,
    { name : 'หนังสือ', price : 100} 
]    
const summation1 = cart.reduce((value,e) =>e.price+value,0)
console.log(`ลูกค้าชำระเป็นเงิน= ${summation1}บาท`)















