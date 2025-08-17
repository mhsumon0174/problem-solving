// Write a function that takes a string and returns it reversed.


function reverseString(string){
    const strSplit=string.split("");
    const strReverse=strSplit.reverse();
    const strJoin=strReverse.join('');
    
    return strJoin;
    
    
    
}
console.log(reverseString('hello'));

