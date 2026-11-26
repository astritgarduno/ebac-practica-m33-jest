const { sumArray, countWords, findMax, isDivisible } = require('../js/functions');

describe("tests for sumArray", () => {
    it('should return the sum of every element in the array with positive numbers', () => {
        expect(sumArray([1, 2, 3, 4])).toBe(10);
    });

    it('should return the sum of every element in the array with negative numbers', () => {
        expect(sumArray([-5, -6, -7, -8])).toBe(-26);
    });

    it('should return 0 if the array is empty', () => {
        expect(sumArray([])).toBe(0);
    });

    it('should return the sum despite the array has 0', () => {
        expect(sumArray([0, 1, 2, 3, 0])).toBe(6);
    });
});

describe ('tests for countWords', () => {
    it('should return the number of words in a normal string', () => {
        expect(countWords('Hola mundo esto es una prueba')).toBe(6);
    });

    it('should return the number of words despite the spaces at the beginning and end of it', () => {
        expect(countWords(' Práctica 33 aprendiendo Jest ')).toBe(4);
    });

    it('should return 0 if the string is empty', () => {
        expect(countWords('')).toBe(0);
    });

    it('should return the number of words despite the consecutive spaces between them', () => {
        expect(countWords(' Jest  ayuda  escribir  y  ejecutar  tests  rápida  y  sencilla ')).toBe(9);
    });
});

describe ('tests for findMax', () => {
    it('should return the maximum number with positive numbers', () => {
        expect(findMax([5, 2, 9, 3])).toBe(9);
    });

    it('should return the maximum number with negative numbers', () => {
        expect(findMax([-1, -2, -5, -8])).toBe(-1);
    });

    it('should return null if the array is empty', () => {
        expect(findMax([])).toBe(null);
    });

    it('should return the maximum number despite the array is the same number', () => {
        expect(findMax([77, 77, 77, 77])).toBe(77);
    })
});

describe ('tests for isDivisible', () => {
    it('should return true if the number is divisible', () => {
        expect(isDivisible(252, 3)).toBe(true);
    });

    it('should return false if the number is not divisible', () => {
        expect(isDivisible(269, 5)).toBe(false);
    });

    it('should return error message if the divisor is 0', () => {
        expect(isDivisible(21, 0)).toBe('No se puede dividir entre cero');
    });

    it('should return result despite the number is negative', () => {
        expect(isDivisible(-15, -5)).toBe(true);
    });
});