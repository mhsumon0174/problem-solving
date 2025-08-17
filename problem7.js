// Write a function that returns all even numbers from a given array.
function even(array){
  let newArray=[];
  for(let i=0;i<array.length;i++){
    if(array[i]%2===0){
        newArray.push(array[i])
    }
  } 
  return newArray;
   
}
even([1,2,3,4,5,6,7,8])