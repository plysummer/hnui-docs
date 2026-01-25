---
outline: deep
---

<script setup>
import UploadBase from "./upload/UploadBase.vue";
import UploadDrag from "./upload/UploadDrag.vue";
import UploadImage from "./upload/UploadImage.vue";
import UploadInput from "./upload/UploadInput.vue";
import UploadBatch1 from "./upload/UploadBatch1.vue";
import UploadBatch2 from "./upload/UploadBatch2.vue";
import UploadBaseStatus from "./upload/UploadBaseStatus.vue";
import UploadDragStatus from "./upload/UploadDragStatus.vue";
import UploadImageStatus from "./upload/UploadImageStatus.vue";
import UploadInputStatus from "./upload/UploadInputStatus.vue";
</script>

<style>
@import url("./upload/upload.css");
</style>

# Upload 上传

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

## CSS样式

全部`upload`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./upload/upload.css#upload-all [upload.css]
:::

## 基础上传

<UploadBase />

::: details 查看代码
<<< ./upload/UploadBase.vue#upload-Base{html}
:::

## 拖拽上传

<UploadDrag />

::: details 查看代码
<<< ./upload/UploadDrag.vue#upload-Drag{html}
:::

## 图片上传

<UploadImage />

::: details 查看代码
<<< ./upload/UploadImage.vue#upload-Image{html}
:::

## 输入框上传

 <UploadInput />

::: details 查看代码
<<< ./upload/UploadInput.vue#upload-Input{html}
:::

## 批量上传文件

<UploadBatch1 />

::: details 查看代码
<<< ./upload/UploadBatch1.vue#upload-Batch1{html}
:::

## 批量上传文件

<UploadBatch2 />

::: details 查看代码
<<< ./upload/UploadBatch2.vue#upload-Batch2{html}
:::

## 基础上传状态

 <UploadBaseStatus />

::: details 查看代码
::: code-group
<<< ./upload/UploadBaseStatus.vue#upload-Status-Default{html} [Default]
<<< ./upload/UploadBaseStatus.vue#upload-Status-Hover{html} [Hover]
<<< ./upload/UploadBaseStatus.vue#upload-Status-Active{html} [Active]
<<< ./upload/UploadBaseStatus.vue#upload-Status-Uploading{html} [Uploading]
<<< ./upload/UploadBaseStatus.vue#upload-Status-Success{html} [Success]
<<< ./upload/UploadBaseStatus.vue#upload-Status-Error{html} [Error]
:::

## 拖拽上传状态

<UploadDragStatus />

::: details 查看代码
::: code-group
<<< ./upload/UploadDragStatus.vue#upload-DragStatus-Default{html} [Default]
<<< ./upload/UploadDragStatus.vue#upload-DragStatus-Hover{html} [Hover]
<<< ./upload/UploadDragStatus.vue#upload-DragStatus-Active{html} [Active]
:::

## 图片上传状态

<UploadImageStatus />

::: details 查看代码
::: code-group
<<< ./upload/UploadImageStatus.vue#upload-ImageStatus-Default{html} [Default]
<<< ./upload/UploadImageStatus.vue#upload-ImageStatus-Hover{html} [Hover]
<<< ./upload/UploadImageStatus.vue#upload-ImageStatus-Active{html} [Active]
:::

## 输入框文件上传状态

<UploadInputStatus />

::: details 查看代码
::: code-group
<<< ./upload/UploadInputStatus.vue#upload-InputStatus-Default{html} [Default]
<<< ./upload/UploadInputStatus.vue#upload-InputStatus-Hover{html} [Hover]
<<< ./upload/UploadInputStatus.vue#upload-InputStatus-Active{html} [Active]
:::
