import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.sgcc.wsgw.cn',
  name: '网上国网',
  groups: [
    {
      key: 1,
      name: '弹窗，用户协议和隐私声明，同意',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.SplashActivity',
          matches:
            'LinearLayout > TextView[text="温馨提示"][vid="app_splashActivity_wenxi_tips"] +3 LinearLayout > TextView[text="不同意"][vid="splash_policy_disagree_tv"] + TextView[text="同意"][vid="splash_policy_agree_tv"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，还不知道您在哪里，关闭',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.sgcc.wsgw.rnbundle.activity.HomeReactActivity',
          matches:
            'TextView[text="还不知道您在哪里"] < ViewGroup +n @ViewGroup > TextView[text=" 关闭"]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，系统升级公告',
      desc: '261214',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.sgcc.wsgw.rnbundle.activity.HomeReactActivity',
          matches:
            'ViewGroup > ViewGroup[desc="关闭"] > ImageView[visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '占位，',
      desc: 'D，261214',
      rules: [
        {
          matches: ['@[desc="关闭"][visibleToUser=true] > *'],
          resetMatch: 'match',
          activityIds: ['com.sgcc.wsgw.rnbundle.activity.HomeReactActivity'],
        },
      ],
    },

    {
      key: 5,
      name: '升级公告',
      desc: '[text="知道啦"] < * + * > Image',
      rules: [
        {
          matches: ['[text="签到功能升级公告"] +2 * > Image'],
          fastQuery: true,
          forcedTime: 10000,
          resetMatch: 'match',
          activityIds: ['com.sgcc.wsgw.mainbundle.ElectricTitleActivity'],
        },
      ],
    },
    {
      key: 6,
      name: '签到',
      desc: '261014，测试matchDelay,time,添加补签成功[text="知道啦"] < * + * > Image',
      rules: [
        {
          actionCd: 0,
          matchDelay: 7000,
          forcedTime: 10000,
          resetMatch: 'match',
          matchRoot: true,
          activityIds: [
            'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
            'com.sgcc.wsgw.rnbundle.activity.HomeReactActivity',
          ],
          anyMatches: [
            'View > View > TextView[text="签到成功"] + TextView[text^="恭喜您获得" && text$="签到金"] + TextView[text.length=0][visibleToUser=true]',
            'View > View > TextView[text="签到成功"] + TextView[text^="恭喜您获得" && text$="签到金"] +n View > Image[clickable=false][visibleToUser=true]',
            'View > TextView[text="补签成功"] +3 TextView[clickable=false][text.length=0]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '湖北签到金限量兑换公告',
      desc: '260717',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          forcedTime: 10000,
          activityIds: 'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
          anyMatches: [
            'TextView[text="立即查看"] < View + View > Image[clickable=false][visibleToUser=true]',
            '[text="立即查看"] < View + View > *',
          ],
        },
      ],
    },

    {
      key: 8,
      name: '签到多少天抽奖',
      desc: '261009',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 8000,
          forcedTime: 10000,
          activityIds: 'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
          anyMatches: [
            'View > View > TextView[text^="抽中" && text$="个签到金"] + TextView[text.length=0][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '3元优惠券，立即兑换',
      desc: '260728"',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          activityIds: 'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
          matches:
            'TextView[text^="（剩余" && text!="（剩余0张）"] - View > @TextView[clickable=false][visibleToUser=true][text="立即兑换"] - ListView > View[text="3元"]',
        },
      ],
    },
    {
      key: 10,
      name: '【湖北省】3元优惠券，确认兑换',
      desc: '260711"',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          activityIds: 'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
          matches:
            'View > TextView[text="【湖北省】3元优惠券"] + TextView + TextView[text="取消"] + TextView[clickable=false][visibleToUser=true][text="确认兑换"]',
        },
      ],
    },
    {
      key: 11,
      name: '优惠券已被抢光～，知道啦',
      desc: '260711"',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.sgcc.wsgw.mainbundle.ElectricTitleActivity',
          matches:
            'View > TextView[text="来晚啦！"] + TextView[text="优惠券已被抢光～"] + TextView + TextView[clickable=false][visibleToUser=true][text="知道啦"]',
        },
      ],
    },
    {
      key: 12,
      name: '评价，关闭',
      desc: '260606',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 10000,
          fastQuery: true,
          actionCd: 100,
          activityIds: 'com.sgcc.wsgw.rnbundle.activity.MyReactActivity',
          matches:
            'TextView[text*="进行评价"] <2 ViewGroup + ViewGroup > ViewGroup > TextView[text="关闭"]',
        },
      ],
    },
    {
      key: 13,
      name: '新版本，暂不升级',
      desc: '260503',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 10000,
          actionCd: 100,
          activityIds: 'com.sgcc.wsgw.rnbundle.activity.MyReactActivity',
          matches: '[text^="本次升级" || text*="更新"] + * > *',
        },
      ],
    },
    {
      key: 14,
      name: '支付结果，完成',
      desc: '261031',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.htjc.pay.lite.moudle.electricchargemulti.MultiElePayResultActivity',
          matches:
            'LinearLayout > Button[text="完成"][vid="btn_finish"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
