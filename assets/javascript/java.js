// // APPEND ARROW ICON HEADER
// //LEVEL ONE


// const header_menu_level_one = document.querySelectorAll('.header-main__menu-list > ul > li');
// header_menu_level_one.forEach(item => {
//     if (item.querySelector('ul') !== null) {
//         item.querySelector('a').insertAdjacentHTML('beforeend', '<i class="fas fa-chevron-down"></i>')
//     }
// });


// //LEVEL TWO

// const header_menu_level_two = document.querySelectorAll('.header-main__menu-list > ul > li > ul > li');
// header_menu_level_two.forEach(item => {
//     if (item.querySelector('ul') !== null) {
//         item.querySelector('a').insertAdjacentHTML('beforeend', '<i class="fas fa-chevron-left"></i>');
//     }
// });

// //RESPONSIVE MENU

// const responsive_menu_list = document.querySelectorAll('.responsive-menu__list ul li');
// responsive_menu_list.forEach(item => {
//     if (item.querySelector('ul') !== null) {
//         item.querySelector('a').insertAdjacentHTML('afterend', '<i class="fas fa-chevron-down"></i>');
//         const arrow = item.querySelector('.fa-chevron-down');
//         arrow.addEventListener('click', (e) => {
//             const target_el = e.target;
//             const ul_el = target_el.parentElement.querySelector('ul');
//             ul_el.classList.toggle('show');
//             target_el.classList.toggle('rotate');
//         });
//     }
// });


// // =============================================SERVICES
// const services_item = document.querySelectorAll('.services__item');
// services_item.forEach((service, idx) => {
//     service.addEventListener('mouseover', () => {

//         // ADD SELECTED CLASS
//         if (!service.classList.contains('services__item--selected')) {
//             service.classList.add('services__item--selected');

//         }

//         // REMOVE SELECTED CLASS

//         services_item.forEach((el, index) => {
//             if (index !== idx) {
//                 if (el.classList.contains('services__item--selected')) {
//                     el.classList.remove('services__item--selected');

//                 }
//             }
//         })
//     })
// });



// =======================================================================================

// document.querySelector('input').className('b');
// document.querySelector('input').classList.add('b'); just once
// document.querySelector('input').classList.remove('b');
// document.querySelector('input').classList.toggle('b');   add and remove just once

// document.getElementsByClassName('btn')[0].addEventListener('click' , function())
// document.getElementById('btn').
// document.getElementsByTagName('button')[0].

// document.querySelector('.btn').addEventListener('click', function () {
//     alert(document.querySelector('input').classList);
// })


// count = 0;
// text = document.querySelector('.txt span');

// document.querySelector('.btnminus').addEventListener('click', function () {
//     count = count - 1;
//     text.textContent = count;
// })

// document.querySelector('.btnplus').addEventListener('click', function () {
//     count = 0;
//     text.textContent = count;
// })

// document.querySelector('.btnminus').addEventListener('click', function () {
//     count = count + 1;
//     text.textContent = count;
// })


// count = 0
// text = document.querySelector('.txt span');
// btns = document.querySelectorAll('.btn');
// btns.forEach(function (btn) {
//     btn.addEventListener('click', function () {
//         // console.log(btn.className);
//         if (btn.classList.contains('btnplus')) {
//             count = count + 1;
//             text.textContent = count;
//         } else if (btn.classList.contains('btnminus')) {
//             count = count - 1;
//             text.textContent = count;
//         } else {
//             count = 0;
//             text.textContent = count;
//         }
//     })
// })


// window.print()

// window.setTimeout(function(){
//     document.writeln('ok');
// } , 2000);


// window.setInterval(function(){
//     document.writeln('ok');
// } , 2000);

// window.setInterval(function(){
//     document.writeln('new' , Date);
// } , 2000);

// window.setInterval(function(){
//     document.querySelector('.show').textContent = new Date().toDateString();
//     document.querySelector('.show').textContent = new Date().toTimeString();
//     document.querySelector('.show').textContent = new Date().toLocaleString();
//     document.querySelector('.show').textContent = new Date().toLocaleDateString();
//     document.querySelector('.show').textContent = new Date().toLocaleTimeString();


// } , 1000)


// count = 0;
// a = setInterval(function(){
//     count += 1;
//     document.querySelector('.show').textContent = count;
//     console.log(count); // هر بار مقدار جدید را چاپ می‌کند
// }, 100)

