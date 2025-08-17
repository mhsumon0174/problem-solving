// Write a function that returns the sum of all numbers in an array.
function sum(array){
    let sum=0;
    for(let i=0;i<array.length;i++){
        sum=sum+array[i]
    }
    return sum;
    
}
sum([1,2,3,4,1,5])