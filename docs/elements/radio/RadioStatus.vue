<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-radio-status">
    <DocItem label="Base" col="1">
      <div class="docs-demo-items">
        <!-- #region radio-StatusBase -->
        <div class="hnui-radio">
          <input class="hnui-radio-input" type="radio" name="fieldNameStatusBase" id="radioStatus1" value="1" />
          <label class="hnui-radio-label" for="radioStatus1">未选择</label>
        </div>
        <div class="hnui-radio hover">
          <!-- input type="radio" 放在 label标签内 -->
          <label class="hnui-radio-label hover">
            <input type="radio" class="hnui-radio-input" name="fieldNameStatusBase" value="2" />
            悬停
          </label>
        </div>
        <div class="hnui-radio">
          <label class="hnui-radio-label">
            <input type="radio" class="hnui-radio-input" name="fieldNameStatusBase" value="2" checked />
            选中
          </label>
        </div>
        <div class="hnui-radio">
          <input class="hnui-radio-input" type="radio" name="fieldNameDisabled" id="fieldNameDisabled1" disabled value="1" />
          <label class="hnui-radio-label" for="fieldNameDisabled1">未选禁用</label>
        </div>
        <div class="hnui-radio disabled">
          <label class="hnui-radio-label">
            <input type="radio" class="hnui-radio-input" name="fieldNameDisabled" disabled checked value="2" />
            选中禁用
          </label>
        </div>
        <!-- #endregion radio-StatusBase -->
      </div>
    </DocItem>

    <DocItem label="Button" col="1">
      <!-- #region radio-StatusButton -->
      <div class="hnui-radio-group">
        <input class="hnui-radio-input" type="radio" name="fieldNameStatusButton" value="1" id="radioStatus_button1" />
        <label class="hnui-radio-label" for="radioStatus_button1">未选择</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusButton" value="2" id="radioStatus_button2" />
        <label class="hnui-radio-label hover" for="radioStatus_button2">悬停</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusButton" checked value="3" id="radioStatus_button3" />
        <label class="hnui-radio-label" for="radioStatus_button3">选中</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameDisabled2" disabled value="4" id="radioStatus_button4" />
        <label class="hnui-radio-label" for="radioStatus_button4">未选禁用</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameDisabled2" disabled checked value="5" id="radioStatus_button5" />
        <label class="hnui-radio-label" for="radioStatus_button5">选中禁用</label>
      </div>
      <!-- #endregion radio-StatusButton -->
    </DocItem>

    <DocItem label="Outline" col="1">
      <!-- #region radio-StatusOutline -->
      <div class="hnui-radio-group hnui-radio-outline">
        <input class="hnui-radio-input" type="radio" name="fieldNameStatusOutline" value="1" id="radioStatus_outline1" />
        <label class="hnui-radio-label" for="radioStatus_outline1">未选择</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusOutline" value="2" id="radioStatus_outline2" />
        <label class="hnui-radio-label hover" for="radioStatus_outline2">悬停</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusOutline" checked value="3" id="radioStatus_outline3" />
        <label class="hnui-radio-label" for="radioStatus_outline3">选中</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameOutlineDisabled3" disabled value="4" id="radioStatus_outline4" />
        <label class="hnui-radio-label" for="radioStatus_outline4">未选禁用</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameOutlineDisabled3" disabled checked value="4" id="radioStatus_outline5" />
        <label class="hnui-radio-label" for="radioStatus_outline5">选中禁用</label>
      </div>
      <!-- #endregion radio-StatusOutline -->
    </DocItem>

    <DocItem label="Filled" col="1">
      <!-- #region radio-StatusFilled -->
      <div class="hnui-radio-group hnui-radio-filled">
        <input class="hnui-radio-input" type="radio" name="fieldNameStatusFilled" value="1" id="radioStatus_filled1" />
        <label class="hnui-radio-label" for="radioStatus_filled1">未选择</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusFilled" value="2" id="radioStatus_filled2" />
        <label class="hnui-radio-label hover" for="radioStatus_filled2">悬停</label>

        <input class="hnui-radio-input" type="radio" checked name="fieldNameStatusFilled" value="3" id="radioStatus_filled3" />
        <label class="hnui-radio-label" for="radioStatus_filled3">选中</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusFilled" value="4" id="radioStatus_filled4" />
        <label class="hnui-radio-label" for="radioStatus_filled4">未选禁用</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameDisabled3" disabled checked value="4" id="radioStatus_outline5" />
        <label class="hnui-radio-label" for="radioStatus_outline5">选中禁用</label>
      </div>
      <!-- #endregion radio-StatusFilled -->
    </DocItem>

    <DocItem label="Disabled" col="1">
      <!-- #region radio-StatusDisabled -->
      <div class="hnui-radio-group disabled">
        <input class="hnui-radio-input" type="radio" name="fieldNameStatusDisabled" value="1" id="radioStatus_button1" />
        <label class="hnui-radio-label" for="radioStatus_button1">未选择</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusDisabled" value="2" id="radioStatus_button2" />
        <label class="hnui-radio-label hover" for="radioStatus_button2">悬停</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusDisabled" checked value="3" id="radioStatus_button3" />
        <label class="hnui-radio-label" for="radioStatus_button3">选中</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusDisabled2" value="4" id="radioStatus_button4" />
        <label class="hnui-radio-label" for="radioStatus_button4">未选禁用</label>

        <input class="hnui-radio-input" type="radio" name="fieldNameStatusDisabled2" checked value="5" id="radioStatus_button5" />
        <label class="hnui-radio-label hnui-radio-outline" for="radioStatus_button5">选中禁用</label>
      </div>
      <!-- #endregion radio-StatusDisabled -->
    </DocItem>
  </div>
</template>

<style>
@import "./radio.css";

.docs-demo-radio-status input,
.docs-demo-radio-status label {
  pointer-events: none;
}
</style>
