// My implementation of filter method.

interface Array<T> {
  myFilter(
    callbackFn: (value: T, index: number, array: Array<T>) => boolean,
    thisArg?: any,
  ): Array<T>;
}

Array.prototype.myFilter = function <T>(
  this: T[],
  callbackFunc: (element: T, index: number, array: Array<T>) => boolean,
  thisArg?: any,
) {
  const originalLength: number = this.length;
  const filteredArray: Array<T> = [];

  for (let i = 0; i < originalLength; i++) {
    if (i in this) {
      const elementValue = this[i];
      if (callbackFunc.call(thisArg, elementValue, i, this)) {
        filteredArray.push(elementValue);
      }
    }
  }

  return filteredArray;
};

interface Array<T> {
  myReduce<U>(
    callbackFn: (
      previousValue: U,
      currentValue: T,
      currentIndex: number,
      array: T[],
    ) => U,
    initialValue?: U,
  ): U;
}

Array.prototype.myReduce = function<T, U> (
    this: T[],
    callbackFn: (previousValue: U, currentValue: T, index: number, array: T[]) => U, 
    initialValue?: U
  )
  {
  const initialLegth = this.length;
  let result = initialValue as U;
  for (let i = 0; i < initialLegth; i++) {
    if (i in this) {
      const elementValue = this[i];
      result = callbackFn(result, elementValue, i, this);
    }
  }
  return result;
};