export const buildArray = (values: number[]): [number, number][] => values.reduce((arr, value) => {
    const arrIndex = arr.findIndex(([key]) => key === value);
    if (arrIndex !== -1) {
        arr[arrIndex][1] += 1;
    } else {
        arr.push([value, 1]);
    }
    return arr;
}, [] as [number, number][]);

export const calculateSum = (arr: [number, number][]): number => arr.slice(0, 3).reduce((sum, [key]) => sum * key, 1);