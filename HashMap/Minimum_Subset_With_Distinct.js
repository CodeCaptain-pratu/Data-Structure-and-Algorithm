class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    minSubsets(arr) {
        // code here
        let mp = new Map();
        for(let num of arr){
            mp.set(num,(mp.get(num)||0)+1);
        }
        let maxi = -Infinity;
        for(let [val,count] of mp){
            maxi=Math.max(maxi,count);
        }
        return maxi;
    }
}
