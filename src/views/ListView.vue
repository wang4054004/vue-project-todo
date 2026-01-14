<template>
  <div class="note-box">
    <div class="note-box-top">
      <button class="note-box-top-btn" @click="addNote">添加</button>
      <!-- 添加回车搜索笔记 -->
      <input
        type="text"
        class="search-input"
        placeholder="搜索笔记..."
        v-model="searchKeyword"
        @keyup.enter="searchNotes"
      />
      <button class="note-box-top-btn" @click="searchNotes">搜索</button>
    </div>
    <div class="list-box">
      <div class="left-list">
        <div
          class="list-item"
          v-for="value in leftNotes"
          :key="value.id"
          @click="updateNote(value)"
        >
          <div class="item-content">
            <p class="item-content-title">{{ value.title }}</p>
            <p class="item-content-text">{{ value.content }}</p>
          </div>
          <div class="item-bottom">
            <p>{{ value.dates }}</p>
          </div>
        </div>
      </div>
      <div class="right-list">
        <div
          class="list-item"
          v-for="value in rightNotes"
          :key="value.id"
          @click="updateNote(value)"
        >
          <div class="item-content">
            <p class="item-content-title">{{ value.title }}</p>
            <p class="item-content-text">{{ value.content }}</p>
          </div>
          <div class="item-bottom">
            <p>{{ value.dates }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
// import { getNotes } from '@/api/note'
import { ref } from 'vue'
import type { NoteList, Note } from '@/types/Node'
import { useNodeStore } from '@/stores/node'
import { useRouter } from 'vue-router'
// import { nextTick } from 'vue'
const router = useRouter()
const notesvalues = ref([] as NoteList['data'])
// const leftNotes = computed(() => notesvalues.value.filter((_, index) => index % 2 === 0))
// const rightNotes = computed(() => notesvalues.value.filter((_, index) => index % 2 === 1))
const rightNotes = ref([] as Note[])
const leftNotes = ref([] as Note[])
const nodeStore = useNodeStore()
const searchKeyword = ref('')

const addNote = () => {
  router.push({ name: 'add' })
}
const searchNotes = () => {
  if (!searchKeyword.value.trim()) {
    notesvalues.value = nodeStore.list.reverse()
    return
  }
  notesvalues.value =
    nodeStore.list.filter((item) => item.title.includes(searchKeyword.value)) ||
    nodeStore.list.filter((item) => item.content.includes(searchKeyword.value))
  if (notesvalues.value.length === 0) {
    //  没有搜索到相关笔记
    alert('没有搜索到相关笔记')
    notesvalues.value = nodeStore.list.reverse()
    searchKeyword.value = ''
  }
}

const adjustColumnHeights = () => {
  // for (const note of notesvalues.value) {
  //   console.log(note.title)
  //   console.log(note.content.length)
  // }
  let leftHeight = 0
  let rightHeight = 0
  for (const note of leftNotes.value) {
    leftHeight += Math.min(note.content.length / 14, 5) * 20 + 46 + 30
  }
  for (const note of rightNotes.value) {
    rightHeight += Math.min(note.content.length / 14, 5) * 20 + 46 + 30
  }

  console.log(leftHeight, rightHeight)
  if (leftHeight > rightHeight) {
    while (leftHeight > rightHeight) {
      const lsnode = leftNotes.value.pop()!
      rightNotes.value.push(lsnode)
      leftHeight -= Math.min(lsnode.content.length / 14, 5) * 20 + 46 + 30
      rightHeight += Math.min(lsnode.content.length / 14, 5) * 20 + 46 + 30
      console.log(leftHeight, rightHeight)
      console.log(lsnode)
      console.log(rightNotes.value)
    }
    leftNotes.value.push(rightNotes.value.pop()!)
  } else {
    while (rightHeight > leftHeight) {
      const rsnode = rightNotes.value.pop()!
      leftNotes.value.push(rsnode)
      leftHeight += Math.min(rsnode.content.length / 14, 5) * 20 + 46 + 30
      rightHeight -= Math.min(rsnode.content.length / 14, 5) * 20 + 46 + 30
      console.log(leftHeight, rightHeight)
      console.log(rsnode)
      console.log(leftNotes.value)
    }
    rightNotes.value.push(leftNotes.value.pop()!)
  }
}

const updateNote = (note: Note) => {
  // console.log('nodeStore 实例:', nodeStore)
  // console.log('store 中的方法列表:', Object.keys(nodeStore))
  // if (typeof nodeStore.getNoteById !== 'function') {
  //   console.error(
  //     '致命错误：getNoteById 真的不是一个函数！当前 store 的 keys 有：',
  //     Object.keys(nodeStore),
  //   )
  //   return
  // }
  useNodeStore().currentNote = note
  router.push({ name: 'update', params: { id: note.id } })
}

nodeStore.getNoteList().then(() => {
  notesvalues.value = nodeStore.list.reverse()
  leftNotes.value = notesvalues.value.filter((_, index) => index % 2 === 0)
  rightNotes.value = notesvalues.value.filter((_, index) => index % 2 === 1)
  adjustColumnHeights()
  console.log(notesvalues.value)
})

// 监听notesvalues变化，调整列高度
// watch(
//   notesvalues,
//   () => {
//     nextTick(() => {
//       adjustColumnHeights()
//     })
//   },
//   { deep: true },
// )
</script>
<style scoped>
.search-input {
  width: 150px;
  height: 30px;
  margin: 5px 10px;
  padding: 0 10px;
  border: 1px solid #ccc;
  border-radius: 0.3rem;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #999;
}
.note-box {
  width: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0 2px;
  box-sizing: border-box;
}

.list-box {
  width: 100%;
  height: 100%;
  overflow: auto;
  display: flex;
  flex-flow: nowrap;
}

.left-list {
  /* border: 1px solid #ccc; */
  width: 50%;
  left: 1px;
  padding-bottom: 50px;
  padding-left: 5px;
}

.right-list {
  /* border: 1px solid #ccc; */
  width: 50%;
  right: 1px;
  padding-bottom: 50px;
  padding-right: 5px;
}

.list-item {
  /* max-height: 5rem; */
  box-sizing: border-box;
  width: 85%;
  background-color: rgb(221, 220, 220);
  border-radius: 0.15rem;
  margin-top: 0.5rem;
  margin-left: 0.6rem;
  /* padding: 0.5rem; */
  position: relative;
  box-shadow: 2px 2px 9px #ccc;
  overflow: hidden;
}

.item-content {
  /* height: 100px; */
  font-size: 10px;
  line-height: 10px;
  overflow: hidden;
  padding-left: 5px;
}

.item-content-title {
  font-size: 12px;
  line-height: 12px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  line-clamp: 1;
}

.item-content-text {
  /* max-height: 50px; */
  font-size: 10px;
  line-height: 20px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  line-clamp: 5;
}
.item-bottom {
  font-size: 10px;
  line-height: 10px;
  overflow: hidden;
  padding-left: 5px;
}
.note-box-top {
  width: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 20px 10px;
  box-sizing: border-box;
}
.note-box-top-btn {
  width: 70px;
  height: 30px;
  line-height: 20px;
  text-align: center;
  border: none;
  border-radius: 0.3rem;
  background-color: rgb(247, 232, 232);
  box-shadow: 2px 2px 9px #ccc;
}
</style>

<!-- <style scoped lang="scss">








.click-model {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;

  /* 禁止用户选中的一堆兼容写法 */
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  -khtml-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
</style> -->
