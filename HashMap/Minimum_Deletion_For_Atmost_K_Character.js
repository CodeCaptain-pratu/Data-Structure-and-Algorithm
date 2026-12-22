/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    let mp = new Map();
    for(let ch of s){
        mp.set(ch,(mp.get(ch)||0)+1);
    }
    if(mp.size<=k){
        return 0;
    }
    let freq=[...mp.values()];
    freq.sort((a,b)=>a-b);
    let remove = mp.size - k;
    let deletion = 0;
    for(let i=0;i<remove;i++){
        deletion+=freq[i];
    }
    return deletion;
};
