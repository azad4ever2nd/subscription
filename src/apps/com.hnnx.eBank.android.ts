import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.hnnx.eBank.android',
  name: '湖南农信',
  groups: [
    {
      key: 1,
      name: '弹窗，新版本，取消',
      desc: '261105',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.cqrcb.mainbundle.page.MainActivity',
          matches:
            'TextView[text="版本更新"][vid="tv_title"] < LinearLayout + LinearLayout > LinearLayout > @TextView[text="取消"][vid="tv_cancel"][clickable=true][visibleToUser=true] + TextView[text="升级"][vid="tv_confirm"]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，居民医保缴费，今日不再提示，X掉',
      desc: '261225',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.cqrcb.mainbundle.page.MainActivity',
          anyMatches: [
            'TextView[text="安全风险提示"][vid="tv_title"] < RelativeLayout + LinearLayout > LinearLayout > Button + Button[text="仍要继续"][vid="btn_ok"]', //261225，弹窗，风险提示
            'LinearLayoutCompat > @ImageView[vid="img_close"][clickable=true][visibleToUser=true] - LinearLayoutCompat > TextView[text="今日不再提示"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，支取成功，完成',
      desc: '261105',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches: 'WebView > Button - View > View[text="支取成功"]',
        },
      ],
    },
    {
      key: 4,
      name: '完成',
      desc: '261214',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView > Button[text="完成 "][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，签到成功，',
      desc: '261105',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.cqrcb.mainbundle.page.ui.activity.BaseWebViewActivity',
          matches:
            'View > View > TextView[text="签到成功"] + View + TextView[text=""][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，输入6位验证码后，确认',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.cqrcb.framework.app.ui.SmsAuthenticationActivity',
          matches:
            'EditText[vid="cet_pwd"][text.length=6][text!="请输入验证码"] <n LinearLayout +n LinearLayout > TextView[text="确认"][vid="comfirm"]',
        },
      ],
    },
  ],
});
