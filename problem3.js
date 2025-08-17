// Write a function that checks if a string is a palindrome (reads the same forward and backward).
function checkPalindrome(string){
    const stringArray=string.split('')
    const stringRev=stringArray.reverse();
    const revString=stringRev.join('')
    if(string.toLowerCase()==revString.toLowerCase()){
        return true;
    }
    return false;
    
}
checkPalindrome('hello');
