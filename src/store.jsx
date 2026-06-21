import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    immer((set) => ({
      names: ['Айбек', 'Искандер'],

      addName: (newName) =>
        set((state) => {
          if (newName.trim() !== '') {
            state.names.push(newName)
          }
        }),
    })),
    {
      name: 'names-storage',
    }
  )
)

export default useStore