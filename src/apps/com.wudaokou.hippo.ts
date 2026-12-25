import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.wudaokou.hippo',
  name: '盒马',
  groups: [
    {
      key: 1,
      name: '弹窗',
      desc: '260106',
      rules: [
        {
          matches: ['[vid="home_pop_close"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.wudaokou.hippo.launcher.splash.SplashActivity'],
        },
      ],
    },
    {
      key: 2,
      name: '新版上线',
      desc: '260106',
      rules: [
        {
          matches: [
            '[vid="update_title_tv"] <<n * + [vid="update_imageview_cancel_v2"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.wudaokou.hippo.launcher.splash.SplashActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，开启消息通知，暂不开启',
      desc: '261130',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.hybrid.webview.HMWebViewActivity',
          matches:
            'FrameLayout > LinearLayout > TextView[text="开启通知 消息不错过"][vid="tv_title"] + ImageView + TextView[text="开启消息通知"] + TextView[text="暂不开启"][vid="btn_cancel"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '支付成功，完成',
      desc: '261225',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.hybrid.webview.HMWebViewActivity',
          matches:
            'View > TextView[text="支付成功"] + View > TextView[text="完成"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，是否放弃本次付款？，放弃',
      desc: '261201，fastQuery=true',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 2000,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          matches:
            'TextView[text="是否放弃本次付款？"] < FrameLayout + FrameLayout @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="放弃"]', //261201，弹窗，是否放弃本次付款？，放弃
        },
      ],
    },
  ],
});
