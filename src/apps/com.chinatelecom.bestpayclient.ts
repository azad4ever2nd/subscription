import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinatelecom.bestpayclient',
  name: '翼支付',
  groups: [
    {
      key: 1,
      name: '开启消息通知',
      desc: '261206，添加弹窗',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchDelay: 1000, //减少到1000，原3000
          forcedTime: 4000,
          action: 'clickCenter',
          activityIds: 'com.chinatelecom.bestpayclient.ui.MainActivity',
          anyMatches: [
            'ViewGroup > TextView[text="开启消息通知"][vid="msg_notification_open_title"] + TextView[vid="msg_notification_open_content"] + @TextView[text="跳过"][vid="msg_notification_skip_btn"][clickable=true][visibleToUser=true] + TextView[text="立即开启"][vid="msg_notification_open_btn"]', //261214，弹窗，开启消息通知，跳过
            //'ViewGroup > TextView[text="开启消息通知"][vid="msg_notification_open_title"] + TextView + @TextView[vid="msg_notification_skip_btn"][text="跳过"][visibleToUser=true] + TextView[text="立即开启"][vid="msg_notification_open_btn"][clickable=true]', //261129，弹窗，开启消息通知，跳过
            'LinearLayout > RelativeLayout + ImageView[vid="iv_dialog_close_one"][clickable=true][visibleToUser=true]',
            'ImageView[vid="iv_dialog_bg_one"] < RelativeLayout + ImageView[vid="iv_dialog_close_one"][clickable=true][visibleToUser=true]',
            //'[vid="msg_notification_open_title"] +n [vid="msg_notification_skip_btn"][text="跳过"][visibleToUser=true]',
            'RelativeLayout > LinearLayout > ImageView[vid="iv_sky_close"][clickable=true][visibleToUser=true]',
            'RelativeLayout + ImageView[vid="iv_dialog_close_one"][clickable=true][visibleToUser=true]',
            '[vid="iv_dialog_bg"] +n [vid="iv_dialog_close"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '新版本',
      desc: '260103',
      rules: [
        {
          matches: [
            '[vid="bupdate_tv_title"][text="新版本上线啦！"] <n * + * [vid="bupdate_tv_bottom_tip"][text="下次再说"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.chinatelecom.bestpayclient.ui.MainActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，广告',
      desc: '260930',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: '.ui.MainActivity',
          matches:
            'Dialog > View > View > View > View + TextView[clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗2',
      desc: '260406',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.mpaas.mriver.integration.MriverActivityBase$Main',
          matches: '[vid="llLandscape"] [vid="ivLandscapeClose"]',
        },
      ],
    },
    {
      key: 6,
      name: '支付成功，弹窗',
      desc: '260810',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.mpaas.mriver.integration.MriverActivityBase$Main',
          anyMatches: [
            'FrameLayout[vid="dialogMxView"] > RelativeLayout > LinearLayout > ImageView[vid="ivLandscapeClose"]',
            '* + [vid="ivVerticalClose"]',
          ],
        },
      ],
    },

    {
      key: 4,
      name: '开启通知',
      desc: '260131',
      rules: [
        {
          matchDelay: 500,
          matches: ['@* + [text*="开启系统通知"] + [text="立即开启"]'],
          resetMatch: 'match',
          activityIds: ['com.mpaas.mriver.integration.MriverActivityBase$Main'],
        },
      ],
    },

    {
      key: 7,
      name: '绿色能量，立即领取',
      desc: '260810',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.mpaas.mriver.integration.MriverActivityBase$Main',
          anyMatches: [
            'WebView > WebView > View > View > TextView[text$="绿色能量"] +2 TextView[text="立即领取"][clickable=false][visibleToUser=true]',
            'TextView[text="绿色能量"] <n View < View <n View + View > TextView[clickable=true][visibleToUser=true][text="立即领取"]',
            '[text="可在能量商城兑换好礼"] + [text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，做任务得绿色能量任务，X掉',
      desc: '261019',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'Dialog > TextView[text="做任务得绿色能量"] + TextView[text^="+"] + TextView + TextView[clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，签到成功，X掉',
      desc: '261029',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View > Image[text="rBwwImd_OjSAJa7CAAAHEsb1TVc451"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 10,
      name: '签到兑好礼，一键领取',
      desc: '261019',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'TextView[text="浏览" || text.length>0] - TextView[text$="0"] < View <n View + View > TextView[text="一键领取"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
