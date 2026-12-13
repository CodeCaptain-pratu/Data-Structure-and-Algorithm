/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    let arr=s.split('');
    for(let i=1;i<s.length;i+=2){
        let ch=arr[i-1];
        let x=Number(arr[i]);
        arr[i]=String.fromCharCode(ch.charCodeAt(0)+x);
    }
    return arr.join('');
};
