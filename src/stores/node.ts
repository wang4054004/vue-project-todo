// import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Note } from '@/types/Node'
import { getNotes, addNote, updateNote, deleteNote, getNote } from '@/api/note'

export const useNodeStore = defineStore('listNode', {
  state: () => {
    return {
      list: [] as Note[],
      currentNote: {} as Note,
    }
  },
  actions: {
    async getNoteList() {
      const res = (await getNotes()) as Note[]
      this.list = res
      return res
    },
    async addNote(note: Note) {
      console.log(2)

      await addNote(note)
      console.log(5)

      await this.getNoteList()
    },
    async updateNote(id: string, note: Note) {
      try {
        await updateNote(id, note)
      } catch (error) {
        console.log(error)
      }
      await this.getNoteList()
    },
    async deleteNote(id: string) {
      try {
        await deleteNote(id)
      } catch (error) {
        console.log(error)
      }
      await this.getNoteList()
    },
    async getNoteById(id: string) {
      console.log('Action getNoteById 被调用了, id:', id)
      try {
        const res = (await getNote(id)) as Note
        this.currentNote = res

        return res
      } catch (error) {
        console.log(error)
      }
    },
  },
})
