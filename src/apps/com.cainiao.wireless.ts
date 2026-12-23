import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.cainiao.wireless',
  name: '菜鸟',
  groups: [
    {
      key: 1,
      name: '弹窗，添加小组件，X掉',
      desc: '261223',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.homepage.view.activity.HomePageActivity',
          matches:
            'Button[text="去设置小组件"] <<n RelativeLayout + FrameLayout[vid="close_layout"][clickable=true][visibleToUser=true] > ImageView[vid="gg_dialog_base_close"]',
        },
      ],
    },
  ],
});