// console.log(a); // فقط یک بار عدد 1 را چاپ می‌کند



// second = 0;

// startt = document.querySelector('.btn-start').addEventListener('click', function () {
//     sec = 0;
//     min = 0;
//     ho = 0;

//     a = setInterval(function () {
//         sec += 1;

//         if (sec >= 59) {
//             sec = 0;
//             min += 1;
//         }
//         if (min >= 59) {
//             min = 0;
//             ho += 1;
//         }
//         document.querySelector('.show').textContent = ho + ':' + min + ':' + sec;


//     }, 100);
// })


// sec = 0;
// min = 0;
// ho = 0;

// // دکمه START
// startt = document.querySelector('.btn-start').addEventListener('click', function() {

//     sec = 0;
//     min = 0;
//     ho = 0;

//     a = setInterval(function() {
//         sec += 1;

//         if(sec >= 59) {  
//             sec = 0;
//             min += 1;
//         }
//         if(min >= 59) {  
//             min = 0;
//             ho += 1;
//         }

//         document.querySelector('.show').textContent = ho + ':' + min + ':' + sec;

//     }, 100);
// });

// // دکمه STOP
// document.querySelector('.btn-stop').addEventListener('click', function() {
//     if(a !== null) {
//         clearInterval(a);
//         a = null;
//     }
// });


// document.querySelector('.btnstart').addEventListener('click', function(){
//     v = 0 ;
//     a = setInterval(function(){
//     v += 10 ;
//     if(v == 100){
//     clearInterval(a) ;
//     }
//     document.querySelector('.value').style.width = v + '%'
//     },400)
// })



// b = setInterval(function(){
//     count +=1;
//     document.querySelector('.show').textContent = '00' + ':' + '00' + count;
// } , 100);

// let count = 0;

// let a = setInterval(function(){
//     count += 1;
//     document.querySelector('.show').textContent = count;
//     console.log(count);
// }, 100);

// // بعد از ۱ ثانیه (۱۰ بار اجرا) تایمر را متوقف کن
// setTimeout(function(){
//     clearInterval(a);
//     console.log("تایمر متوقف شد");
// }, 1000);


// count = 0 ;
// a = setInterval(function(){
//     count += 1 ;
//     document.querySelector('.show').textContent = count
// }, 100)

// document.querySelector('.btn').addEventListener('click', function(){
//     clearInterval(a) ;
// })


// document.querySelector('.btn').addEventListener('click' , function(){
//     clearInterval(a);
// })

// widthh = 0;
// document.querySelector('.btn-start').addEventListener('click', function () {

//     a = setInterval(function () {
//         widthh += 50;
//         document.querySelector('.value').style.width = widthh + 'px';

//         if (widthh == 1500) {
//             clearInterval(a);
//         }
//     }, 100);
// })


// document.querySelector('')


// count = 0
// text = document.querySelector('.txt span');
// btns = document.querySelectorAll('.btn');
// btns.forEach(function (btn) {
//     btn.addEventListener('click', function () {
//         // console.log(btn.className);
//         if (btn.classList.contains('btnplus')) {
//             count = count + 1;
//             text.textContent = count;
//         } else if (btn.classList.contains('btnminus')) {
//             count = count - 1;
//             text.textContent = count;
//         } else {
//             count = 0;
//             text.textContent = count;
//         }
//     })
// })


// یک دکمه استارت داشته باشع
// یک تایم 00:00:00
// با دکمه استاپ بشه

// و ثانیه اضافه بشه هر وقت 59 شد بره به دقیقه و هر وقت دقیقه 59 شد، بره به ساعت



// input = document.querySelector('input');
// btns = document.querySelectorAll('.btn');
// btns.forEach(function (btn) {
//     btn.addEventListener('click', function () {
//         if (btn.textContent === '1') {
//             input.value += btn.textContent;
//         }else if(btn.textContent === '2'){
//             input.value += btn.textContent;
//         }else if(btn.textContent === '3'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '4'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '5'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '6'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '7'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '8'){
//             input.value += btn.textContent;
//         }
//         else if(btn.textContent === '9'){
//             input.value += btn.textContent;
//         }
//     })

// })


// =====================================seond

// input = document.querySelector('.inp');
// btns = document.querySelector('.btn');
// gett = input.getAttribute('type')

