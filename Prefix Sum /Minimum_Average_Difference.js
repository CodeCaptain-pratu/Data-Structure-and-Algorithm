/**
 * @param {number[]} nums
 * @return {number}
 */
//Brute force 
var minimumAverageDifference = function(nums) {
    let n = nums.length;
    let mindiff = Infinity;
    for(let i=0;i<n;i++){
        let leftsum = 0;
        for(let j=0;j<=i;j++){
            leftsum+=nums[j];
        }
        let rightsum = 0;
        for(let j=i+1;j<n;j++){
            rightsum+=nums[j];
        }
        let leftavg=Math.floor(leftsum/(i+1))
        let rightavg=0;
        if(i!==n-1){
            rightavg=Math.floor(rightsum/(n-i-1))
        }
        let diff = Math.abs(leftavg-rightavg);
        if(diff<mindiff){
            mindiff=diff;
            ans=i
        }
    }
    return ans;
};

// optimize approach 
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    let n = nums.length;
    let totalsum=0;
    for(let num of nums){
        totalsum+=num;
    }
    let leftsum=0;
    let ans;
    let mindiff=Infinity;
    for(let i=0;i<n;i++){
        leftsum+=nums[i];
        let rightsum=totalsum-leftsum;
        let leftavg=Math.floor(leftsum/(i+1));
        let rightavg=0;
        if(i!==n-1){
            rightavg=Math.floor(rightsum/(n-i-1));
        }
        let diff=Math.abs(leftavg-rightavg);
        if(diff<mindiff){
            mindiff=diff;
            ans=i;
        }
    }
    return ans;
};
