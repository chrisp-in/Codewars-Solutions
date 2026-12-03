function findScreenHeight(width, ratio) {
    const ratioParts = ratio.split(":");
    const[ratioWidth,ratioHeight] = ratioParts;
    const height = Math.trunc((width * Number(ratioHeight)) / Number(ratioWidth));
    return `${width}x${height}`;
}
​