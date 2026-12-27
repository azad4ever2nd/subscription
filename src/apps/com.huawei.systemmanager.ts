import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.systemmanager',
  name: '手机管家',
  groups: [
    {
      key: 1,
      name: '确认删除',
      desc: '251121',
      rules: [
        {
          matches: [
            '[text^="是否删除"] <<n [id="android:id/contentPanel"] + [id="android:id/buttonPanel"] >2 @[text*="删除"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.harassmentinterception.ui.InterceptionActivity',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '自启改为手动，',
      desc: '260118',
      rules: [
        {
          matches: [
            '[id="android:id/alertTitle"][text="手动管理"] <<n * +n * [id="android:id/button1"][text="确定"]',
          ],
          actionDelay: 2000,
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.systemmanager.appcontrol.activity.StartupAppControlActivity',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，被禁止使用移动网络。是否解除此限制？是否解除此限制？ 勾选 不再提示',
      desc: '慎开，261227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches:
            'RelativeLayout > CheckBox[text="不再提示"][checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，被禁止使用移动网络。是否解除此限制？是否解除此限制？ 勾选 不再提示 后，解除',
      desc: '慎开，261227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches:
            'CheckBox[text="不再提示"][checked=true][visibleToUser=true][clickable=true] < RelativeLayout - TextView[text*="被禁止使用移动网络。是否解除此限制？"] <<n FrameLayout + LinearLayout > LinearLayout > Button[text="取消"][id="android:id/button2"][visibleToUser=true] + Button[text="解除"][id="android:id/button1"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，被禁止使用移动网络。是否解除此限制？是否解除此限制？ 不勾选，直接 解除',
      desc: '慎开，261227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches:
            'CheckBox[text="不再提示"][checked=false][visibleToUser=true][clickable=true] < RelativeLayout - TextView[text*="被禁止使用移动网络。是否解除此限制？"] <<n FrameLayout + LinearLayout > LinearLayout > Button[text="取消"][id="android:id/button2"][visibleToUser=true] + Button[text="解除"][id="android:id/button1"][visibleToUser=true]',
        },
      ],
    },
  ],
});
