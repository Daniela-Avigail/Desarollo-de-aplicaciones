const { divide, multiply } = require('./calculator.js')

describe('divide()', () => {
  test('divide 10 entre 2 debe retornar 5', () => {
    expect(divide(10, 2)).toBe(5)
  })

  test('divide 9 entre 3 debe retornar 3', () => {
    expect(divide(9, 3)).toBe(3)
  })
})

describe('multiply()', () => {
  test('multiply 4 por 5 debe retornar 20', () => {
    expect(multiply(4, 5)).toBe(20)
  })

  test('multiply -3 por 6 debe retornar -18', () => {
    expect(multiply(-3, 6)).toBe(-18)
  })
})

describe('divide() - división por 0', () => {
  test('divide(10, 0) debe lanzar un error en lugar de retornar Infinity', () => {
    expect(() => divide(10, 0)).toThrow('No se puede dividir por 0')
  })
})