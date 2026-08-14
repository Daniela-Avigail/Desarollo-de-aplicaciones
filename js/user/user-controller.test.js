const User = require('./user.js')
const UserController = require('./user-controller.js')

describe('UserController', () => {
  let controller

  beforeEach(() => {
    controller = new UserController()
  })

  describe('add()', () => {
    test('agrega un usuario que no está en la lista de usuarios', () => {
      const user = new User(1, 'Ana', 'ana@example.com')
      const result = controller.add(user)

      expect(result).toBe(true)
      expect(controller.users).toContain(user)
    })
  })

  describe('remove()', () => {
    test('intenta eliminar un usuario que no está en la lista de usuarios', () => {
      const result = controller.remove(999)

      expect(result).toBe(false)
      expect(controller.users.length).toBe(0)
    })
  })

  describe('findByEmail()', () => {
    test('encuentra un usuario existente por su email', () => {
      const user = new User(1, 'Ana', 'ana@example.com')
      controller.add(user)

      expect(controller.findByEmail('ana@example.com')).toBe(user)
    })

    test('retorna null si el email no existe en la lista', () => {
      expect(controller.findByEmail('noexiste@example.com')).toBeNull()
    })
  })

  describe('findById()', () => {
    test('encuentra un usuario existente por su id', () => {
      const user = new User(2, 'Luis', 'luis@example.com')
      controller.add(user)

      expect(controller.findById(2)).toBe(user)
    })

    test('retorna null si el id no existe en la lista', () => {
      expect(controller.findById(999)).toBeNull()
    })
  })
})
