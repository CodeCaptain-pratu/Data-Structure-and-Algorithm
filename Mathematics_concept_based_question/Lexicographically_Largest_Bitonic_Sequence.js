class Solution {
    /**
     * @param {number} n
     * @param {number} l
     * @param {number} r
     * @returns {number[]}
     */
    bitonicArray(n, l, r) {
        // code here
        let elements = r-l;
        if(elements*2+1<n){
            return [-1];
        }
        let mid = (n-elements<=2)?1:(n-elements-1);
        let arr=new Array(n);
        arr[mid]=r;
        for(let i=mid-1;i>=0;i--){
            arr[i]=arr[i+1]-1;
        }
        for(let i=mid+1;i<n;i++){
            arr[i]=arr[i-1]-1;
        }
        return arr;
    }
};
