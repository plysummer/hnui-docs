<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default" :col="1">
      <!-- #region upload-InputStatus-Default -->
      <div>
        <div class="hnui-upload-input-wrapper">
          <input type="text" class="hnui-upload-input" placeholder="还未选择文件" readonly />
          <button class="hnui-upload-btn">
            <span>上传文件</span>
          </button>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-InputStatus-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region upload-InputStatus-Hover -->
      <div>
        <div class="hnui-upload-input-wrapper">
          <input type="text" class="hnui-upload-input" placeholder="还未选择文件" readonly />
          <button class="hnui-upload-btn hnui-upload-btn-hover">
            <span>上传文件</span>
          </button>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-InputStatus-Hover -->
    </DocItem>

    <DocItem label="Active" :col="1">
      <!-- #region upload-InputStatus-Active -->
      <div>
        <div class="hnui-upload-input-wrapper">
          <input type="text" class="hnui-upload-input" placeholder="还未选择文件" readonly />
          <button class="hnui-upload-btn hnui-upload-btn-active">
            <span>上传文件</span>
          </button>
        </div>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-InputStatus-Active -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url("./upload.css");
</style>
