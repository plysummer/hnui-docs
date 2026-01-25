<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Base" col="2">
      <!-- #region radio-Base -->
      <div class="hnui-radio">
        <input class="hnui-radio-input" type="radio" name="fieldName" id="radio1" value="1" />
        <label class="hnui-radio-label" for="radio1">未选中</label>
      </div>
      <div class="hnui-radio">
        <!-- input type="radio" 放在 label标签内 -->
        <label class="hnui-radio-label">
          <input type="radio" class="hnui-radio-input" name="fieldName" value="2" checked />
          已选中
        </label>
      </div>
      <!-- #endregion radio-Base -->
    </DocItem>

    <DocItem label="Button" col="1">
      <!-- #region radio-Button -->
      <div class="hnui-radio-group">
        <input class="hnui-radio-input" type="radio" name="fieldName2" value="1" id="radio_button1" />
        <label class="hnui-radio-label" for="radio_button1">选项一</label>

        <input class="hnui-radio-input" type="radio" name="fieldName2" value="2" id="radio_button2" checked />
        <label class="hnui-radio-label" for="radio_button2">选项二</label>

        <input class="hnui-radio-input" type="radio" name="fieldName2" value="3" id="radio_button3" />
        <label class="hnui-radio-label" for="radio_button3">选项三</label>

        <input class="hnui-radio-input" type="radio" name="fieldName2" value="4" id="radio_button4" />
        <label class="hnui-radio-label" for="radio_button4">选项四</label>
      </div>
      <!-- #endregion radio-Button -->
    </DocItem>

    <DocItem label="Outline" col="1">
      <!-- #region radio-Outline -->
      <div class="hnui-radio-group hnui-radio-outline">
        <input class="hnui-radio-input" type="radio" name="fieldName3" value="1" id="radio_outline1" />
        <label class="hnui-radio-label" for="radio_outline1">选项一</label>

        <input class="hnui-radio-input" type="radio" name="fieldName3" value="2" id="radio_outline2" checked />
        <label class="hnui-radio-label" for="radio_outline2">选项二</label>

        <input class="hnui-radio-input" type="radio" name="fieldName3" value="3" id="radio_outline3" />
        <label class="hnui-radio-label" for="radio_outline3">选项三</label>

        <input class="hnui-radio-input" type="radio" name="fieldName3" value="4" id="radio_outline4" />
        <label class="hnui-radio-label" for="radio_outline4">选项四</label>
      </div>
      <!-- #endregion radio-Outline -->
    </DocItem>

    <DocItem label="Filled" col="1">
      <!-- #region radio-Filled -->
      <div class="hnui-radio-group hnui-radio-filled">
        <input class="hnui-radio-input" type="radio" name="fieldName4" value="1" id="radio_filled1" />
        <label class="hnui-radio-label" for="radio_filled1">选项一</label>

        <input class="hnui-radio-input" type="radio" name="fieldName4" value="2" id="radio_filled2" checked />
        <label class="hnui-radio-label" for="radio_filled2">选项二</label>

        <input class="hnui-radio-input" type="radio" name="fieldName4" value="3" id="radio_filled3" />
        <label class="hnui-radio-label" for="radio_filled3">选项三</label>

        <input class="hnui-radio-input" type="radio" name="fieldName4" value="4" id="radio_filled4" />
        <label class="hnui-radio-label" for="radio_filled4">选项四</label>
      </div>
      <!-- #endregion radio-Filled -->
    </DocItem>
  </div>
</template>

<style>
@import "./radio.css";
</style>
