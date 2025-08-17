// Write a function that takes an array of numbers and returns the largest number.

function largeNumber(array){
    let large=array[0]
  for(let i=0;i<array.length;i++){
    if(array[i]>large){
        large=array[i]
    }
  }
  return large;
  
    
}
largeNumber([8,2,9,4,5,6])