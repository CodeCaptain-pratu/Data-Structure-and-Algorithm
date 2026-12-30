/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    let mp = new Map();
    for(let ch of arr){
        mp.set(ch,(mp.get(ch)||0)+1);
    }
    let count = 0;
    for(let ch of arr){
        if(mp.get(ch)===1){
            count++;
            if(count===k){
                return ch;
            }
        }
    }
    return "";
};
