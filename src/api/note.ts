import axios from './index'
import type { Note } from '@/types/Node'

export const getNotes = <T>() => {
  return axios.get<T>(`/notes`) as Promise<T>
}
export const addNote = <T>(note: Note) => {
  try {
    return axios.post<T>(`/notes`, note) as Promise<T>
  } catch (error) {
    console.log(error)
  }
}
export const updateNote = <T>(id: string, note: Note) => {
  try {
    return axios.put<T>(`/notes/${id}`, note) as Promise<T>
  } catch (error) {
    console.log(error)
  }
}
export const deleteNote = <T>(id: string) => {
  try {
    return axios.delete<T>(`/notes/${id}`) as Promise<T>
  } catch (error) {
    console.log(error)
  }
}
export const getNote = <T>(id: string) => {
  try {
    return axios.get<T>(`/notes/${id}`) as Promise<T>
  } catch (error) {
    console.log(error)
  }
}
