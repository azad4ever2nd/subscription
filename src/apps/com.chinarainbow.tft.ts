import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinarainbow.tft',
  name: '天府通',
  groups: [
    {
      key: 1,
      name: '发现新版本，稍后升级',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.chinarainbow.tft.mvp.ui.activity.MainActivity',
          anyMatches: [
            'ViewGroup > TextView[vid="tv_title"] +n LinearLayoutCompat > @TextView[text="稍后升级"][vid="btn_upgrade_delay"][visibleToUser=true] + TextView[text="立即升级"][vid="btn_upgrade_now"]',
            '[vid="tv_title"][text="发现新版本"] +n * > [vid="btn_upgrade_delay"][text="稍后升级"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，年度报告，X掉',
      desc: '270101',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.mvp.ui.activity.MainActivity',
          matches:
            'ViewGroup > LinearLayout + ImageButton[vid="ibtn_close"][visibleToUser=true]',
        },
      ],
    },
  ],
});
