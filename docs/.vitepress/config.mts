import { defineConfig } from 'vitepress';
import { screenSidebar } from './sidebar/screen';

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'UI设计规范及说明',
  description: 'ui',
  lastUpdated: false,
  base: '/',

  locales: {
    root: {
      label: '中文简体',
      lang: 'zh',
    },
  },
  themeConfig: {
    lastUpdatedText: '最后更新于',

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },
    outline: {
      label: '页面导航',
    },

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: 'UI元素', link: '/overview' },
    ],

    sidebar: [
      {
        // text: "基础",
        items: [
          { text: '安装使用', link: '/install' },
          { text: '设计', link: '/design' },
          { text: '规范', link: '/standard' },
        ],
      },
      {
        items: [{ text: '总览', link: '/overview' }],
      },
      {
        text: '基础',
        items: [
          { text: 'Button 按钮', link: '/elements/button' },
          { text: 'Link 链接', link: '/elements/link' },
          { text: 'Radio 单选', link: '/elements/radio' },
          { text: 'Checkbox 多选', link: '/elements/checkbox' },
          { text: 'Input 输入框', link: '/elements/input' },
        ],
      },
      {
        text: '输入',
        items: [
          { text: 'Select 选择器', link: '/elements/select' },
          { text: 'Cascader 级联选择器', link: '/elements/cascader' },
          { text: 'DatePicker 日期选择器', link: '/elements/date-picker' },
          { text: 'Switch 开关', link: '/elements/switch' },
          { text: 'Upload 上传', link: '/elements/upload' },
          { text: 'Transfer 穿梭框', link: '/elements/transfer' },
          { text: 'Form 表单', link: '/elements/form' },
        ],
      },
      {
        text: '展示',
        items: [
          { text: 'Table 表格', link: '/elements/table' },
          { text: 'Tag 标签', link: '/elements/tag' },
          { text: 'Progress 进度条', link: '/elements/progress' },
          { text: 'Alert 警告', link: '/elements/alert' },
          { text: 'Tree 树结构', link: '/elements/tree' },
          { text: 'Pagination 分页', link: '/elements/pagination' },
          { text: 'Badge 徽标', link: '/elements/badge' },
          { text: 'Avatar 头像', link: '/elements/avatar' },
          { text: 'Loading 加载中', link: '/elements/loading' },
          { text: 'Message 全局提示', link: '/elements/message' },
          { text: 'MessageBox 弹框', link: '/elements/message-box' },
          { text: 'Notification 消息通知', link: '/elements/notification' },
          { text: 'NavMenu 导航菜单', link: '/elements/nav-menu' },
          { text: 'Tabs 选项卡', link: '/elements/tabs' },
          { text: 'Breadcrumb 面包屑', link: '/elements/breadcrumb' },
          { text: 'Dropdown 下拉菜单', link: '/elements/dropdown' },
          { text: 'Steps 步骤条', link: '/elements/steps' },
          { text: 'Tooltip 文字提示', link: '/elements/tooltip' },
          { text: 'Timeline 时间轴', link: '/elements/timeline' },
          { text: 'Calendar 日历', link: '/elements/calendar' },
          { text: 'Drawer 抽屉', link: '/elements/drawer' },
          { text: 'EmptyPage 空页面', link: '/elements/empty-page' },
          { text: 'Card 卡片', link: '/elements/card' },
          { text: 'Swiper 轮播框', link: '/elements/swiper' },
          { text: 'Collapse 折叠面板', link: '/elements/collapse' },
          { text: 'Search 搜索', link: '/elements/search' },
          { text: 'Icon 图标', link: '/elements/icon' },
        ],
      },
      {
        text: "参考示例",
        items: [
          { text: '通用示例', link: '/reference' },
          { text: '北京博思示例', link: '/reference2' },
          { text: '用友UI示例', link: '/reference3' },
          { text: '中科UI示例', link: '/reference4' },
          { text: '科创UI示例', link: '/reference5' },
          { text: '久其UI示例', link: '/reference6' },
        ],
      },
      screenSidebar,
    ],

    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ]
    footer: {
      message: '统一UI',
      copyright: 'Copyright © 2024',
    },
  },
});
