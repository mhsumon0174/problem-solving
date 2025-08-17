// Write a function that removes all duplicate numbers from an array.

function removeDuplicate(array){
    let newArray=[]
    for(let i=0;i<array.length;i++){
        if(!newArray.includes(array[i])){
            newArray.push(array[i])
        }
    }
    return newArray
}
console.log(removeDuplicate([1,2,3,4,4,5,5,6]));
