<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Base" col="1">
      <div class="docs-demo-items">
        <!-- #region checkbox-Base -->
        <div class="hnui-checkbox">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
          <label class="hnui-checkbox-label" for="checkbox1">未选中</label>
        </div>
        <div class="hnui-checkbox">
          <input class="hnui-checkbox-input indeterminate" type="checkbox" name="fieldName" id="checkbox2" value="1" />
          <label class="hnui-checkbox-label" for="checkbox2">半选中</label>
        </div>
        <div class="hnui-checkbox">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldName" value="2" />
            半选中2
          </label>
        </div>
        <div class="hnui-checkbox">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" name="fieldName" value="3" checked />
            已选中
          </label>
        </div>
        <!-- #endregion checkbox-Base -->
      </div>
    </DocItem>

    <DocItem label="Box" col="1">
      <div class="docs-demo-items">
        <!-- #region checkbox-Box -->
        <div class="hnui-checkbox hnui-checkbox-box">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox_box1" value="1" />
          <label class="hnui-checkbox-label" for="checkbox_box1">未选中</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <input class="hnui-checkbox-input indeterminate" type="checkbox" name="fieldName" id="checkbox_box2" value="2" />
          <label class="hnui-checkbox-label" for="checkbox_box2">半选中</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldName" value="3" />
            半选中2
          </label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box checked">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" name="fieldName" value="4" checked />
            已选中
          </label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox_box5" value="5" checked />
          <label class="hnui-checkbox-label" for="checkbox_box5">已选中</label>
        </div>
        <!-- #endregion checkbox-Box -->
      </div>
    </DocItem>

    <DocItem label="Button" col="1">
      <!-- #region checkbox-Button -->
      <div class="hnui-checkbox-group">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldName2" value="1" id="checkbox_button1" />
        <label class="hnui-checkbox-label" for="checkbox_button1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName2" value="2" id="checkbox_button2" checked />
        <label class="hnui-checkbox-label" for="checkbox_button2">选项二</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName2" value="3" id="checkbox_button3" />
        <label class="hnui-checkbox-label" for="checkbox_button3">选项三</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName2" value="4" id="checkbox_button4" />
        <label class="hnui-checkbox-label" for="checkbox_button4">选项四</label>
      </div>
      <!-- #endregion checkbox-Button -->
    </DocItem>

    <DocItem label="Outline" col="1">
      <!-- #region checkbox-Outline -->
      <div class="hnui-checkbox-group hnui-checkbox-outline">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldName3" value="1" id="checkbox_outline1" />
        <label class="hnui-checkbox-label" for="checkbox_outline1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName3" value="2" id="checkbox_outline2" checked />
        <label class="hnui-checkbox-label" for="checkbox_outline2">选项二</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName3" value="3" id="checkbox_outline3" />
        <label class="hnui-checkbox-label" for="checkbox_outline3">选项三</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName3" value="4" id="checkbox_outline4" />
        <label class="hnui-checkbox-label" for="checkbox_outline4">选项四</label>
      </div>
      <!-- #endregion checkbox-Outline -->
    </DocItem>

    <DocItem label="Filled" col="1">
      <!-- #region checkbox-Filled -->
      <div class="hnui-checkbox-group hnui-checkbox-filled">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldName4" value="1" id="checkbox_filled1" />
        <label class="hnui-checkbox-label" for="checkbox_filled1">选项一</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName4" value="2" id="checkbox_filled2" checked />
        <label class="hnui-checkbox-label" for="checkbox_filled2">选项二</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName4" value="3" id="checkbox_filled3" />
        <label class="hnui-checkbox-label" for="checkbox_filled3">选项三</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldName4" value="4" id="checkbox_filled4" />
        <label class="hnui-checkbox-label" for="checkbox_filled4">选项四</label>
      </div>
      <!-- #endregion checkbox-Filled -->
    </DocItem>
  </div>
</template>

<style>
@import "./checkbox.css";
</style>
