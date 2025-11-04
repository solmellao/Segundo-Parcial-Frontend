import type { Book, BookInCart } from '@/models/Book'
import { defineStore } from 'pinia'

interface CartState {
  isLoading: boolean
  data: BookInCart[]
  error: string | null
}

export const useCartStore = defineStore('cart', {
  state: (): CartState => ({
    isLoading: false,
    data: [],
    error: null,
  }),

  actions: {
    addBook(book: Book) {
      const existe = this.data.find((item) => item.id === book.id)

      if (existe) {
        existe.qty += 1
      } else {
        const nuevoItem: BookInCart = {
          id: book.id,
          title: book.title,
          author: book.author,
          price: book.price,
          qty: 1,
        }
        this.data.push(nuevoItem)
      }

      this.error = null
    },

    removeBook(id: number) {
      const item = this.data.find((item) => item.id === id)

      if (!item) {
        this.error = `No se encontró el libro con ID ${id}`
        return
      }

      if (item.qty > 1) {
        item.qty--
        console.log(` Cantidad reducida: ${item.title} (quedan ${item.qty})`)
      } else {
        const index = this.data.findIndex((item) => item.id === id)
        this.data.splice(index, 1)
        console.log(` Eliminado completamente: ${item.title}`)
      }

      this.error = null
    },

    clearCart() {
      this.data = []
      this.error = null
    },
  },

  getters: {
    totalBooks: (state): number => {
      return state.data.reduce((total, item) => total + item.qty, 0)
    },

    totalPrice: (state): number => {
      return state.data.reduce((total, item) => total + item.price * item.qty, 0)
    },
  },
})
