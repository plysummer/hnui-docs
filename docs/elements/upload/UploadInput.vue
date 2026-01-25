<template>
  <div>
    <!-- #region upload-Input -->
    <div class="hnui-upload-input-wrapper">
      <input type="text" class="hnui-upload-input" placeholder="还未选择文件" readonly />
      <button class="hnui-upload-btn">
        <span>上传文件</span>
      </button>
    </div>
    <div class="hnui-upload-tip">额外提示语，文字过多时宽度折行</div>
    <!-- #endregion upload-Input -->
  </div>
</template>

<style scoped>
@import url("./upload.css");
</style>
