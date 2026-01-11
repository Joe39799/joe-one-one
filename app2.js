//array    =คล้าย tuple
let number =Array(10,20,30,40,50,60,true);  //เก็บข้อมูลรูปแบบต่างกันได้
console.log(number);
console.log(number[0]);     //index 0=ตัวแรก
console.log(typeof(number))
//แบบ2 คล้ายlist
let collers =["แดง","ดำ","ขาว","เขียว"]   //ไม่ต้องมี Array นำหน้า
collers[0] = "แดงเข้ม"     //การแก้ไขindex 0= แดงเป็นแดงเข้ม
console.log(collers[1])      //ได้สีดำ
console.log(collers)
console.log(typeof(collers))
//ตัวดำเนินการทางคณิตศาสตร์
console.log(10+20)
console.log(10-20)
console.log("ผลคูณ=",10*20) //เราใส่ข้อความร่วมด้วยได้
console.log(20/10)
console.log(20%10)   // %=หารเอาเศษ
console.log(20%3)
console.log(5**2)    //5ยกกำลัง2
let a=20, b=10    //ดำเนินการผ่านตัวแปร
console.log(a+b)
console.log("ผลลบ=",a-b)
//ตัวดำเนินการเปรียบเทียบได้ค่าทางตรรกศาสตร true flase
let Check=true   //  ! Checkกลายเป็น flase !=not
let  x=20, y=10
console.log("เท่ากับหรือไม่=",x==y)
console.log("ไม่เท่ากับหรือไม่=",x!=y)
console.log("มากกว่าหรือไม่=",x>y)
console.log("น้อยกว่าหรือไม่=",x<y)
console.log("มากกว่าหรือเท่ากับหรือไม่=",x>=y)
console.log("น้อยกว่าหรือเท่ากับหรือไม่=",x<=y)
console.log(7>=7)
console.log(!Check)
//ตัวดำเนินการทางตรรกศาสตร์
//   &&=and=และ    ||=or=หรือ  !=not
//การเพิ่มค่าและลดค่าทีละ1
let A=5 ,B=10 ,C=15,D=20   //ค่าเริมต้น
console.log("ค่าที่เริ่มทำการ=",A++) //นำมาใช้ก่อนเพิ่มค่า,5++1
console.log("ค่าหลังผ่านการดำเนินการเพิ่มค่า=",A) //ถูกเพิ่มไป1
console.log("เพิ่มค่าให้1ก่อนใช้",++B)//,+1ให้ก่อนไปใช้=1++10=11
console.log("ค่าหลังผ่านดำเนินการ",B)  //ค่าBปัจจุบันที่เป็น
console.log("ค่าเริ่มก่อนทำการลด=",C--) //15เตรียมลด1
console.log("ค่าCปัจจุบัน=",C) 
console.log("ค่าDถูกลดก่อนใช้=",--D) //,-1(20)=19ก่อนใช้
//การเขียนลดรูปทางเลข
let X=20,Y=10
let X1=20,Y1=1
let X2=20,Y2=10
let X3=20,Y3=10
let X4=20,Y4=10
let X5=5,Y5=2
console.log(X+=Y)   // xใหม่ =x+y
console.log(X1-=Y1)   // xใหม่ =x-y
console.log(X2*=Y2)   //xใหม่=x*y
console.log(X3/=Y3)     //x=x/y
console.log(X4%=Y4)     // x=x%y หารเอาเศษ ไม่มีเศษ
console.log(X5**=Y5)     //x=xยกกำลังํy
//ลำดับความสำคัญของเครื่องหมาย 
// (),
