function getunique(arr) {
    return [...new Set(arr)];
}
const data = [10, 8, 7, 10, 9, 9, 11];
console.log(getunique(data));