​
        for(let i = 0; i < middleCharIndex ; i++){
            console.log(str[i], strReversed[i]);
​
            if(str[i] === strReversed[i] || i+1 === middleCharIndex){
                console.log(str[i]);
                continue;
            }
​
            else{
                replacedStr = str.slice(0,i) + strReversed[i] + str.slice(i+1,str.length);
                console.log(replacedStr);
​
                if(isPalindrome(replacedStr)){
                    return true;
                }
​
                return false;
            }
             
        }
​
        return true;      
    }
    
}