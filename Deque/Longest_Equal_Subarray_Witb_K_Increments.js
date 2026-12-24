
/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
//brute force 
class Solution {
    longestEqualK(arr, k) {
        // code here
        let n = arr.length;
        let ans = 0;
        for(let i=0;i<n;i++){
            for(let j=i;j<n;j++){
                let maxval=arr[j];
                for(let k=i;k<=j;k++){
                    maxval=Math.max(arr[k],maxval);
                }
                
                let operations=0;
                for(let k=i;k<=j;k++){
                    operations+=(maxval-arr[k])
                }
                if(operations<=k){
                    ans=Math.max(ans,j-i+1);
                }
            }
        }
        return ans;
    }
};





/**
 * @param {number[]} arr
 * @param {number} k
 * @returns {number}
 */
//optimised approach 
class Solution {
    longestEqualK(arr, k) {
        // code here
        let left = 0;
        let sum = 0;
        let ans = 0;
        let dq=[];
        for(let right=0;right<arr.length;right++){
            sum+=arr[right];
            while(dq.length>0 && arr[dq[dq.length-1]]<=arr[right]){
                dq.pop();
            }
            dq.push(right);
            while(((right-left+1)*arr[dq[0]])-sum>k){
                if(dq[0]===left){
                    dq.shift();
                }
                sum-=arr[left];
                left++;
            }
            ans=Math.max(ans,right-left+1);
        }
        return ans;
    }
};
