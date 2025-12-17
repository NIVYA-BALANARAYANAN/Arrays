//   Arrays in JavaScript

//push- adds element at the end of an array
let arr=[1,2,3,4,5];
arr.push(6);
console.log(arr); //[ 1, 2, 3, 4, 5, 6 ]

// pop- deletes element from the end of an array
let ar=[1,2,3,4,5,6];
ar.pop();
console.log(ar); // [ 1, 2, 3, 4, 5 ]

// unshift- adds element at the starting of an array
let a=[1,2,3,4,5];
a.unshift(0);
console.log(a);// [ 0, 1, 2, 3, 4, 5 ]

// shift- remove the element from the starting of an array
let b=[0,1,2,3,4,5];
b.shift();
console.log(b); // [ 1, 2, 3, 4, 5 ]

//indexOf- returns the index value of the element 
let c=[6,7,8,9,10];
let index=c.indexOf(7);
console.log(index); // returns 1

//join
let d=[10,20,30,40,50];
let joins=d.join("*");
console.log(joins); // 10*20*30*40*50

//concat- Adds 2 arrays or elements, making it an array
let arr1=[1,2,3];
let arr2=[4,5,6];
let concatArray=arr1.concat(arr2);
console.log(concatArray); // [ 1, 2, 3, 4, 5, 6 ]

//includes- checks whether an element is present in an array or not, returns boolean(true or false)
let i=[11,12,13,14];
let include=i.includes(4);
console.log(include); // returns 'false' as 4 is not included in this array

//reverse-reverses the elements
let rev=[1,2,3,4,5];
let rever=rev.reverse(rev);
console.log(rever); // [ 5, 4, 3, 2, 1 ]

//reduce- runs a function on each array element to produce a single value
let numbers=[2,4,6,8];
let red=numbers.reduce((a,b)=>a+b,0)
console.log(red); // 20

//High-order methods

//sort- sorts element in ascendig or descending order
let x=[35,45,75,15,95];
let y=x.sort((ele2,ele1)=>ele1-ele2) //returns in descending order, ele2-ele1 returns in ascending order
console.log(y); // [ 95, 75, 45, 35, 15 ]

//flat- reduces the depth of an array. Converts 2D to 1D
let z=[[1],[[2]],[3]];
let flatarr=z.flat(1);
let flatarr1=z.flat(2);
console.log(flatarr); // [ 1, [ 2 ], 3 ] reduced one depth
console.log(flatarr1); // [ 1, 2, 3 ] reduced two depths

// slice- slices out a piece of an array
let p=[3,6,9,12,15];
let q=p.slice(2,4);
console.log(q); // [ 9, 12 ] returns values of index 2 and 3 excluding 4

//splice- adds new items to an array by removing old elements
let elem=[20,40,60,80,100,120,140];
let elem1=elem.splice(2,3,50,50,50);
console.log(elem1); // returns the removed values [ 60, 80, 100 ]
console.log(elem); // [ 20,  40,  50, 50, 50, 120, 140]
  
//length- provides the length of an array (*length is not a method it is a pre-defined variable*)
let newar=[1,2,3,4];
let newarr=newar.length;
console.log(newarr); // 4

//map- creates a new array by performing a function on each array element
let ele=[1,2,3,4,5]
let ele1=ele.map((x) => x*2)
console.log(ele1); // [ 2, 4, 6, 8, 10 ]