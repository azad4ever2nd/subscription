import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sinovatech.unicom.ui',
  name: '中国联通',
  groups: [
    {
      key: 1,
      name: '首页弹窗',
      desc: '261203',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          anyMatches: [
            'WebView[text="首页福利弹窗"] >n View[childCount=2] > Image[text=""][clickable=true][visibleToUser=true] + Image[text=""][clickable=true][visibleToUser=true]', //261203，弹窗，X掉
            'WebView[text="首页福利弹窗"] View > TextView[text="广告"] + Image[clickable=true][visibleToUser=true] + Image[clickable=true][visibleToUser=true]',

            '[text="广告"] + Image + Image',
          ],
          activityIds: 'com.sinovatech.unicom.basic.ui.activity.MainActivity',
        },
      ],
    },
    {
      key: 2,
      name: '新版本，暂不升级',
      desc: '260503',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.sinovatech.unicom.basic.ui.activity.MainActivity',
          matches:
            '[vid="custom_dialog_ok_button"] + [vid="custom_dialog_cancel_button"]',
        },
      ],
    },
    {
      key: 3,
      name: '确认要离开收银台,确认离开',
      desc: '260129',
      rules: [
        {
          matches: ['[text="确认要离开收银台？"] +n * > [text="确认离开"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.unicom.pay.normal.order.ui.WPOrderActivity',
        },
      ],
    },
    {
      key: 4,
      name: '放弃优惠',
      desc: '260205',
      rules: [
        {
          matches: ['@[text="放弃优惠"] +n [text="享受优惠"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.unicom.pay.normal.order.ui.WPOrderActivity',
        },
      ],
    },
    {
      key: 5,
      name: '支付成功，完成',
      desc: '260319',
      rules: [
        {
          matches: ['[vid="wopay_pay_result_confirm_btn"][text="完成"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.unicom.pay.modules.result.ui.WPPayResultActivity',
        },
      ],
    },
    {
      key: 6,
      name: '交费成功，退出',
      desc: '260319',
      rules: [
        {
          matches: [
            '[vid="webdetail_title_textview"][text="交费完成"] < * + * > [vid="web_close"][desc="退出"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
        },
      ],
    },
    {
      key: 7,
      name: '半价话费',
      desc: '251225',
      rules: [
        {
          matches: ['[text="50元话费券"] +n * > [text="立即抢"]'],
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
        },
      ],
    },
    {
      key: 8,
      name: '签到成功，关闭',
      desc: '260303',
      rules: [
        {
          matches: [
            '[text*="签到成功" || text*="继续做任务"] +n [text="X8DC9OwtmT2bwAAAABJRU5ErkJggg=="]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
        },
      ],
    },
    {
      key: 9,
      name: '签到后弹窗',
      desc: '260228',
      rules: [
        {
          matches: ['[text="b6RVEJpvijzQgAAAABJRU5ErkJggg=="]'],
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
        },
      ],
    },

    {
      key: 10,
      name: '权益超市抽奖，弹窗',
      desc: '260312',
      rules: [
        {
          matches: ['@* > [text="close.8ce8930c"]'],
          actionDelay: 1000,
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，话费自动充，X掉',
      desc: '261203',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
          matches:
            'View > View > TextView[text="话费自动充 笔笔享立减"] + TextView[text="完成浏览+0.01元话费红包"] + TextView + Image[text="X8DC9OwtmT2bwAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，限时抢话费券，抢',
      desc: '261228',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.sinovatech.unicom.basic.ui.activity.WebDetailActivity',
          matches:
            'View > TextView[text="50元话费券"] + View > View > Image[text="开始" || text="抢"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
