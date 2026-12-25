/**
 * @param {number[]} arr
 * @returns {number[]}
 */

class Solution {
    largestPermutation(arr) {
        // code here
        let n=arr.length;
        let dq=new Array(2*n);
        let front = n;
        let back = n-1;
        for(let i=0;i<n;i++){
            if(front>back){
                dq[++back]=arr[i];
            }else if(arr[i]>=dq[front]){
                dq[--front]=arr[i];
            }else{
                dq[++back]=arr[i];
            }
        }
        return dq.slice(front,back+1);
    }
}
