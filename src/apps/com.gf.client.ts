import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.gf.client',
  name: '广发易淘金',
  groups: [
    {
      key: 1,
      name: '重要公告，我知道了',
      desc: '260513',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.gf.mobile.module.home.HomeActivity',
          matches:
            '[vid="gf_titleFrame"] +n [vid="gd_positive_button"][text="我知道了"]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，隐私协议，同意',
      desc: '261231',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.gf.mobile.control.LauncherActivity',
          matches:
            'TextView[vid="gd_title"] < RelativeLayout + ScrollView + TextView[text="不同意"] + TextView[text="同意"][vid="gd_positive_button"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，提示，招商银行存管需要银行方激活才可正常使用，继续办理',
      desc: '261231',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.gf.mobile.control.webview.CommonGfWebView',
          matches:
            'View > TextView[text="提示"] +n View > TextView[text="重新选择"] + TextView[text="继续办理"][visibleToUser=true]',
        },
      ],
    },

    {
      key: 4,
      name: '弹窗，请平视摄像头，开始身份认证',
      desc: '261231',
      rules: [
        {
          resetMatch: 'match',
          excludeMatches:
            'View > TextView[text="请确认"] +n View > TextView[text="取消"] + TextView[text="确认并继续"][visibleToUser=true]',
          activityIds: 'com.gf.mobile.control.webview.CommonGfWebView',
          matches:
            'View > TextView[text="请平视摄像头"] +n View > @View[visibleToUser=true] > TextView[text="开始身份认证"]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，请确认，确认并继续',
      desc: '261231',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.gf.mobile.control.webview.CommonGfWebView',
          matches:
            'View > TextView[text="请确认"] +n View > TextView[text="取消"] + TextView[text="确认并继续"][visibleToUser=true]',
        },
      ],
    },
  ],
});
