<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default" :col="1">
      <!-- #region upload-Status-Default -->
      <div>
        <button class="hnui-upload-btn">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>上传文件</span>
        </button>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-Status-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region upload-Status-Hover -->
      <div>
        <button class="hnui-upload-btn hnui-upload-btn-hover">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>上传文件</span>
        </button>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-Status-Hover -->
    </DocItem>

    <DocItem label="Active" :col="1">
      <!-- #region upload-Status-Active -->
      <div>
        <button class="hnui-upload-btn hnui-upload-btn-active">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>上传文件</span>
        </button>
        <div class="hnui-upload-tip">额外提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-Status-Active -->
    </DocItem>

    <DocItem label="上传中" :col="1">
      <!-- #region upload-Status-Uploading -->
      <div>
        <button class="hnui-upload-btn">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>上传文件</span>
        </button>
        <div class="hnui-upload-file-info">
          <span class="hnui-upload-file-name">文件名称.jpg</span>
          <div class="hnui-upload-file-progress">
            <div class="hnui-upload-progress-circle">
              <svg width="16" height="16" viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="7" fill="none" stroke="#E7E7E7" stroke-width="1.5"/>
                <circle cx="8" cy="8" r="7" fill="none" stroke="var(--hnui-brand-color-normal)" stroke-width="1.5"
                  stroke-dasharray="44" stroke-dashoffset="26.4" stroke-linecap="round"
                  transform="rotate(-90 8 8)"/>
              </svg>
            </div>
            <span class="hnui-upload-progress-text">40%</span>
          </div>
        </div>
      </div>
      <!-- #endregion upload-Status-Uploading -->
    </DocItem>

    <DocItem label="上传成功" :col="1">
      <!-- #region upload-Status-Success -->
      <div>
        <button class="hnui-upload-btn">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>重新上传</span>
        </button>
        <div class="hnui-upload-file-info">
          <span class="hnui-upload-file-name">文件名称.jpg</span>
          <i class="hnui-upload-file-close hnui-icon hnui-icon-close"></i>
        </div>
      </div>
      <!-- #endregion upload-Status-Success -->
    </DocItem>

    <DocItem label="上传失败" :col="1">
      <!-- #region upload-Status-Error -->
      <div>
        <button class="hnui-upload-btn">
          <i class="hnui-icon hnui-icon-upload"></i>
          <span>重新上传</span>
        </button>
        <div class="hnui-upload-tip hnui-upload-tip-error">错误提示语,文字过多时宽度折行</div>
      </div>
      <!-- #endregion upload-Status-Error -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url("./upload.css");
</style>