// btns.addEventListener('click' , function(){
//     if(input.getAttribute == 'text'){
//         gett.setAttribute('type' , 'password');
//     }else{
//         input.setAttribute('type' , 'text');
//     }
// });

// ===================================== Third
// select = document.querySelector('select');
// image = document.querySelector('.imgg');


// select.addEventListener('change', function () {
//     if (select.value == 'circle') {
//         image.style.borderRadius = '50%'
//     } else if (select.value == 'square') {
//         image.style.width = '200px';
//         image.style.height = '200px';
//     } 
// })



// window.scrollBy(x , y);
// window.scrollTo(x , y);



// window.onscroll =  function(){
//     // document.querySelector('.main-box__b').style.position = 'absolute';

//     document.querySelector('.main-box__b');
//     if (document.documentElement.scrollTop > 50){
//         document.querySelector('.main-box__b').style.position = 'absolute';
//         document.querySelector('.main-box__b').style.position = 'absolute';
//     }

// }


// window.onscroll = function() {
//     let box = document.querySelector('.main-box__b');
//     let scrollTop = document.documentElement.scrollTop;

//     if (scrollTop > 2000) {
//         box.style.top = '0px';
//     } else if (scrollTop > 50) {
//         box.style.top = scrollTop + 'px';
//     } else {
//         box.style.top = '0px';
//     }
// }




// window.onscroll =  function(){
//     document.querySelector('nav');
//     if (document.documentElement.scrollTop > 300){
//         document.querySelector('nav').style.position = 'fixed';
//     }else{
//         document.querySelector('nav').style.position = 'absolute';
//     }
// }


// btns = document.querySelectorAll('.btn');
// btns.forEach(function (btn) {
//     btn.addEventListener('click', function () {
//         if (btn.textContent === '1') {
//             input.value += btn.textContent;
//         }else if(btn.textContent === '2'){
//             input.value += btn.textContent;
//         }else if(btn.textContent === '3'){
//           


// ==========================================================================ORDER
// btnSubmit = document.querySelector('.btnSub');
// inputs = document.querySelector('.inp');
// inpPizz = document.querySelector('.inpPizza');
// inpBurger = document.querySelector('.inpBurger');
// inpChick = document.querySelector('.inpChicken');
// inpFri = document.querySelector('.inpFries');
// inpSodaa = document.querySelector('.inpSoda');

// inpNamee = document.querySelector('.inpName');
// inpNumberr = document.querySelector('.inpNumber');
// inpAddresss = document.querySelector('.inpAddress');

// opp = document.querySelector('.op');
// totalAll = document.querySelector('.total-all');
// war = document.querySelector('.warningText');

// allinfoo = document.querySelector('.allinfo');

// prices = 0;
// total = 0;



// btnSubmit.addEventListener('click', function () {
//     if (inpPizz.value == '' && inpBurger.value == '' && inpChick.value == '' && inpFri.value == '' && inpSodaa.value == '') {
//         alert('At least choose one!');
//     }

//     if (inpNamee.value == '' || inpNumberr.value == '' || inpAddresss.value == '') {
//         alert('All information!');
//     }


//     if (inpPizz.value > 0) {
//         // ORDER PIZAA
//         pizzaPrice = inpPizz.value * 120000
//         pizzaTextContent = document.createElement('p');
//         pizzaTextContent.textContent = `پیتزا مارگاریتا ${inpPizz.value} = ${inpPizz.value * 120000}`;
//         allinfoo.appendChild(pizzaTextContent);
//         total += pizzaPrice;

//     }

//     if (inpBurger.value > 0) {
//         // ORDER BURGER
//         burgerPrice = inpBurger.value * 85000
//         burgerTextContent = document.createElement('p');
//         burgerTextContent.textContent = `همبرگر ${inpBurger.value} = ${inpBurger.value * 85000}`;
//         allinfoo.appendChild(burgerTextContent);
//         total += burgerPrice;

//     }

//     if (inpChick.value > 0) {
//         // ORDER CHICK
//         chickPrice = inpChick.value * 60000;
//         chickTextContent = document.createElement('p');
//         chickTextContent.textContent = `ساندویچ مرغ ${inpChick.value} = ${inpChick.value * 60000}`;
//         allinfoo.appendChild(chickTextContent);
//         total += chickPrice;

