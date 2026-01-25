<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default" :col="1">
      <!-- #region upload-ImageStatus-Default -->
      <div>
        <div class="hnui-upload-image">
          <i class="hnui-upload-image-icon hnui-icon hnui-icon-plus"></i>
          <div class="hnui-upload-image-text">点击上传图片</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-ImageStatus-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region upload-ImageStatus-Hover -->
      <div>
        <div class="hnui-upload-image hnui-upload-image-hover">
          <i class="hnui-upload-image-icon hnui-icon hnui-icon-plus"></i>
          <div class="hnui-upload-image-text">点击上传图片</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-ImageStatus-Hover -->
    </DocItem>

    <DocItem label="Active" :col="1">
      <!-- #region upload-ImageStatus-Active -->
      <div>
        <div class="hnui-upload-image hnui-upload-image-active">
          <i class="hnui-upload-image-icon hnui-icon hnui-icon-plus"></i>
          <div class="hnui-upload-image-text">点击上传图片</div>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-ImageStatus-Active -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url("./upload.css");
</style>
