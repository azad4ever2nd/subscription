import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.browser',
  name: '浏览器',
  groups: [
    {
      key: 1,
      name: '掌上周五红包雨1，立即领取',
      desc: '260602',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: 'com.huawei.browser.BrowserMainActivity',
          matches:
            '[text*="红包雨"] [id="app"] > [desc="picture"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '掌上周五红包雨2，有的打开',
      desc: '260602',
      rules: [
        {
          order: -1,
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: 'com.huawei.browser.BrowserMainActivity',
          matches:
            '[text="提示"] +n * > @[text="有的，打开"] + [text="我要下载"]',
        },
      ],
    },
    {
      key: 3,
      name: '掌上周五红包雨3，此网站请求打开 App，打开',
      desc: '260602',
      rules: [
        {
          order: -2,
          actionMaximum: 1,
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.huawei.browser.BrowserMainActivity',
          matches:
            '[vid="tv_snack_bar_main_title"][text^="此网站请求打开"] < * + * > @*[clickable=true] > [text="打开"]',
        },
      ],
    },
    {
      key: 4,
      name: '掌上周五红包雨2，立 即 打 开',
      desc: '260602',
      rules: [
        {
          actionMaximum: 1,
          order: -1,
          resetMatch: 'match',
          activityIds: 'com.huawei.browser.BrowserMainActivity',
          matches:
            '[text="掌上生活"] + * [id="invokeButton"][text="立 即 打 开"]',
        },
      ],
    },
    {
      key: 5,
      name: '下载',
      desc: '260829',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.huawei.browser.BrowserMainActivity',
          matches:
            'LinearLayout[desc="关闭"] - LinearLayout[vid="ll_snack_bar_text_open"] > TextView[vid="tv_snack_bar_btn_text"][text="下载"]',
        },
      ],
    },
    {
      key: 6,
      name: '确认下载弹窗，下载',
      desc: '260410',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.huawei.browser.download.DownloadRecordsActivity',
          matches:
            '[id="android:id/alertTitle"][text="下载"] <<n * +n * [id="android:id/button3"][text="取消"] + [id="android:id/button1"][text="下载"]',
        },
      ],
    },
    {
      key: 7,
      name: '省图登录，短信',
      desc: '261122',
      rules: [
        {
          actionCd: 3000,
          resetMatch: 'match',
          actionMaximum: 2,
          activityIds: [
            '.customtab.BrowserCustomTabActivity',
            '.BrowserMainActivity',
          ],
          matches:
            'WebView[text="认证页面"] > View > View > View > View > View > @View[desc="短信"][clickable=true][visibleToUser=true] > View[text="短信"]',
        },
      ],
    },
    {
      key: 8,
      name: '省图登录，短信，登录',
      desc: '261129',
      rules: [
        {
          actionCd: 4000,
          resetMatch: 'match',
          actionMaximum: 5,
          activityIds: [
            '.BrowserMainActivity',
            '.customtab.BrowserCustomTabActivity', //261129，添加ids
          ],
          matches:
            'WebView[text="认证页面"] > View > View > View > View > View > View > Button[text="登录"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
