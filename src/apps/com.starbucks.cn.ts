import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.starbucks.cn',
  name: '星巴克',
  groups: [
    {
      key: 1,
      name: '弹窗',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.starbucks.cn.home.revamp.RevampMainActivity',
          matches: '[vid="cardView"] + [vid="ivClose"]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，新版本，暂不升级',
      desc: '261221',
      rules: [
        {
          fastQuery: true,
          activityIds: '.home.revamp.RevampMainActivity',
          matches:
            'ViewGroup Button[text="暂不升级"][vid="negative"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
