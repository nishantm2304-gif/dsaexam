
let cherry = [4, 5, 2, 25];

function nextGreaterEle(cherry) {

    let result = new Array(cherry.length).fill(-1);
    let stack = [];

    for (let i = cherry.length - 1; i >= 0; i--) {

        while (stack.length > 0 && stack[stack.length - 1] <= cherry[i]) {
            stack.pop();
        }

        if (stack.length > 0) {
            result[i] = stack[stack.length - 1];
        }

        stack.push(cherry[i]);
    }

    return result;
}

console.log(nextGreaterEle(cherry));

