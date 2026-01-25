<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-radio-size">
    <DocItem label="Small" col="3">
      <div class="docs-demo-items">
        <!-- #region radio-SizeSmall -->
        <div class="hnui-radio hnui-radio-sm">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeBaseSmall" id="radioSize_small1" value="1" />
          <label class="hnui-radio-label" for="radioSize_small1">选项一</label>
        </div>
        <div class="hnui-radio hnui-radio-sm">
          <!-- input type="radio" 放在 label标签内 -->
          <label class="hnui-radio-label">
            <input type="radio" class="hnui-radio-input" checked name="fieldNameSizeBaseSmall" value="2" />
            选项二
          </label>
        </div>
      </div>
      <div class="hnui-radio-group hnui-radio-sm">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeButtonSmall" value="1" id="radioSize_button_small1" />
        <label class="hnui-radio-label" for="radioSize_button_small1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeButtonSmall" value="2" id="radioSize_button_small2" />
        <label class="hnui-radio-label" for="radioSize_button_small2">选项二</label>
      </div>

      <div class="hnui-radio-group hnui-radio-outline hnui-radio-sm">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeOutlineSmall" value="1" id="radioSize_outline_small1" />
        <label class="hnui-radio-label" for="radioSize_outline_small1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeOutlineSmall" value="2" id="radioSize_outline_small2" />
        <label class="hnui-radio-label" for="radioSize_outline_small2">选项二</label>
      </div>
      <!-- #endregion radio-SizeSmall -->
    </DocItem>
    <DocItem label="Default" col="3">
      <div class="docs-demo-items">
        <!-- #region radio-SizeDefault -->
        <div class="hnui-radio">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeBaseDefault" id="radioSize2" value="1" />
          <label class="hnui-radio-label" for="radioSize2">选项一</label>
        </div>
        <div class="hnui-radio">
          <!-- input type="radio" 放在 label标签内 -->
          <label class="hnui-radio-label">
            <input type="radio" class="hnui-radio-input" checked name="fieldNameSizeBaseDefault" value="2" />
            选项二
          </label>
        </div>
      </div>
      <div class="hnui-radio-group">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeButtonDefault" value="1" id="radioSize_button1" />
        <label class="hnui-radio-label" for="radioSize_button1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeButtonDefault" value="2" id="radioSize_button2" />
        <label class="hnui-radio-label" for="radioSize_button2">选项二</label>
      </div>

      <div class="hnui-radio-group hnui-radio-outline">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeOutline" value="1" id="radioSize_outline1" />
        <label class="hnui-radio-label" for="radioSize_outline1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeOutline" value="2" id="radioSize_outline2" />
        <label class="hnui-radio-label" for="radioSize_outline2">选项二</label>
      </div>
      <!-- #endregion radio-SizeDefault -->
    </DocItem>
    <DocItem label="Large" col="3">
      <div class="docs-demo-items">
        <!-- #region radio-SizeLarge -->
        <div class="hnui-radio hnui-radio-lg">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeBaseLarge" id="radioSize_large1" value="1" />
          <label class="hnui-radio-label" for="radioSize_large1">选项一</label>
        </div>
        <div class="hnui-radio hnui-radio-lg">
          <!-- input type="radio" 放在 label标签内 -->
          <label class="hnui-radio-label">
            <input type="radio" class="hnui-radio-input" checked name="fieldNameSizeBaseLarge" value="2" />
            选项二
          </label>
        </div>
      </div>
      <div class="hnui-radio-group hnui-radio-lg">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeButtonLarge" value="1" id="radioSize_button_large1" />
        <label class="hnui-radio-label" for="radioSize_button_large1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeButtonLarge" value="2" id="radioSize_button_large2" />
        <label class="hnui-radio-label" for="radioSize_button_large2">选项二</label>
      </div>

      <div class="hnui-radio-group hnui-radio-outline hnui-radio-lg">
        <input class="hnui-radio-input" type="radio" name="fieldNameSizeOutlineLarge" value="1" id="radioSize_outline_large1" />
        <label class="hnui-radio-label" for="radioSize_outline_large1">选项一</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeOutlineLarge" value="2" id="radioSize_outline_large2" />
        <label class="hnui-radio-label" for="radioSize_outline_large2">选项二</label>
      </div>
      <!-- #endregion radio-SizeLarge -->
    </DocItem>

    <DocItem label="Filled" col="3">
      <!-- #region radio-SizeFilled -->
      <div >
        <div class="hnui-radio-group hnui-radio-filled hnui-radio-sm">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeFilledSmall" value="1" id="radioSize_button_filled_small1" />
          <label class="hnui-radio-label" for="radioSize_button_filled_small1">选项一</label>

          <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeFilledSmall" value="2" id="radioSize_button_filled_small2" />
          <label class="hnui-radio-label" for="radioSize_button_filled_small2">选项二</label>
        </div>
      </div>
      <div >
        <div class="hnui-radio-group hnui-radio-filled">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeFilledDefault" value="1" id="radioSize_button_filled1" />
          <label class="hnui-radio-label" for="radioSize_button_filled1">选项一</label>

          <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeFilledDefault" value="2" id="radioSize_button_filled2" />
          <label class="hnui-radio-label" for="radioSize_button_filled2">选项二</label>
        </div>
      </div>
      <div >
        <div class="hnui-radio-group hnui-radio-filled hnui-radio-lg">
          <input class="hnui-radio-input" type="radio" name="fieldNameSizeFilledLarge" value="1" id="radioSize_button_filled_large1" />
          <label class="hnui-radio-label" for="radioSize_button_filled_large1">选项一</label>

          <input class="hnui-radio-input" type="radio" checked name="fieldNameSizeFilledLarge" value="2" id="radioSize_button_filled_large2" />
          <label class="hnui-radio-label" for="radioSize_button_filled_large2">选项二</label>
        </div>
      </div>
      <!-- #endregion radio-SizeFilled -->
    </DocItem>
  </div>
</template>

<style>
@import "./radio.css";
</style>
