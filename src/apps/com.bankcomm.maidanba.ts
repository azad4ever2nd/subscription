import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.bankcomm.maidanba',
  name: '买单吧',
  groups: [
    {
      key: 1,
      name: '首页弹窗',
      desc: '',
      rules: [
        {
          matches: ['[vid="ivAD"] +2 [vid="ivADClose"]'],
          fastQuery: true,
          resetMatch: 'app',
          activityIds: ['com.bankcomm.maidanba.activity.MainActivity'],
        },
      ],
    },
    {
      key: 2,
      name: '给好评',
      desc: '251207',
      rules: [
        {
          matches: ['[vid="goodReputationLoop"] + [vid="rl_close"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.bankcomm.maidanba.activity.MainActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '首页弹窗，开启消息通知，X掉',
      desc: '260616',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.bankcomm.maidanba.activity.MainActivity',
          matches:
            'TextView[vid="tv_title"][text="开启消息通知"] + ImageView[vid="im_close"][clickable=true]',
        },
      ],
    },
    {
      key: 4,
      name: '还款后开启消息通知',
      desc: '251206,添加首页弹',
      rules: [
        {
          matches: '[vid="tv_title"][text="开启消息通知"] + [vid="im_close"]',
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.bankcomm.maidanba.activity.MainActivity',
            'com.bankcomm.maidanba.creditcardpay.RepaymentResultActivity',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '最红五折列表，达美乐50代金券',
      desc: '260403',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          matches: '@View [text="达美乐50元代金券"] +n [text="¥ 25"]',
        },
      ],
    },
    {
      key: 6,
      name: '最红星期五，立即购买',
      desc: '261205',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          anyMatches: [
            'WebView > View > View > View > View > Button[id="copy"][text=" 立即购买"][clickable=true][visibleToUser=true]',
            'View > View > Button[id="copy"][text=" 立即购买"][clickable=true][visibleToUser=true]',
            '@[id="copy"][text*="立即购买"] <<n * - * [text="最红星期五"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '达美乐售罄，返回',
      desc: '260403，只针对中午12点捡漏打开，平时要关闭',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          matches:
            '[text="达美乐50元代金券"] <<n * + * [id="copy"][text="已售罄"]',
        },
      ],
    },
    {
      key: 8,
      name: '周三抽奖，确定，收下',
      desc: '260313',
      rules: [
        {
          anyMatches: [
            '[text="消耗100买单币抽奖一次"] < * + * > [text="确定"]',
            '[text="恭喜抽中"] +n [text="收下"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.bankcomm.maidanba.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 9,
      name: '领取买单币',
      desc: '251201',
      rules: [
        {
          matches: '[text^="领"] + [text="领取"]',
          resetMatch: 'match',
          activityIds: ['com.bankcomm.maidanba.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 10,
      name: '首页弹窗，开启消息通知，关闭',
      desc: '260607',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          anyMatches: [
            'View > @TextView + TextView[text="开启消息通知"]',
            '@* + [text="开启消息通知"] +n [text="去开启"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '溢缴款赎回，勾选 同意',
      desc: '260806',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          matches:
            'View > View > CheckBox[clickable=true][visibleToUser=true][checked=false][text^="本人已阅读并同意"]',
        },
      ],
    },
    {
      key: 12,
      name: '溢缴款赎回，获取验证码',
      desc: '260806',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [11],
          activityIds: 'com.bankcomm.maidanba.activity.WebViewActivity',
          matches:
            'View > TextView[id="sendBtn"][clickable=true][visibleToUser=true][text="获取验证码"]',
        },
      ],
    },
    {
      key: 13,
      name: '幸运扭蛋，X掉',
      desc: '261117',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.activity.WebViewActivity',
          anyMatches: [
            'TextView - TextView[text="恭喜获得"] < View + View[desc^="action?"] + TextView[clickable=true][visibleToUser=true]', //261117，弹窗，抽奖 立减金
            'TextView - TextView[text="恭喜获得"] < View + View[desc^="lotteryAction?"] + TextView[clickable=true][visibleToUser=true]', //261117，弹窗，抽奖 积分，
          ],
        },
      ],
    },
    {
      key: 14,
      name: '专属权限弹窗',
      desc: '251127',
      rules: [
        {
          resetMatch: 'match',
          matches: '[vid="iv_dialog_guide_to_install_close"]',
          fastQuery: true,
          activityIds: [
            'com.bankcomm.maidanba.creditcardpay.CreditCardListActivity',
          ],
        },
      ],
    },
  ],
});
