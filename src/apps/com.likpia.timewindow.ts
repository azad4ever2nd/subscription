import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.likpia.timewindow',
  name: '时间窗',
  groups: [
    {
      key: 1,
      name: '网络时间校准',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          actionCd: 1500,
          actionMaximum: 4,
          resetMatch: 'match',
          activityIds: '.a.M',
          matches:
            'ImageView[clickable=true][visibleToUser=true] < FrameLayout - LinearLayout > TextView[text="网络时间校准"]',
        },
      ],
    },
  ],
});
