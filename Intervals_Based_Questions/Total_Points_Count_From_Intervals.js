/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */
 //Brute force 

class Solution {
    pointCounts(n, intervals) {
        // code here
        let res = new Array(n).fill(0);
        for(let [l,r,count] of intervals){
            for(let i=l;i<=r;i++){
                res[i]+=count;
            }
        }
        return res;
    }
}


/**
 * @param {number} n
 * @param {number[][]} intervals
 * @returns {number[]}
 */

//Optimize approach 

class Solution {
    pointCounts(n, intervals) {
        // code here
        let diff = new Array(n+1).fill(0);
        for(let [l,r,count] of intervals){
            diff[l]+=count;
            diff[r+1]-=count
        }
        let res = new Array(n).fill(0);
        res[0]=diff[0];
        for(let i=1;i<n;i++){
            res[i]=res[i-1]+diff[i];
        }
        return res;
    }
}
