import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.cainiao.wireless',
  name: '菜鸟',
  groups: [
    {
      key: 1,
      name: '弹窗，添加小组件，X掉',
      desc: '261224',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.homepage.view.activity.HomePageActivity',
          anyMatches: [
            'Button[text="去设置小组件"] <<n RelativeLayout + @FrameLayout[vid="close_layout"][clickable=true][visibleToUser=true] > ImageView[vid="gg_dialog_base_close"]',
            'Button[text="去开启"] <<n RelativeLayout + @FrameLayout[vid="close_layout"][clickable=true][visibleToUser=true] > ImageView[vid="gg_dialog_base_close"]', //261224，弹窗，开启提醒
            'RelativeLayout + @FrameLayout[vid="close_layout"][clickable=true][visibleToUser=true] > ImageView[vid="gg_dialog_base_close"]', //261224，弹窗，改通用
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，想看到自己所有的包裹，立即体验，X掉',
      desc: '261224',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.taobao.cainiao.logistic.ui.view.LogisticDetailActivity',
          matches:
            'Button[text="立即体验"] <<n RelativeLayout + FrameLayout[vid="cn_bottom_sheet_close"][clickable=true][visibleToUser=true]', //261224，弹窗，想看到自己所有的包裹
        },
      ],
    },
  ],
});
