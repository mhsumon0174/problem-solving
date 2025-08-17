// Write a function that capitalizes the first letter of each word in a string.

function capitalizeString(string){
  let result=''
    
    for(let i=0;i<string.length;i++){

    if(i===0 || string[i-1]===' '){
        result+=string[i].toUpperCase()
    }
    else{
result+=string[i]
    }
    
    

    }
    return result
     
    
}
console.log(capitalizeString('hello world from javascript'));
