var subArrayRanges = function(nums) {
    let ans = 0;
    for (let i = 0; i < nums.length; i++) {
        let lo = nums[i], hi = nums[i];
        for (let j = i + 1; j < nums.length; j++) {
            lo = Math.min(lo, nums[j]);
            hi = Math.max(hi, nums[j]);
            ans += hi - lo;
        }
    }

    return ans;
};
