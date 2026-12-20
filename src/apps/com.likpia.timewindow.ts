import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.likpia.timewindow',
  name: '时间窗',
  groups: [
    {
      key: 1,
      name: '网络时间校准',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          actionCd: 1500,
          actionMaximum: 4,
          resetMatch: 'match',
          activityIds: '.a.M',
          excludeMatches: [
            'TextView[text="选择校准服务器"] <<n LinearLayout + FrameLayout > ListView > TextView[text="国家授时中心标准时间"][id="android:id/text1"][clickable=true][visibleToUser=true]', //261217，弹窗，选择校准服务器
          ],
          anyMatches: [
            '@ImageView[clickable=true][visibleToUser=true] < FrameLayout - LinearLayout > TextView[text="网络时间校准"]', //261220，网络时间校准
            //'ImageView[clickable=true][visibleToUser=true] < FrameLayout - LinearLayout > TextView[text="网络时间校准"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，选择校准服务器',
      desc: '261217',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.a.M',
          matches:
            'TextView[text="选择校准服务器"] <<n LinearLayout + FrameLayout > ListView > TextView[text="国家授时中心标准时间"][id="android:id/text1"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
