/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    let mp = new Map();
    for(let i=0;i<nums.length;i++){
        let num=nums[i];
        mp.set(num,i);
    }
    for(let [oldnum,newnum] of operations){
        let idx = mp.get(oldnum);;
        nums[idx]=newnum;
        mp.delete(oldnum);
        mp.set(newnum,idx);
    }
    return nums;
};
