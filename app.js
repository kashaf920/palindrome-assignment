function check(){
    console.log("function runing");
var word =document.getElementById("word").value;
var reversed ="";
for (i=word.length - 1;i>=0;i--){
    reversed+=word[i];
}
if(word===reversed){
    document.getElementById("result").innerText=word + " is a palindrome";

}
else{
    document.getElementById("result").innerText=word + " is not a palindrome";

}
}