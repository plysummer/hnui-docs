<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default" :col="1">
      <!-- #region upload-DragStatus-Default -->
      <div>
        <div class="hnui-upload-drag">
          <i class="hnui-icon hnui-icon-upload"></i>
          <div class="hnui-upload-drag-text">点击上传 / 拖拽到此区域</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-DragStatus-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region upload-DragStatus-Hover -->
      <div>
        <div class="hnui-upload-drag hnui-upload-drag-hover">
          <i class="hnui-icon hnui-icon-upload"></i>
          <div class="hnui-upload-drag-text hnui-upload-drag-text-active">点击上传 / 拖拽到此区域</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-DragStatus-Hover -->
    </DocItem>

    <DocItem label="Active" :col="1">
      <!-- #region upload-DragStatus-Active -->
      <div>
        <div class="hnui-upload-drag hnui-upload-drag-active">
          <i class="hnui-icon hnui-icon-upload"></i>
          <div class="hnui-upload-drag-text">点击上传 / 拖拽到此区域</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-DragStatus-Active -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url("./upload.css");
</style>
