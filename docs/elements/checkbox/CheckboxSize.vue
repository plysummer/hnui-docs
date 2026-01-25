<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-checkbox-size">
    <DocItem label="Base" col="3">
      <!-- #region checkbox-SizeBase -->
      <div class="docs-demo-items">
        <div class="hnui-checkbox hnui-checkbox-sm">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBaseSmall" id="checkboxSizeBase_small1" value="1" />
          <label class="hnui-checkbox-label" for="checkboxSizeBase_small1">选项一</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-sm">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBaseSmall" value="2" />
            选项二
          </label>
        </div>
      </div>
      <div class="docs-demo-items">
        <div class="hnui-checkbox">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBaseDefault" id="checkboxSizeBase2" value="1" />
          <label class="hnui-checkbox-label" for="checkboxSizeBase2">选项一</label>
        </div>
        <div class="hnui-checkbox">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBaseDefault" value="2" />
            选项二
          </label>
        </div>
      </div>
      <div class="docs-demo-items">
        <div class="hnui-checkbox hnui-checkbox-lg">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBaseLarge" id="checkboxSizeBase_large1" value="1" />
          <label class="hnui-checkbox-label" for="checkboxSizeBase_large1">选项一</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-lg">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBaseLarge" value="2" />
            选项二
          </label>
        </div>
      </div>
      <!-- #endregion checkbox-SizeBase -->
    </DocItem>

    <DocItem label="Box" col="1">
      <div>
        <!-- #region checkbox-SizeBox -->
        <div class="docs-demo-items docs-demo-items-sm">
          <div class="hnui-checkbox hnui-checkbox-box hnui-checkbox-sm">
            <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBoxSmall" id="checkboxSizeBox_small1" value="1" />
            <label class="hnui-checkbox-label" for="checkboxSizeBox_small1">选项一</label>
          </div>
          <div class="hnui-checkbox hnui-checkbox-box hnui-checkbox-sm">
            <!-- input type="checkbox" 放在 label标签内 -->
            <label class="hnui-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBoxSmall" value="2" />
              选项二
            </label>
          </div>
        </div>
        <div class="docs-demo-items docs-demo-items-sm">
          <div class="hnui-checkbox hnui-checkbox-box">
            <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBoxDefault" id="checkboxSizeBox2" value="1" />
            <label class="hnui-checkbox-label" for="checkboxSizeBox2">选项一</label>
          </div>
          <div class="hnui-checkbox hnui-checkbox-box">
            <!-- input type="checkbox" 放在 label标签内 -->
            <label class="hnui-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBoxDefault" value="2" />
              选项二
            </label>
          </div>
        </div>
        <div class="docs-demo-items docs-demo-items-sm">
          <div class="hnui-checkbox hnui-checkbox-box hnui-checkbox-lg">
            <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeBoxLarge" id="checkboxSizeBox_large1" value="1" />
            <label class="hnui-checkbox-label" for="checkboxSizeBox_large1">选项一</label>
          </div>
          <div class="hnui-checkbox hnui-checkbox-box hnui-checkbox-lg">
            <!-- input type="checkbox" 放在 label标签内 -->
            <label class="hnui-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" checked name="fieldNameSizeBoxLarge" value="2" />
              选项二
            </label>
          </div>
        </div>
        <!-- #endregion checkbox-SizeBox -->
      </div>
    </DocItem>

    <DocItem label="Button" col="3">
      <!-- #region checkbox-SizeButton -->
      <div class="hnui-checkbox-group hnui-checkbox-sm">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeButtonSmall" value="1" id="checkboxSize_button_small1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_small1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeButtonSmall" value="2" id="checkboxSize_button_small2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_small2">选项二</label>
      </div>

      <div class="hnui-checkbox-group">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeButtonDefault" value="1" id="checkboxSize_button1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeButtonDefault" value="2" id="checkboxSize_button2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button2">选项二</label>
      </div>

      <div class="hnui-checkbox-group hnui-checkbox-lg">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeButtonLarge" value="1" id="checkboxSize_button_large1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_large1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeButtonLarge" value="2" id="checkboxSize_button_large2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_large2">选项二</label>
      </div>

      <!-- #endregion checkbox-SizeButton -->
    </DocItem>
    <DocItem label="Outline" col="3">
      <!-- #region checkbox-SizeOutline -->
      <div class="hnui-checkbox-group hnui-checkbox-outline hnui-checkbox-sm">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeOutlineSmall" value="1" id="checkboxSize_outline_small1" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline_small1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeOutlineSmall" value="2" id="checkboxSize_outline_small2" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline_small2">选项二</label>
      </div>

      <div class="hnui-checkbox-group hnui-checkbox-outline">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeOutline" value="1" id="checkboxSize_outline1" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeOutline" value="2" id="checkboxSize_outline2" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline2">选项二</label>
      </div>

      <div class="hnui-checkbox-group hnui-checkbox-outline hnui-checkbox-lg">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeOutlineLarge" value="1" id="checkboxSize_outline_large1" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline_large1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeOutlineLarge" value="2" id="checkboxSize_outline_large2" />
        <label class="hnui-checkbox-label" for="checkboxSize_outline_large2">选项二</label>
      </div>
      <!-- #endregion checkbox-SizeOutline -->
    </DocItem>

    <DocItem label="Filled" col="3">
      <!-- #region checkbox-SizeFilled -->
      <div class="hnui-checkbox-group hnui-checkbox-filled hnui-checkbox-sm">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeFilledSmall" value="1" id="checkboxSize_button_filled_small1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled_small1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeFilledSmall" value="2" id="checkboxSize_button_filled_small2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled_small2">选项二</label>
      </div>

      <div class="hnui-checkbox-group hnui-checkbox-filled">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeFilledDefault" value="1" id="checkboxSize_button_filled1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeFilledDefault" value="2" id="checkboxSize_button_filled2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled2">选项二</label>
      </div>

      <div class="hnui-checkbox-group hnui-checkbox-filled hnui-checkbox-lg">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameSizeFilledLarge" value="1" id="checkboxSize_button_filled_large1" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled_large1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameSizeFilledLarge" value="2" id="checkboxSize_button_filled_large2" />
        <label class="hnui-checkbox-label" for="checkboxSize_button_filled_large2">选项二</label>
      </div>
      <!-- #endregion checkbox-SizeFilled -->
    </DocItem>
  </div>
</template>

<style>
@import "./checkbox.css";
</style>
