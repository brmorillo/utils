import { ValidationError } from '../errors';

export class SortUtils {
  /**
   * Bubble Sort
   * Best Case: O(n) - Already sorted list
   * Worst Case: O(n²) - List in reverse order
   * Average Case: O(n²)
   * Stable: Yes
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Simple but inefficient for large lists.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.bubbleSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static bubbleSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  }

  /**
   * Merge Sort
   * Best Case: O(n log n)
   * Worst Case: O(n log n)
   * Average Case: O(n log n)
   * Stable: Yes
   * In-Place: No
   * Algorithm Type: Comparison
   * Characteristics: Divide and conquer, requires additional space for merging.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.mergeSort({ array: [3, 1, 4, 1, 5] }); // [1, 1, 3, 4, 5]
   */
  static mergeSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const result = SortUtils.mergeSortRecursive(array);

    if (inPlace) {
      array.splice(0, array.length, ...result);
      return array;
    }
    return result;
  }

  private static mergeSortRecursive<T>(array: T[]): T[] {
    if (array.length <= 1) return [...array];

    const mid = Math.floor(array.length / 2);
    const left = SortUtils.mergeSortRecursive(array.slice(0, mid));
    const right = SortUtils.mergeSortRecursive(array.slice(mid));

    return SortUtils.merge(left, right);
  }

  private static merge<T>(left: T[], right: T[]): T[] {
    const result: T[] = [];
    while (left.length && right.length) {
      if (left[0] < right[0]) result.push(left.shift()!);
      else result.push(right.shift()!);
    }
    return [...result, ...left, ...right];
  }

  /**
   * Quick Sort
   * Best Case: O(n log n) - Balanced partitions
   * Worst Case: O(n²) - Highly unbalanced partitions (e.g., already sorted list)
   * Average Case: O(n log n)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Divide and conquer, efficient in most cases but can be slow for already sorted lists.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.quickSort({ array: [5, 2, 9, 1, 7] }); // [1, 2, 5, 7, 9]
   */
  static quickSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    if (array.length <= 1) return inPlace ? array : [...array];

    const result = SortUtils.quickSortRecursive(array);

    if (inPlace) {
      array.splice(0, array.length, ...result);
      return array;
    }
    return result;
  }

  private static quickSortRecursive<T>(array: T[]): T[] {
    if (array.length <= 1) return [...array];

    const pivot = array[array.length - 1];
    const left = array.filter(
      (val, idx) => val <= pivot && idx !== array.length - 1,
    );
    const right = array.filter(val => val > pivot);

    return [
      ...SortUtils.quickSortRecursive(left),
      pivot,
      ...SortUtils.quickSortRecursive(right),
    ];
  }

  /**
   * Heap Sort
   * Best Case: O(n log n) - All elements are nearly sorted
   * Worst Case: O(n log n)
   * Average Case: O(n log n)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Efficient sorting based on binary heaps. Not stable but guarantees O(n log n) time.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.heapSort({ array: [5, 2, 9, 1, 7] }); // [1, 2, 5, 7, 9]
   */
  static heapSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];

    const heapify = (n: number, i: number) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      if (left < n && arr[left] > arr[largest]) largest = left;
      if (right < n && arr[right] > arr[largest]) largest = right;

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(n, largest);
      }
    };

    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
      heapify(arr.length, i);
    }

    for (let i = arr.length - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      heapify(i, 0);
    }

    return arr;
  }

  /**
   * Selection Sort
   * Best Case: O(n²)
   * Worst Case: O(n²)
   * Average Case: O(n²)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Simple and intuitive, but inefficient for large lists. Always O(n²) regardless of input.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.selectionSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static selectionSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    for (let i = 0; i < arr.length; i++) {
      let minIndex = i;
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
          minIndex = j;
        }
      }
      if (minIndex !== i) {
        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      }
    }
    return arr;
  }

  /**
   * Insertion Sort
   * Best Case: O(n) - Already sorted list
   * Worst Case: O(n²) - Reverse sorted list
   * Average Case: O(n²)
   * Stable: Yes
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Simple and efficient for small or nearly sorted lists. Performs well with incremental sorting.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.insertionSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static insertionSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    for (let i = 1; i < arr.length; i++) {
      const current = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > current) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = current;
    }
    return arr;
  }

  /**
   * Shell Sort
   * Best Case: O(n log² n) - With optimal gap sequence
   * Worst Case: O(n²) - With worst gap sequence
   * Average Case: O(n log² n)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Generalized version of Insertion Sort, uses a gap sequence to reduce comparisons.
   *                  Efficient for medium-sized datasets, but not stable.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.shellSort({ array: [5, 2, 9, 1, 7] }); // [1, 2, 5, 7, 9]
   */
  static shellSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    let gap = Math.floor(arr.length / 2);

    while (gap > 0) {
      for (let i = gap; i < arr.length; i++) {
        const temp = arr[i];
        let j = i;

        while (j >= gap && arr[j - gap] > temp) {
          arr[j] = arr[j - gap];
          j -= gap;
        }
        arr[j] = temp;
      }
      gap = Math.floor(gap / 2);
    }

    return arr;
  }

  /**
   * Counting Sort
   * Best Case: O(n + k) - n is the size of the array, k is the range of numbers
   * Worst Case: O(n + k)
   * Average Case: O(n + k)
   * Stable: Yes
   * In-Place: No
   * Algorithm Type: Non-Comparison
   * Characteristics: Works well for integers within a limited range.
   *                  Requires auxiliary space for the count array. Not efficient for large ranges.
   * @param {object} params - The parameters for the method.
   * @param {number[]} params.array - Array of integers to sort.
   * @param {number} params.maxValue - Maximum value in the array.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {number[]} Sorted array.
   * @example
   * SortUtils.countingSort({ array: [4, 2, 2, 8, 3], maxValue: 8 }); // [2, 2, 3, 4, 8]
   */
  static countingSort({
    array,
    maxValue,
    inPlace = false,
  }: {
    array: number[];
    maxValue: number;
    inPlace?: boolean;
  }): number[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');
    if (array.some(num => num < 0))
      throw new ValidationError(
        'Counting Sort only supports non-negative integers',
      );
    if (!Number.isInteger(maxValue) || maxValue < 0)
      throw new ValidationError('Maximum value must be a non-negative integer');

    const count = new Array(maxValue + 1).fill(0);
    const output = new Array(array.length);

    for (const num of array) {
      count[num]++;
    }

    for (let i = 1; i < count.length; i++) {
      count[i] += count[i - 1];
    }

    for (let i = array.length - 1; i >= 0; i--) {
      output[count[array[i]] - 1] = array[i];
      count[array[i]]--;
    }

    if (inPlace) {
      array.splice(0, array.length, ...output);
      return array;
    }
    return output;
  }

  /**
   * Radix Sort
   * Best Case: O(nk) - n is the number of elements, k is the number of digits
   * Worst Case: O(nk)
   * Average Case: O(nk)
   * Stable: Yes
   * In-Place: No
   * Algorithm Type: Non-Comparison
   * Characteristics: Effective for integers or strings with a fixed length.
   *                  Processes numbers digit by digit using Counting Sort as a subroutine.
   *                  Requires additional space for intermediate sorting.
   * @param {object} params - The parameters for the method.
   * @param {number[]} params.array - Array of non-negative integers to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {number[]} Sorted array.
   * @example
   * SortUtils.radixSort({ array: [170, 45, 75, 90, 2, 802] }); // [2, 45, 75, 90, 170, 802]
   */
  static radixSort({
    array,
    inPlace = false,
  }: {
    array: number[];
    inPlace?: boolean;
  }): number[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');
    if (array.length === 0) return inPlace ? array : [];
    if (array.some(num => num < 0))
      throw new ValidationError(
        'Radix Sort only supports non-negative integers',
      );

    const source = array;
    let working: number[] = [...array];
    const max = Math.max(...working);
    let exp = 1;

    const countingSortForRadix = (arr: number[], exp: number): number[] => {
      const output = new Array(arr.length).fill(0);
      const count = new Array(10).fill(0);

      for (const num of arr) {
        const digit = Math.floor(num / exp) % 10;
        count[digit]++;
      }

      for (let i = 1; i < count.length; i++) {
        count[i] += count[i - 1];
      }

      for (let i = arr.length - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
      }

      return output;
    };

    while (Math.floor(max / exp) > 0) {
      working = countingSortForRadix(working, exp);
      exp *= 10;
    }

    if (inPlace) {
      source.splice(0, source.length, ...working);
      return source;
    }
    return working;
  }

  /**
   * Bucket Sort
   * Best Case: O(n + k) - n is the number of elements, k is the number of buckets
   * Worst Case: O(n²) - When all elements fall into a single bucket
   * Average Case: O(n + k)
   * Stable: Yes (depends on the sorting algorithm used inside buckets)
   * In-Place: No
   * Algorithm Type: Non-Comparison
   * Characteristics: Divides the input into buckets, sorts each bucket individually, and merges them.
   *                  Works well for uniformly distributed data. Efficiency depends on the number of buckets.
   * @param {object} params - The parameters for the method.
   * @param {number[]} params.array - Array of floating-point numbers to sort.
   * @param {number} [params.bucketSize] - Size of each bucket. Defaults to 5.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {number[]} Sorted array.
   * @example
   * SortUtils.bucketSort({ array: [0.42, 0.32, 0.73, 0.12] }); // [0.12, 0.32, 0.42, 0.73]
   * SortUtils.bucketSort({ array: [29, 25, 3, 49, 9, 37], bucketSize: 10 }); // [3, 9, 25, 29, 37, 49]
   */
  static bucketSort({
    array,
    bucketSize = 5,
    inPlace = false,
  }: {
    array: number[];
    bucketSize?: number;
    inPlace?: boolean;
  }): number[] {
    if (array.length <= 1) return inPlace ? array : [...array];

    const minValue = Math.min(...array);
    const maxValue = Math.max(...array);
    const bucketCount = Math.floor((maxValue - minValue) / bucketSize) + 1;
    const buckets: number[][] = Array.from({ length: bucketCount }, () => []);

    for (const num of array) {
      const bucketIndex = Math.floor((num - minValue) / bucketSize);
      buckets[bucketIndex].push(num);
    }

    const result = buckets.reduce((sortedArray, bucket) => {
      return sortedArray.concat(SortUtils.insertionSort({ array: bucket }));
    }, [] as number[]);

    if (inPlace) {
      array.splice(0, array.length, ...result);
      return array;
    }
    return result;
  }

  /**
   * Tim Sort (Basic Implementation)
   * Best Case: O(n) - Already sorted input
   * Worst Case: O(n log n)
   * Average Case: O(n log n)
   * Stable: Yes
   * In-Place: No
   * Algorithm Type: Comparison
   * Characteristics: Combines the advantages of Merge Sort and Insertion Sort.
   *                  Efficient on real-world datasets and used in Python and Java's built-in sort.
   *                  Uses small runs and merges them.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.timSort({ array: [5, 2, 9, 1, 7] }); // [1, 2, 5, 7, 9]
   */
  static timSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const result = inPlace ? array : [...array];
    const RUN = 32;

    const insertionSort = (arr: T[], left: number, right: number) => {
      for (let i = left + 1; i <= right; i++) {
        const temp = arr[i];
        let j = i - 1;
        while (j >= left && arr[j] > temp) {
          arr[j + 1] = arr[j];
          j--;
        }
        arr[j + 1] = temp;
      }
    };

    const merge = (arr: T[], l: number, m: number, r: number) => {
      const len1 = m - l + 1;
      const len2 = r - m;
      const left = new Array(len1);
      const right = new Array(len2);

      for (let i = 0; i < len1; i++) left[i] = arr[l + i];
      for (let i = 0; i < len2; i++) right[i] = arr[m + 1 + i];

      let i = 0,
        j = 0,
        k = l;

      while (i < len1 && j < len2) {
        if (left[i] <= right[j]) {
          arr[k] = left[i];
          i++;
        } else {
          arr[k] = right[j];
          j++;
        }
        k++;
      }

      while (i < len1) {
        arr[k] = left[i];
        i++;
        k++;
      }

      while (j < len2) {
        arr[k] = right[j];
        j++;
        k++;
      }
    };

    const n = result.length;
    for (let i = 0; i < n; i += RUN) {
      insertionSort(result, i, Math.min(i + RUN - 1, n - 1));
    }

    for (let size = RUN; size < n; size = 2 * size) {
      for (let left = 0; left < n; left += 2 * size) {
        const mid = left + size - 1;
        const right = Math.min(left + 2 * size - 1, n - 1);

        if (mid < right) {
          merge(result, left, mid, right);
        }
      }
    }

    return result;
  }

  /**
   * Bogo Sort
   * Best Case: O(n) - The array is already sorted
   * Worst Case: O(n!) - Completely unsorted array
   * Average Case: O(n × n!)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Randomized
   * Characteristics: Inefficient and impractical, only used for educational purposes.
   *                  Shuffles the array randomly until it becomes sorted.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @note Avoid using this algorithm in real-world scenarios.
   * @example
   * SortUtils.bogoSort({ array: [3, 1, 2] }); // [1, 2, 3]
   */
  static bogoSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const isSorted = (arr: T[]): boolean => {
      for (let i = 1; i < arr.length; i++) {
        if (arr[i - 1] > arr[i]) return false;
      }
      return true;
    };

    const shuffle = (arr: T[]): void => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    };

    const arr = inPlace ? array : [...array];
    while (!isSorted(arr)) {
      shuffle(arr);
    }
    return arr;
  }

  /**
   * Gnome Sort
   * Best Case: O(n) - Already sorted array
   * Worst Case: O(n²) - Reverse sorted array
   * Average Case: O(n²)
   * Stable: Yes
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: A variation of Insertion Sort that uses a single loop to traverse the array.
   *                  Simple, but inefficient for large datasets.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.gnomeSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static gnomeSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    let index = 0;

    while (index < arr.length) {
      if (index === 0 || arr[index] >= arr[index - 1]) {
        index++;
      } else {
        [arr[index], arr[index - 1]] = [arr[index - 1], arr[index]];
        index--;
      }
    }

    return arr;
  }

  /**
   * Pancake Sort
   * Best Case: O(n²) - All cases require flips
   * Worst Case: O(n²) - Reverse sorted array
   * Average Case: O(n²)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Sorts the array by repeatedly flipping subarrays.
   *                  Simulates flipping pancakes to sort them by size.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.pancakeSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static pancakeSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];

    const flip = (arr: T[], k: number): void => {
      let start = 0;
      while (start < k) {
        [arr[start], arr[k]] = [arr[k], arr[start]];
        start++;
        k--;
      }
    };

    for (let i = arr.length - 1; i > 0; i--) {
      let maxIndex = 0;

      // Find the index of the maximum element in the unsorted portion
      for (let j = 1; j <= i; j++) {
        if (arr[j] > arr[maxIndex]) {
          maxIndex = j;
        }
      }

      // Flip the maximum element to its correct position
      if (maxIndex !== i) {
        flip(arr, maxIndex);
        flip(arr, i);
      }
    }

    return arr;
  }

  /**
   * Comb Sort
   * Best Case: O(n log n) - Small number of inversions
   * Worst Case: O(n²) - Reverse sorted array
   * Average Case: O(n²)
   * Stable: No
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: An improvement over Bubble Sort by using larger gaps initially to reduce swaps.
   *                  The gap decreases gradually until it becomes 1.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.combSort({ array: [5, 2, 9, 1, 7] }); // [1, 2, 5, 7, 9]
   */
  static combSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    const shrinkFactor = 1.3;
    let gap = arr.length;
    let sorted = false;

    while (!sorted) {
      gap = Math.floor(gap / shrinkFactor);
      if (gap <= 1) {
        gap = 1;
        sorted = true;
      }

      for (let i = 0; i + gap < arr.length; i++) {
        if (arr[i] > arr[i + gap]) {
          [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]];
          sorted = false;
        }
      }
    }

    return arr;
  }

  /**
   * Cocktail Shaker Sort
   * Best Case: O(n) - Already sorted array
   * Worst Case: O(n²) - Reverse sorted array
   * Average Case: O(n²)
   * Stable: Yes
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: A bi-directional variant of Bubble Sort that sorts in both directions.
   *                  Eliminates turtles (small elements at the end of the array).
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.cocktailShakerSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static cocktailShakerSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];
    let start = 0;
    let end = arr.length - 1;
    let swapped = true;

    while (swapped) {
      swapped = false;

      // Forward pass
      for (let i = start; i < end; i++) {
        if (arr[i] > arr[i + 1]) {
          [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
          swapped = true;
        }
      }
      end--;

      // Backward pass
      for (let i = end; i > start; i--) {
        if (arr[i] < arr[i - 1]) {
          [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
          swapped = true;
        }
      }
      start++;
    }

    return arr;
  }

  /**
   * Bitonic Sort
   * Best Case: O(n log² n)
   * Worst Case: O(n log² n)
   * Average Case: O(n log² n)
   * Stable: No
   * In-Place: No
   * Algorithm Type: Parallel, Comparison
   * Characteristics: Highly efficient for parallel computing systems.
   *                  Not commonly used in sequential systems due to overhead.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.bitonicSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static bitonicSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];

    const compareAndSwap = (
      arr: T[],
      i: number,
      j: number,
      ascending: boolean,
    ): void => {
      if (arr[i] > arr[j] === ascending) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    };

    const bitonicMerge = (
      arr: T[],
      low: number,
      count: number,
      ascending: boolean,
    ): void => {
      if (count > 1) {
        const mid = Math.floor(count / 2);
        for (let i = low; i < low + mid; i++) {
          compareAndSwap(arr, i, i + mid, ascending);
        }
        bitonicMerge(arr, low, mid, ascending);
        bitonicMerge(arr, low + mid, mid, ascending);
      }
    };

    const bitonicSortRecursive = (
      arr: T[],
      low: number,
      count: number,
      ascending: boolean,
    ): void => {
      if (count > 1) {
        const mid = Math.floor(count / 2);
        bitonicSortRecursive(arr, low, mid, true);
        bitonicSortRecursive(arr, low + mid, mid, false);
        bitonicMerge(arr, low, count, ascending);
      }
    };

    bitonicSortRecursive(arr, 0, arr.length, true);
    return arr;
  }

  /**
   * Stooge Sort
   * Best Case: O(n².7095)
   * Worst Case: O(n².7095)
   * Average Case: O(n².7095)
   * Stable: Yes
   * In-Place: Yes
   * Algorithm Type: Comparison
   * Characteristics: Inefficient and used only for academic purposes.
   *                  Recursively swaps elements to sort the array.
   * @param {object} params - The parameters for the method.
   * @param {T[]} params.array - Array to sort.
   * @param {boolean} [params.inPlace=false] - When `false` (default), a new sorted array is returned and the input is left untouched. When `true`, the input array is sorted in place and the same reference is returned.
   * @returns {T[]} Sorted array.
   * @example
   * SortUtils.stoogeSort({ array: [5, 2, 9, 1] }); // [1, 2, 5, 9]
   */
  static stoogeSort<T>({
    array,
    inPlace = false,
  }: {
    array: T[];
    inPlace?: boolean;
  }): T[] {
    if (!Array.isArray(array))
      throw new ValidationError('Input must be an array');

    const arr = inPlace ? array : [...array];

    const stoogeSortRecursive = (
      arr: T[],
      start: number,
      end: number,
    ): void => {
      if (arr[start] > arr[end]) {
        [arr[start], arr[end]] = [arr[end], arr[start]];
      }

      if (end - start + 1 > 2) {
        const third = Math.floor((end - start + 1) / 3);
        stoogeSortRecursive(arr, start, end - third);
        stoogeSortRecursive(arr, start + third, end);
        stoogeSortRecursive(arr, start, end - third);
      }
    };

    stoogeSortRecursive(arr, 0, arr.length - 1);
    return arr;
  }
}
