var rotate = function(nums, k) {
    const n = nums.length;
    const steps = k % n;
    const rotate = nums.slice(-steps).concat(nums.slice(0, -steps));
    return nums.splice(0, n, ...rotate)
};