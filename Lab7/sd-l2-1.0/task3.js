const arr = [1,2,3,4,5,6,7,9,10,11,12]

// Type your code below this line!
/*let aux = arr.splice(7);
arr.push(arr.length + 1);
for (let i = 0; i < aux.length; i++) {
    arr.push(aux[i])
    
}*/

arr.splice(7,0,8)

// Type your code above this line!

arr.forEach(element => console.log(element))