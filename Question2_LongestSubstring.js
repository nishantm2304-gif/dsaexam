
let suck = "abcabcbb";

function lengthOfLongestSubstring(suck) {

    let set = new Set();
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < suck.length; right++) {

        while (set.has(suck[right])) {
            set.delete(suck[left]);
            left++;
        }

        set.add(suck[right]);

        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
}

console.log(lengthOfLongestSubstring(suck));
