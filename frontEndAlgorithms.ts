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
  callbackFanc: (previousValue: U, currentValue: T, currentIndex: number, array: T[]) => U,
  initialValue?: U
) {
  const initialLegth: number = this.length;
  let result = initialValue as U;
  let k: number = 0;
	const notInitialValue = arguments.length < 2;

  if (notInitialValue) {
      while(k < initialLegth && !(k in this)) {
    		k++;
  		}
      if (k >= initialLegth) {
        throw new TypeError('It is empty array!!!')
      }
      result = this[k] as unknown as U;
      k++;
  } else {
    result = initialValue as unknown as U;
  }
  
  for (; k < initialLegth; k++) {
    if (k in this) {
      const elementValue = this[k];
      result = callbackFanc(result, elementValue, k, this);
    }
  }
  return result;
};

// Implementation of get method.

export default function get<T>(
  objectParam: Record<string, any>,
  pathParam: string | Array<string | number>,
  defaultValue?: T,
): T | undefined {
  const path: string | Array<string | number>  = Array.isArray(pathParam) ? pathParam : pathParam.split('.');
	let index: number = 0;
  const len = path.length;
  
	while(objectParam != null && index < len) {
    objectParam = objectParam[String(path[index++])]
  }

  const value = index && index === len ? objectParam : undefined;
  
  return (value !== undefined ? value : defaultValue) as T;
}

// Implementation promise.all();

export default function promiseAll<T extends readonly unknown[] | []>(
  iterable: T,
): Promise<{ -readonly [P in keyof T]: Awaited<T[P]> }> {
  return new Promise((resolve, reject) => {
    const result = new Array(iterable.length);
    let unresolved = iterable.length;
    if (unresolved === 0) {
      resolve(result as { -readonly [P in keyof T]: Awaited<T[P]> });
      return;
    }

    iterable.forEach(async (element: any, index: number) => {
      try {
        const value = await element;
        result[index] = value;
        unresolved -= 1;
        if (unresolved === 0) {
          resolve(result as { -readonly [P in keyof T]: Awaited<T[P]> });
        }
      } catch (err) {
        reject(err);
      }
    })
  }
);
}

// Implementation of bind() method.

interface Function {
  myBind(this: Function, thisArg: any, ...argArray: any[]): Function;
}

Function.prototype.myBind = function (
  this: Function,
  thisArg: any,
  ...argArray: any[]
) {
  const originalFunction = this;
  return function(...args: any[]) {
    return originalFunction.apply(thisArg, [...argArray, ...args]);
  }
};

// Implementation of throttle() method

type ThrottleFunction<T extends any[]> = (this: any, ...args: T) => any;

export default function throttle<T extends any[]>(
  func: ThrottleFunction<T>,
  wait: number,
): ThrottleFunction<T> {
	let allowThrottle = false;
  return function(...args) {
    if (allowThrottle) {
      return;
    }
    allowThrottle = true;
    func.apply(this, args);
    setTimeout(function() {
      allowThrottle = false;
    }, wait)
  }
}

// Implementation of flatten() method
export default function flatten<T>(array: Array<T | T[]>): T[] {
  const result: T[] = [];
  for (const item of array) {
    if (Array.isArray(item)) {
      result.push(...flatten(item));
    } else {
      result.push(item);
    }
  }
  return result;
}