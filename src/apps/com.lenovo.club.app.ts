import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.lenovo.club.app',
  name: '联想',
  groups: [
    {
      key: 1,
      name: '弹窗，广告，X掉',
      desc: '261212',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.page.MainActivity',
          matches:
            'RelativeLayout > ImageView[vid="iv_advertise_content"] + ImageView[vid="iv_advertise_cancel"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
