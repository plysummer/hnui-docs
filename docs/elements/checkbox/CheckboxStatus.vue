<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-checkbox-status">
    <DocItem label="Base" col="1">
      <div class="docs-demo-items">
        <!-- #region checkbox-StatusBase -->
        <div class="hnui-checkbox">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusBase" id="checkboxStatus1" value="1" />
          <label class="hnui-checkbox-label" for="checkboxStatus1">未选择</label>
        </div>
        <div class="hnui-checkbox hover">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label hover">
            <input type="checkbox" class="hnui-checkbox-input" name="fieldNameStatusBase" value="2" />
            悬停
          </label>
        </div>
        <div class="hnui-checkbox">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" name="fieldNameStatusBase" value="2" checked />
            选中
          </label>
        </div>
        <div class="hnui-checkbox">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusBase" id="fieldNameDisabled1" disabled value="1" />
          <label class="hnui-checkbox-label" for="fieldNameDisabled1">未选禁用</label>
        </div>
        <div class="hnui-checkbox disabled">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" name="fieldNameStatusBase" disabled checked value="2" />
            选中禁用
          </label>
        </div>
        <div class="hnui-checkbox">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldNameStatusBase" value="2" />
            半选
          </label>
        </div>
        <div class="hnui-checkbox disabled">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldNameStatusBase" value="2" disabled />
            半选禁用
          </label>
        </div>
        <!-- #endregion checkbox-StatusBase -->
      </div>
    </DocItem>

    <DocItem label="Box" col="1">
      <div class="docs-demo-items">
        <!-- #region checkbox-Box -->
        <div class="hnui-checkbox hnui-checkbox-box">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox_box1" value="1" />
          <label class="hnui-checkbox-label" for="checkbox_box1">未选择</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box hover">
          <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox_box2" value="2" />
          <label class="hnui-checkbox-label" for="checkbox_box2">悬停</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <!-- input type="checkbox" 放在 label标签内 -->
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" checked name="fieldName" value="3" />
            选中
          </label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box disabled">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input" disabled name="fieldName" value="4" />
            未选禁用
          </label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <input class="hnui-checkbox-input" type="checkbox" disabled name="fieldName" id="checkbox_box5" value="5" checked />
          <label class="hnui-checkbox-label" for="checkbox_box5">选中禁用</label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldNameStatusBase" value="2" />
            半选
          </label>
        </div>
        <div class="hnui-checkbox hnui-checkbox-box disabled">
          <label class="hnui-checkbox-label">
            <input type="checkbox" class="hnui-checkbox-input indeterminate" name="fieldNameStatusBase" value="2" disabled />
            半选禁用
          </label>
        </div>
        <!-- #endregion checkbox-Box -->
      </div>
    </DocItem>

    <DocItem label="Button" col="1">
      <!-- #region checkbox-StatusButton -->
      <div class="hnui-checkbox-group">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusButton" value="1" id="checkboxStatus_button1" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button1">未选择</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusButton" value="2" id="checkboxStatus_button2" />
        <label class="hnui-checkbox-label hover" for="checkboxStatus_button2">悬停</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusButton" checked value="3" id="checkboxStatus_button3" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button3">选中</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameDisabled2" disabled value="4" id="checkboxStatus_button4" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button4">未选禁用</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameDisabled2" disabled checked value="5" id="checkboxStatus_button5" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button5">选中禁用</label>
      </div>
      <!-- #endregion checkbox-StatusButton -->
    </DocItem>

    <DocItem label="Outline" col="1">
      <!-- #region checkbox-StatusOutline -->
      <div class="hnui-checkbox-group hnui-checkbox-outline">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusOutline" value="1" id="checkboxStatus_outline1" />
        <label class="hnui-checkbox-label" for="checkboxStatus_outline1">未选择</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusOutline" value="2" id="checkboxStatus_outline2" />
        <label class="hnui-checkbox-label hover" for="checkboxStatus_outline2">悬停</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusOutline" checked value="3" id="checkboxStatus_outline3" />
        <label class="hnui-checkbox-label" for="checkboxStatus_outline3">选中</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameOutlineDisabled3" disabled value="4" id="checkboxStatus_outline4" />
        <label class="hnui-checkbox-label" for="checkboxStatus_outline4">未选禁用</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameOutlineDisabled3" disabled checked value="4" id="checkboxStatus_outline5" />
        <label class="hnui-checkbox-label" for="checkboxStatus_outline5">选中禁用</label>
      </div>
      <!-- #endregion checkbox-StatusOutline -->
    </DocItem>

    <DocItem label="Filled" col="1">
      <!-- #region checkbox-StatusFilled -->
      <div class="hnui-checkbox-group hnui-checkbox-filled">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusFilled" value="1" id="checkboxStatus_filled1" />
        <label class="hnui-checkbox-label" for="checkboxStatus_filled1">未选择</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusFilled" value="2" id="checkboxStatus_filled2" />
        <label class="hnui-checkbox-label hover" for="checkboxStatus_filled2">悬停</label>

        <input class="hnui-checkbox-input" type="checkbox" checked name="fieldNameStatusFilled" value="3" id="checkboxStatus_filled3" />
        <label class="hnui-checkbox-label" for="checkboxStatus_filled3">选中</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusFilled" value="4" id="checkboxStatus_filled4" />
        <label class="hnui-checkbox-label" for="checkboxStatus_filled4">未选禁用</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameDisabled3" disabled checked value="4" id="checkboxStatus_outline5" />
        <label class="hnui-checkbox-label" for="checkboxStatus_outline5">选中禁用</label>
      </div>
      <!-- #endregion checkbox-StatusFilled -->
    </DocItem>

    <DocItem label="Disabled" col="1">
      <!-- #region checkbox-StatusDisabled -->
      <div class="hnui-checkbox-group disabled">
        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusDisabled" value="1" id="checkboxStatus_button1" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button1">未选择</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusDisabled" value="2" id="checkboxStatus_button2" />
        <label class="hnui-checkbox-label hover" for="checkboxStatus_button2">悬停</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusDisabled" checked value="3" id="checkboxStatus_button3" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button3">选中</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusDisabled2" value="4" id="checkboxStatus_button4" />
        <label class="hnui-checkbox-label" for="checkboxStatus_button4">未选禁用</label>

        <input class="hnui-checkbox-input" type="checkbox" name="fieldNameStatusDisabled2" checked value="5" id="checkboxStatus_button5" />
        <label class="hnui-checkbox-label hnui-checkbox-outline" for="checkboxStatus_button5">选中禁用</label>
      </div>
      <!-- #endregion checkbox-StatusDisabled -->
    </DocItem>
  </div>
</template>

<style>
@import "./checkbox.css";

.docs-demo-checkbox-status input,
.docs-demo-checkbox-status label {
  pointer-events: none;
}
</style>
