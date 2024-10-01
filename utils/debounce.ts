type DebouncedFunction<F extends (...args: any[]) => any> = (...args: Parameters<F>) => void;
export const debounce = <F extends (...args: any[]) => any>(func: F, delay: number = 500): DebouncedFunction<F> => {
  let timer: NodeJS.Timeout | null;

  return function (this: ThisParameterType<F>, ...args: Parameters<F>) {
    const context = this as unknown as ThisParameterType<F>;

    if (timer) clearTimeout(timer);

    timer = setTimeout(() => {
      timer = null;
      func.apply(context, args);
    }, delay);
  };
};
