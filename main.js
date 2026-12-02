// question1
// var user_name=prompt("what is your name:")
// var age_ori=prompt("what is your age:")
// age=2026-age_ori
// console.log("Hello "+ name + "! You are " +age_ori + " years old and you were born around "+age);

// =======================================================================================================

// question2
// var amount=prompt("Enter your money:")
// USD=amount/47.22
// EUR=amount/54.35
// GBP=amount/61.95
// console.log(amount +" EGP " + "$" +USD.toFixed(2)+", €"+EUR.toFixed(2)+", £"+GBP.toFixed(2) );

//=========================================================================================================
// question3
// var number=prompt("Enter your number:")
// if (number%2==0){
//     console.log(number+ " is an even number");
    
// }else{
//     console.log(number+ " is an odd number")
// }

//============================================================================================================
 // question4
//  var hour=prompt("Enter your hour:")  
//  if (hour>=0 && hour<=11){
//     console.log("Good morning!"); 
//  }else if(hour>=12 && hour<=17 ) {
//      console.log("Good afternoon!")
//  }else {
//     console.log("Good evening!")
//  }

//=============================================================================================================
 // question5
//  var score1=prompt("Enter your score1:") 
//  var score2=prompt("Enter your score2:") 
//  var score3=prompt("Enter your score3:") 
// avg=((Number(score1)+Number(score2)+Number(score3))/3).toFixed(2)
// if(avg>=50){
//      console.log(avg + " pass")
// }
// else{
//     console.log(avg + " Fail")
// }

//============================================================================================================
 // question6
//  var num1=prompt("Enter number1:")
//  var num2=prompt("Enter number2:")
//  var operator=prompt("Enter operator:")
//  if(operator== '+'){
//    console.log(num1 +"+" +num2 +" ="+ (Number(num1)+Number(num2)))
//  }else if(operator== '/'){
//      console.log(num1  +"/" +num2 +" ="+ Number(num1)/Number(num2))
//  }
//  else{
//     console.log(num1  +"*" +num2 +" ="+Number( num1)*Number(num2))
//  }

//==================================================================================
 // question7
//  var number=prompt("Enter a number:")
//  for(var i=1;i<=10 ;i++){
//     console.log(number+" * " + i + "= " + Number(number)*i)
//  }

//===================================================================================
 // question8 
 //var res=""
//  for(var i=2;i<=10;i++){
//     if(i%2==0){
//         res=res+i
//     }
//  }
// console.log(res)
//======================================================================================
 // question9
// var number=Number(prompt("Enter a number:"))
// var fact=1
// for(var i=number ;i>=1 ;i--){
//     fact*=i
// }
// console.log(fact)
//==========================================================================================
 // question10
//  var n=1
// while(n*n<=50){
//     n++
// }
// console.log(n)

//===============================================================================
 // question11
// var number1=Number(prompt("Enter a number:"))
// var number2=Number(prompt("Enter a number:"))
// number1=number1+number2 //n1=10+5=15
// number2=number1-number2  //n2=15-5=10
// number1=number1-number2  //n1=15-10=5
// console.log("After Swapping :num1="+number1+ " num2="+number2)
//================================================================================
//  question12
//  var age=Number(prompt("Enter age:"))
//  var hasTicket=prompt("Has ticket:")

//  if(age>=18 || hasTicket=="yes"){
//     console.log("Access granted: true")
//  }
//  else{
//     console.log("Access granted: false")
//  }
//===========================================================================================
 // question13
//  var a=Number(prompt("Enter a :"))
//  var b=Number(prompt("Enter b:"))
//  var c=Number(prompt("Enter c :"))
//  if (a>=b){
//     if(a>=c){
//         console.log("The Largest Number:"+a)
//     }else{
//         console.log("The Largest Number:"+c)
//     }
//  }else {
//     if(b>=c){
//         console.log("The Largest Number:"+b) 
//     }else {
//          console.log("The Largest Number:"+c) 
//     }
//  }
// 
 // question14
// var hours=Number(prompt("Enter hours:"))
// var rate=Number(prompt("Enter rate:"))
// var regular=0
// var overtime=0
// if(hours>40){
//     regular=40*rate
//     overtime=(hours-40)*rate*1.5
// }
// else{
//     regular=hours*rate
// }
// var total=regular+overtime
// console.log("Regular:$" + regular + " Overtime:$" + overtime + ",Total: $" + total)
//===========================================================================================================
 // question15
 //===============================================================================
// question16
// var amount=Number(prompt("Enter amount:"))
// var tax=amount*0.10
// var discount=0
// if(amount>100){
//     discount=amount*0.05
// }
// var final=amount+tax-discount
// console.log("subtotal: $" + amount + ", tax: $" + tax + ", discount: $" + discount + ", final: $" + final)
//======================================================================================================================
// question17
// var operation=Number(prompt("Enter oper:"))
// var currentBalance=Number(prompt("Enter currentBalance:"))//500
// var ope_calc=Number(prompt("Enter order:")) //100
// wi_op=(currentBalance-ope_calc).toFixed(2)
// de_op=(currentBalance+ope_calc).toFixed(2)


// if (operation==2){
//     console.log("Withdraw $"+ope_calc + " New balance: $"+wi_op )
// }else if (operation==3){
//     console.log("Deposited $"+ope_calc + " New balance: $"+de_op)
// }
// else{
//     console.log("Your balance is: $"+currentBalance)
// }
//==============================================================
// question18
//  for(var i=1;i<=100;i++){
//     if(i%3==0 && i%5==0){
//         console.log("FizzBuzz")
//     }
//     else if(i%3==0){
//         console.log("Fizz")
//     }
//     else if(i%5==0){
//         console.log("Buzz")
//     }
//     else{
//         console.log(i)
//     }
// }
 //==================================================
 // question19
// var num=Number(prompt("Enter number:"))
// for(var i=1;i<=num;i++){ //row
//     var star=""
//     for(var j=1;j<=i;j++){ //col
//         star=star+"*"
//     }
//     console.log(star)
// }