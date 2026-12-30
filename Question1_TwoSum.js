
let nums = [2, 7, 11, 15];
let target = 9;

function twoSum(nums, target) {

    let map = new Map();

    for (let i = 0; i < nums.length; i++) {

        let required = target - nums[i];

        if (map.has(required)) {
            return [map.get(required), i];
        }

        map.set(nums[i], i);
    }

    return [];
}

console.log(twoSum(nums, target));