//     }

//     if (inpFri.value > 0) {
//         // ORDER FRIES
//         friesPrice = inpFri.value * 40000;
//         friesTextContent = document.createElement('p');
//         friesTextContent.textContent = `سیب زمینی سرخ شده ${inpFri.value} = ${inpFri.value * 40000}`;
//         allinfoo.appendChild(friesTextContent);
//         total += friesPrice;
//     }

//     if (inpSodaa.value > 0) {
//         // ORDER SODA
//         friesPrice = inpSodaa.value * 15000;
//         sodaTextContent = document.createElement('p');
//         sodaTextContent.textContent = ` نوشابه ${inpSodaa.value} = ${inpSodaa.value * 15000}`;
//         allinfoo.appendChild(sodaTextContent);
//         total += friesPrice;
//     }



//     opp.textContent = `مبلغ کل سفارش: ${total.toLocaleString()} تومان`;

//     tax = (total * 9) / 100;
//     taxxxx = total + tax + 15000;

//     totalAll.textContent = ` مبلغ کل سفارش بعد از محاسبه مالیات و پیک(15 تومن): ${taxxxx.toLocaleString()} تومان`


// })


// **********************************************************************************************************************


// ===================================================================

// for (let i = 0; i < 4; i++) {
//     console.log(i);
// }
// console.log(i);   دیگه i رو خروجی نمیده
// چون let فقط داخل حلقه، فانکشن و .. کاربرد دارد.

// let فقط یکبار تعریف میشه
// اگر توی بلاک باشه فقط توی همان بلاک کاربرد دارد
// یعنی اگر توی یک for ان را تعریف کنیم، میشه توی جاهای دیگه هم استفاده کرد.استفاده


// ===================================================================

// let selectColor = 'green';
// let defaultColor = 'red'

// let userColor = selectColor || defaultColor;
// let userColor = selectColor ? selectColor : defaultColor;

// ===================================================================

// salary = 200;
// let cal = salary >= 200 ? '10%' : '5%';

// ===================================================================

// role = '';
// let userType = role == 'admin' ? 'admin' : role == 'user' ? 'user' : 'not any';
// console.log(userType);

// ===================================================================

// let a = 5;
// let b = 6;

// function max(a, b) {
//     let number = a > b ? 'a' : 'b';
//     console.log(number);
// }

// ===================================================================

// function max(a, b) {
//     if (a > b) return a;
//     return b;
// }
// console.log(max(5,10));

// ===================================================================

// function iss(width, height) {
//     return width > height;
// }

// console.log(iss(200, 500));

// ===================================================================

// یک عدد از کاربر بگیره
// اگر عدد نبود بگه عدد نیست
// اگر به 3 بخش پذیر بود یا 5
// در غیر این صورت خود عدد برگرده

// numberInp = document.querySelector('.nmb');
// btnCheck = document.querySelector('.btn');

// btnCheck.addEventListener('click', function () {
//     typeInp = console.log(typeof numberInp.value);
//     // console.log(typeInp);

//     if (typeInp != Number) {
//         alert('Not a number');
//         return
//     } else if (numberInp.value % 3 == 0) {
//         alert('3 yes');

//     } else if (numberInp.value % 5 == 0) {
//         alert('yes 5');

//     } else {
//         return numberInp.value
//     }
// })

// function bi(num) {
//     if (typeof num != 'number') return 'not a number';

//     if (num % 3 == 0 && num % 5 == 0) return '5,3'

//     // if (num % 3 == 0) return 'be 3........';
//     // if (num % 3 == 0) return 'be 3........';
//     return num
// }

// ===================================================================

// let user = { name: 'ali', lname: 'rezaee' }
// user['age'] = 25;

// user1 = Object.assign({ color: 'red' }, user);
// console.log(user1);

// thirdUser = {...user} کپی user به این

// for (i in user){
//     console.log(i);
// }

// for (i in user) {
//     console.log(user[i]);
// }

// k = Object.keys(user)
// console.log(k);

// p = Object.values(user)
// console.log(p);

// u = Object.entries(user);
// console.log(u);

// ===================================================================
// btnn = document.querySelector('.btn')
// const user = [
//     { name: 'a', isActive: true },
//     { name: 'b', isActive: false },
//     { name: 'c', isActive: true },
//     { name: 'd', isActive: false },
//     { name: 'e', isActive: true },
//     { name: 'f', isActive: false },
//     { name: 'g', isActive: true },
//     { name: 'h', isActive: false }
// ]

