import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.icbc.elife',
  name: '工银e生活',
  groups: [
    {
      key: 1,
      name: '弹窗，勾选，',
      desc: '261228',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.MainActivity',
          matches:
            'LinearLayout > RelativeLayout > ImageView[vid="checkimage_start" || vid="checkimage_auth"][desc="未勾选协议"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '发现新版本，取消',
      desc: '260416',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.icbc.elife.MainActivity',
          matches:
            '[vid="hint_dialog_title"][text="发现新版本"] < * + * > [vid="gologinbutton"][text="取消"]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，多页广告，X掉',
      desc: '261003',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.MainActivity',
          matches:
            'LinearLayout > ViewPager + ImageView[vid="iv_close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '占位4',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.MainActivity',
          matches:
            'LinearLayout > ViewPager + ImageView[vid="iv_close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，信息接收授权书',
      desc: '261228',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.icbc.component.unionlogin.WebViewLoginActivityHalf',
          matches:
            'View > Button[text="我已阅读并同意相关内容"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
