/**
 * @param {number[]} presum
 * @returns {number[]}
 */

class Solution {
    decodeArray(presum) {
        // code here
        let res = [];
        res[0] = presum[0];
        for(let i=1;i<presum.length;i++){
            res[i]=presum[i]-presum[i-1];
        }
        return res;
    }
}
