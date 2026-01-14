<template>
  <div class="add-button-container">
    <button class="add-button" @click="returnToList">返回</button>
  </div>
  <div class="add">
    <div class="add-box">
      <div class="add-content">
        <p class="add-content-title">修改笔记</p>
        <input type="text" class="add-content-input" v-model="form.title" />
        <textarea class="add-content-textarea" v-model="form.content"></textarea>
      </div>
      <div class="add-bottom">
        <button class="add-bottom-btn" @click="updateNote">update</button>
        <button class="add-bottom-btn" @click="deleteNote">delete</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { useNodeStore } from '@/stores/node'
import { useRouter } from 'vue-router'
const router = useRouter()
const nodes = useNodeStore()
const returnToList = () => {
  router.push({ name: 'list' })
}

const form = reactive({
  id: nodes.currentNote.id,
  title: nodes.currentNote.title,
  content: nodes.currentNote.content,
})

const deleteNote = async () => {
  try {
    await nodes.deleteNote(form.id.toString())
    router.push({ name: 'list' })
  } catch (error) {
    console.log(error)
    alert('删除失败')
  }
}

const updateNote = async () => {
  if (!form.title || !form.content) {
    alert('标题和内容不能为空')
    return
  }
  try {
    await nodes.updateNote(form.id.toString(), {
      id: form.id,
      title: form.title,
      content: form.content,
      dates: new Date().toLocaleString(),
    })
    router.push({ name: 'list' })
  } catch (error) {
    console.log(error)
    alert('添加失败')
  }
}
</script>

<style scoped>
.add {
  width: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0 2px;
  box-sizing: border-box;
  .add-box {
    width: 100%;
    overflow: hidden;
    margin: 0 auto;
    padding: 0 2px;
    box-sizing: border-box;
  }
  .add-content {
    width: 100%;
    overflow: hidden;
    margin: 0 auto;
    padding: 0 2px;
    box-sizing: border-box;
  }
  .add-content-title {
    font-size: 16px;
    font-weight: bold;
    margin-bottom: 10px;
  }
  .add-content-input {
    width: 90%;
    height: 30px;
    margin-bottom: 10px;
  }
  .add-content-textarea {
    width: 90%;
    height: 100px;
    margin-bottom: 10px;
  }
  .add-bottom {
    width: 50%;
    overflow: hidden;
    margin: 0 auto;
    padding: 0 2px;
    padding-right: 20px;
    box-sizing: border-box;
  }
  .add-bottom-btn {
    width: 100%;
    height: 30px;
    margin-bottom: 10px;
  }
  .add-bottom-btn:hover {
    background-color: #f0f0f0;
  }
}
.add-button-container {
  width: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 20px 20px;
  box-sizing: border-box;
}
.add-button {
  width: 100px;
  height: 30px;
  line-height: 20px;
  text-align: center;
  border: none;
  border-radius: 0.3rem;
  background-color: rgb(247, 232, 232);
  box-shadow: 2px 2px 9px #ccc;
}
.add-button:hover {
  background-color: #f0f0f0;
}
</style>
