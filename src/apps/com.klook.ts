import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.klook',
  name: 'Klook客路旅行',
  groups: [
    {
      key: 1,
      name: '弹窗，开启通知，关闭',
      desc: '261226',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.klooklib.MainActivity',
          anyMatches: [
            'View > @View[desc="关闭"][visibleToUser=true] +n Button[desc="前往“设置”开启通知"]', //261226，弹窗，开启通知，关闭
            '@[desc="关闭"] +n [desc$="开启通知"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，广告，X掉',
      desc: '260724',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.klooklib.MainActivity',
          matches:
            'FrameLayout > View > View > View > View > View > View > View[childCount=2] > @ImageView[clickable=true][visibleToUser=true] + ImageView[clickable=true]',
        },
      ],
    },
  ],
});
