<template>
  <div>
    <!-- #region upload-Batch1 -->
    <div class="hnui-upload-batch">
      <div class="hnui-upload-batch-header">
        <button class="hnui-upload-btn">
          <span>选择文件</span>
        </button>
        <span class="hnui-upload-batch-tip">支持批量上传文件，文件格式不限，最多只能上传 5 份文件</span>
      </div>

      <div class="hnui-upload-file-header">
        <div class="hnui-upload-file-header-name">文件名</div>
        <div class="hnui-upload-file-header-size">大小</div>
        <div class="hnui-upload-file-header-status">状态</div>
        <div class="hnui-upload-file-header-action">操作</div>
      </div>

      <div class="hnui-upload-batch-area">
        <div class="hnui-upload-batch-text">点击上方"选择文件"或将文件拖拽到此区域</div>
      </div>

      <div class="hnui-upload-batch-footer">
        <button class="hnui-btn hnui-btn-default">取消上传</button>
        <button class="hnui-btn hnui-btn-primary">点击上传</button>
      </div>
    </div>
    <!-- #endregion upload-Batch1 -->
  </div>
</template>

<style>
@import url("./upload.css");
</style>
