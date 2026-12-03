function findScreenHeight(width, ratio) {
    const separator = ratio.split(":");
    const[divisor,multiplier] = separator;
    const height = Math.trunc((width * Number(multiplier)) / Number(divisor));
    return `${width}x${height}`;
}
console.log(findScreenHeight(1024,"4:3"));