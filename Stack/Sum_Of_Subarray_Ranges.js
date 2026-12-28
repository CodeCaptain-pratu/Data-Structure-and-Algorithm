class Solution {
    /**
     * @param {number[]} arr
     * @returns {number}
     */
    subarrayRanges(arr) {
        // code here
        let st = [];
        let sumMin=0;
        let sumMax=0;
        let n=arr.length;
        let left = new Array(n);
        let right = new Array(n);
        //previous greater
        for(let i=0;i<n;i++){
            while(st.length && arr[st[st.length-1]]<=arr[i]){
                st.pop();
            }
            left[i]=st.length?st[st.length-1]:-1;
            st.push(i);
        }
        st=[];
        //next greater
        for(let i=n-1;i>=0;i--){
            while(st.length && arr[st[st.length-1]]<arr[i]){
                st.pop();
            }
            right[i]=st.length?st[st.length-1]:n;
            st.push(i);
        }
        st=[];
        for(let i=0;i<n;i++){
            let L = i-left[i];
            let R = right[i] - i;
            sumMax+=arr[i]*L*R;
        }
        //previous smaller 
        for(let i=0;i<n;i++){
            while(st.length && arr[st[st.length-1]]>=arr[i]){
                st.pop();
            }
            left[i]=st.length?st[st.length-1]:-1;
            st.push(i);
        }
        st=[];
        //next smaller 
        for(let i=n-1;i>=0;i--){
            while(st.length && arr[st[st.length-1]]>arr[i]){
                st.pop();
            }
            right[i]=st.length?st[st.length-1]:n;
            st.push(i);
        }
        for(let i=0;i<n;i++){
            let L = i - left[i];
            let R = right[i] - i;
            sumMin+=arr[i]*L*R;
        }
        return sumMax - sumMin;
    }
}
