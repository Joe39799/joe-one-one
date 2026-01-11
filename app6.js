   // Array properties&Fucntion=คุณสมบัติและขบวนการทำงาน
  //โครงสร้าง  let colors=[ , , ,  ,  ]
  //         let(ตัวแปร) =colors.length
    //       let(ตัวแปร)=colors.sort()
  //สมาชิกตัวแรกและสุดท้าย let first=color[0]
    //            let last=color[coloe.langth-1]
    // การเพื่มสมาชิก coler.push("สี")
let colors = ["แดง","ฟ้า","ขาว","ม่วง"];

console.log(colors.length)  //ไม่เก็บในตัวแปร

console.log(colors);  // แสดงก่อนเรียง
console.log(colors.sort());//แสดงผลไม่เก็บตัวแปร
console.log(colors.reverse()); //เรียงจากมากไปน้อย
let result = colors.sort();//sort=การเรียงสมาชิกจากน้อยไปมาก
                           //ใช้ได้เฉพาะพยัญชะ เลขใช้ไม่ได้
let count = colors.length;  //length=จำนวนสมาชิก
console.log(count);   //เก็บในตัวแปร      
console.log(result);

console.log (colors[0]) ;   
console.log(colors[2]);
console.log(colors[colors.length-1]); //หาตัวสุดท้าย =[3] ใช้ง่ายกว่า
colors.push("เทา");   //เพิ่มสมาชิก
colors.push("ขาว");
colors.push("ขาวอ่อน");
console.log(colors);   // สีล่าสุด

  //การเข้าถึงสมาชิกด้วย  for loop
  // for (let i =0; i< count; i++){
  //    console.log(color[i]);
  //   }  iiต้องน้อยกว่า lengthเพราะ iเริ่มที่0 ;length=จำนวนสมาชิก
  let collers =["ขาว","ฟ้า","ม่วง","แดง","เทา","ขาว", "ขาวอ่อน",]
     
  for (let i = 0; i<collers.length; i++){
       ;
        console.log("ลำดับที่=",(i+1),"มีค่า=",colors[i]);
  }
 console.log("มีสมาชิกทั้งหมด=",collers.length);
   
   //การเข้าถึงสมาชิกด้วย foreach=ไม่ต้องอ้าง index

  let color1 =["ขาว","ฟ้า","ม่วง","แดง","เทา","ขาว", "ขาวอ่อน",]  
  color1.forEach(Getcolor);  //ไม่ต้องอ้างindexแต่เอามาเก็บในตัวแปร
  function Getcolor(color){  //ตัวแปรมีสมาชิก=item
    console.log("มีสี=",color);
  }

      // แปลง arrey เป็น string
let colors1 =["ขาว","ฟ้า","ม่วง","แดง","เทา","ขาว", "ขาวอ่อน",]   
console.log(typeof(colors1));//ได้=object=มีindex(สมาชิก):value(ค่าของสมาชิก)
console.log(colors1.toString());
console.log(typeof(colors1.toString()));
let C=colors1.toString();
console.log("ได้สี=",C);
let D=colors1.join("*"); // join=ใช้แทน (,)
console.log(D);
let E=colors1.join("|");  //join ใช้ได้หลายตัว
console.log(E);
let F=colors1.join(" ");
console.log(F);

let colors2 =["ขาว","ฟ้า","ม่วง","แดง","เทา","ขาว", "ขาวอ่อน",]   
colors2.pop();  //pop=เอาตัวสุดท้ายออก
let G =colors2.pop();
console.log("สีที่เอาออก=",G)

console.log("คงเหลือสี=",colors2); //สมาชิกเหลือปัจจุบัน
   
   //การรวม arrey=  (.concat  ) ,  carts=ตะกล้า

let h =["ส้ม","เงาะ","ทุเรียน"]
let j =["ผักกาด","พริก"]
let k =["จาน","ช้อน"]
let r =h.concat(j,k);  //1.รูปแบบการใช้           r=h ==  h=r
console.log("รวบรวมทั้งหมด=",r);
h=h.concat(j,k);   //2. รูปแบบการใช้ รวมแล้้วต้องเก็บในตัวแปร
console.log("h รวมเองได้=",h);

   //การเรียงลำดับสมาชิกแบบตัวเลข

let points=[20,-5,-2,40,100,-150,200,-500];
console.log(points);
points.sort(function(a,b){  //ให้ a=ค่าลบ ,b=ค่าบวก
    return a-b
})
console.log(points);

let More=[20,-5,-2,40,100,-150,200,-500];
console.log(More);
More.sort(function(a,b){
    return b-a;
})
console.log("เรียงจากมากไปหาน้อย=",More)
   







    






