import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.cib.qdzg',
  name: '钱大掌柜',
  groups: [
    {
      key: 1,
      name: '弹窗，个人信息保护指引，查看条款',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.splash.SplashActivity',
          matches:
            'TextView[text="个人信息保护指引"][vid="tv_policy_title"] < LinearLayout +2 LinearLayout > TextView[text="拒绝"] + TextView[text="查看条款"]',
        },
      ],
    },
    {
      key: 2,
      name: '占位2',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.splash.SplashActivity',
          matches:
            'TextView[text="个人信息保护指引"][vid="tv_policy_title"] < LinearLayout +2 LinearLayout > TextView[text="拒绝"] + TextView[text="查看条款"]',
        },
      ],
    },
    {
      key: 3,
      name: '勾选 我已阅读并同意',
      desc: '261230',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.login.LoginActivity',
          matches:
            'RelativeLayout > @CheckBox[checked=false][visibleToUser=true][clickable=true][vid="cb_register_agreement"] + TextView[vid="tv_privacy_agreement"]',
        },
      ],
    },
    {
      key: 4,
      name: '占位4',
      desc: '261230',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.login.LoginActivity',
          matches:
            'RelativeLayout > @CheckBox[checked=false][visibleToUser=true][clickable=true][vid="cb_register_agreement"] + TextView[vid="tv_privacy_agreement"]',
        },
      ],
    },
    {
      key: 5,
      name: '用户隐私保护条款，我已阅读并同意',
      desc: '261230',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.downTimer.DownTimerWebViewActivity',
          matches:
            'LinearLayout > Button[text="我已阅读并同意"][vid="btn_agree"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，广告，X掉',
      desc: '261230',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.main.MainActivity',
          matches:
            'LinearLayout > ImageView[vid="img"] + ImageView[vid="close"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，提示修改密码，勾选不再提示',
      desc: '270102',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.main.MainActivity',
          matches:
            'RelativeLayout > TextView[vid="content"] + LinearLayout > CheckBox[vid="cb_select"][checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，勾选不再提示后，取消',
      desc: '270102',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.ui.main.MainActivity',
          excludeMatches: [
            'RelativeLayout > TextView[vid="content"] + LinearLayout > CheckBox[vid="cb_select"][checked=false][visibleToUser=true][clickable=true]', //排除未勾选的情况
          ],
          matches:
            'LinearLayout > TextView[text="取消"] +(2,4) TextView[text="立即修改"][visibleToUser=true]',
        },
      ],
    },
  ],
});
