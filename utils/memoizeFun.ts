const memoize = <T extends (...args: any[]) => any>(fn: T) => {
  const cache: { [key: string]: ReturnType<T> } = {};
  return (...args: Parameters<T>): ReturnType<T> => {
    const key = JSON.stringify(args);
    if (!cache[key]) {
      cache[key] = fn(...args);
    }
    return cache[key];
  };
};

export default memoize;
// const slowSquare = (n: number) => n * n;
// const memoizedSquare = memoize(slowSquare);
// console.log(memoizedSquare(4));
// 16 (cached on second call)
