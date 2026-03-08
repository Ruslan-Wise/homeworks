console.log('number' + 3 + 3); // перетворює число 3 на рядок →  number3; ще раз +3 перетворюється на рядок → 'number33'
console.log(null + 3); // матиматична функція додавання - до нучого додаємо 3 і отримуємо -'3'
console.log(5 && "qwerty"); // && повертає перший falsy або останній true, 5 → truthy продовжує перевірку "qwerty" → truthy, повертається як результат'qwerty'
console.log(+'40' + +'2' + "hillel"); // число 40 + число 2 + рядок - '42hillel'
console.log('10' - 5 === 6); // перетворюється рядок нп число а 5===6 - false
console.log(true + false); // true = 1 а false = 0; 1+0 = 1
console.log('4px' - 3); // не можна перетворити на число тому - NaN
console.log('4' - 3); // '4'перетворення на число 4, тому 4-3 = 1
console.log('6' + 3 ** 0); // 3 ** 0 = 1, '6' + 1 → числа 1 і 6 перетворюється на рядок - '61'
console.log(12 / '6'); // при діленні рядок '6' перетворюється на число 6, тому 12/6=2
console.log ('10' + (5 === 6)); // 10 це рядок а (5===6) це false тому маємо рядок'10false'
console.log(null == ''); // null == undefined - true, null == '' - false, бо '' не undefined томуfalse
console.log(3 ** (9 / 3)); // звичайне матиматичне рішення де відбувається 3*3*3 = 27
console.log(!!'false' == !!'true'); // !!'false' = true, !!'true' = true, тому true == true - true
console.log(0 || '0' && 1); // '0' && 1 → truthy && 1 → 1 ,0 || 1 тому 1
console.log((+null == false) < 1); // +null = 0, 0 == false → true, true < 1 → true: true → 1, 1 < 1 - false
console.log(false && true || true); // false && true → false., false || true дає true
console.log(false && (false || true)); // (false || true)- true, false && true - false
console.log((+null == false) < 1 ** 5); // +null = 0, 0 == false - true, true < 1 ** 5, 1 ** 5 = 1, true - 1, 1 < 1 - false