// const trueName = [];
// const trueKay = [];

// btnn.addEventListener('click', function () {
//     hTag = document.createElement('h3');
//     document.querySelector('.textt').appendChild(hTag);

//     const n = user.filter(function (item) {
//         return item.isActive;
//     })


//     hTag.textContent = n.length

//     const nam = user.filter(function (item2) {
//         if (item2.isActive == true) {
//             namess = item2.name;
//             console.log(namess);

//             trueName.push(item2.name);
//             console.log(trueName);

//         }

//     })

// })

// ===================================================================
// const inpText = document.querySelector('.inp');
// const btnAdd = document.querySelector('.btnCheck');
// const btnShow = document.querySelector('.btnShow');


// const names = []

// btnAdd.addEventListener('click', function () {
//     names.push(inpText.value);
//     console.log(names);

//     for (let i = 0; i < names.length; i++) {
//         if (inpText.value == names[i]) {
//             alert("same!")
//             return
//         }
//     }

//     // for (i of names) {
//     //     if (inpText.value == names[i]) {
//     //         alert("same!")
//     //         return
//     //     }
//     // }
// })


// btnShow.addEventListener('click', function () {

//     names.forEach(function (item) {
//         liTag = document.createElement('li');
//         liTag.textContent = item;
//         document.querySelector('ul').appendChild(liTag);
//     })

// })


// ===================================================================

// btns = document.querySelectorAll('.btn');
// number = document.querySelector('.num');


// count = 0;

// btns.forEach(function (btn) {
//     btn.addEventListener('click', function () {
//         if (btn.classList.contains('plus')) {
//             count += 1;
//             number.textContent = count;

//         } else if (btn.classList.contains('minus')) {
//             count -= 1;
//             number.textContent = count;

//         } else if (btn.classList.contains('reset')) {
//             count = 0;
//             number.innerHTML = '<strong>' + count + '</strong>';
//             // number.innerText = '<strong>' + count + '</strong>';

//         }

//         if (count > 0) {
//             number.style.backgroundColor = 'green'
//         } else {
//             number.style.backgroundColor = 'red'

//         }

//     })
// })

// =================================================================== 1405.04.15

// for (i = 1, i < 5, i++) {
//     if (i == 4) {
//         continue 
//         console.log(i);
//     }
// }

// continue  4 رو حذف میکنه وو ادامه میدع یعنی  1 2 3 5 6 
// break یعنی فقط تا 3 ادامه میدع

//--------------------------------------- 

// number = [10, 20, 30, 40, 50]
// f = number.filter((item) => item > 30);
// console.log(f);

// let msg = (m, n) => {
//     console.log(m, n);
// }

// msg('ok');

// هرجا عبارت function داشتیم میتونیم آن را حذف کنیم و به جای آن، => میگذاریم

//--------------------------------------- 

// تابع دو مقدار از اینپوت بگیره اگر برابر بودند، لاگ اوکی بدع


// firstInp = document.querySelector('.first-num').value;
// secondInp = document.querySelector('.second-num').value;

// button = document.querySelector('.btn');

// button.addEventListener('click', msg = (firstInp , secondInp) => {
//     if (firstInp === secondInp) {
//         console.log('Ok');
//     } else {
//         console.log('No');
//     }
// })


// firstInp = document.querySelector('.first-num').value;
// secondInp = document.querySelector('.second-num').value;

// button = document.querySelector('.btn');

// msg = (firstInp, secondInp) => {
//     if (firstInp === secondInp) {
//         console.log('Ok');
//     } else {
//         console.log('No');
//     }
// }

// button.addEventListener('click', () => {
//     msg(firstInp, secondInp)
// })


//--------------------------------------- 

// به هر رویدادی میتوانیم چندین فانکشن بدهیم.
// هر وقت addEventListener سه تا پارامتر ورودی داره
// 1. رویداد
// 2. فانکشن
// 3. true , false

// اگر هرکدام true باشد، فرامین اول از والد بعد به فرزند میرسه
// اگر چیزی ننویسیم اول فرزند و بعد والد
//  addEventListener رو میتونیم با remove هم حذف کنیم و مثل disable کردن میمونه.

//--------------------------------------- 







