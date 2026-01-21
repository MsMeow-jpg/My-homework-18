console.log('JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних');

const myNum = 10;
const myStr = 'some string';
const myBool = true;
const myArr = [1, 2, 3, 4, 5];
const myObj = {
  first: 'First Name',
  last: 'Last Name'
};

const decimal2 = myNum.toFixed(2);


let myBigInt = 123n;
myBigInt = myBigInt + 1n;


console.log({ myNum, myStr, myBool, myArr, myObj, decimal2, myBigInt });
