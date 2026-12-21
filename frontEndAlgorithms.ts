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