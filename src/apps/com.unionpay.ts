import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.unionpay',
  name: '云闪付',
  groups: [
    {
      key: 1,
      name: '发现新版本，稍后再说',
      desc: '261209，添加放弃付款',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          matches: [
            '[vid="tv_dialog_info"][text^="发现新版本"] + * > [vid="btn_cancel"][text="稍候再说"]',
            'LinearLayout > @TextView[text="放弃优惠"][vid="btn_cancel"][clickable=true][visibleToUser=true] + TextView[text="继续付款"][vid="btn_ok"][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'com.unionpay.activity.UPActivityMain',
            'com.unionpay.mobile.pay.activity.PayWalletActivity',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '首页定位提示',
      desc: '',
      rules: [
        {
          matches: [
            '[vid="tv_content"][text*="开启定位"] +2 [vid="view_locate_close"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.unionpay.activity.UPActivityMain'],
        },
      ],
    },
    {
      key: 3,
      name: '开启消息通知',
      desc: '260924',
      rules: [
        {
          anyMatches: [
            'RelativeLayout[vid="view_dialog_other_container"] >n ImageView[vid="view_alert_cancel"][clickable=true][visibleToUser=true]',
            '[vid="view_dialog_other_container"] [vid="view_alert_cancel"]',
          ],
          fastQuery: true,
          activityIds: ['com.unionpay.activity.UPActivityMain'],
        },
      ],
    },

    {
      key: 4,
      name: '立即领取',
      desc: '251128,D',
      rules: [
        {
          matches: [
            '[text="中国银联"] +n [text^="今日剩余"] <<n * +2 * [text="立即领取"]',
          ],
          fastQuery: true,
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: ['com.unionpay.activity.react.UPActivityReactNative'],
        },
      ],
    },
    {
      key: 5,
      name: '领取成功提示',
      desc: '也可去卡包查看[text="去查看"]',
      rules: [
        {
          matches: ['[text="恭喜您领取成功"] +n * > [text="知道了"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.unionpay.activity.react.UPActivityReactNative'],
        },
      ],
    },
    {
      key: 6,
      name: '开启定位',
      desc: '261211，修复提示BUG，添加ids',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchDelay: 500,
          forcedTime: 3000,
          actionCd: 700,
          activityIds: [
            'com.unionpay.activity.react.UPActivityReactNative',
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            'LinearLayout > TextView[text="请在手机系统“设置”中开启定位服务"][vid="tv_dialog_info"] + LinearLayout > @TextView[text="取 消"][vid="btn_cancel"][clickable=true][visibleToUser=true] + TextView[text="去开启"][vid="btn_ok"]', //261106，弹窗，开启手机定位服务
            //'LinearLayout > TextView[vid="tv_dialog_info"][text*="开启定位服务"] + LinearLayout > @TextView[vid="btn_cancel"][clickable=true][visibleToUser=true][text*="取消" || text="取 消"] + TextView[vid="btn_ok"]',
            //'TextView[vid="tv_dialog_title"][text="开启手机定位服务"] < LinearLayout + LinearLayout > TextView[vid="btn_cancel"][clickable=true]',
          ],
        },
      ],
    },

    {
      key: 7,
      name: '幸运扭蛋机，点击抽奖',
      desc: '261211，增加 去抽奖',
      rules: [
        {
          actionCd: 700,
          forcedTime: 3000,
          action: 'clickCenter',
          resetMatch: 'match',
          excludeMatches: [
            'LinearLayout > TextView[text="请在手机系统“设置”中开启定位服务"][vid="tv_dialog_info"] + LinearLayout > @TextView[text="取 消"][vid="btn_cancel"][clickable=true][visibleToUser=true] + TextView[text="去开启"][vid="btn_ok"]', //261211，排除 弹窗，开启手机定位服务
            'View > Image + View > @Button[text="去抽奖"][clickable=true][visibleToUser=true] + TextView[visibleToUser=true]', //261211，排除 弹窗，去抽奖，
          ],
          anyMatches: [
            'View > View[childCount=1] > @Button[text="去抽奖"][clickable=true][visibleToUser=true]', //261211，去抽奖
            '[text!*="0"][text$="次 抽奖机会"]',
          ],
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '幸运扭蛋机 开心收下',
      desc: '260920，添加 刷新 修复积点BUG，text$="到账后7*24小时内使用有效"',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.activity.react.UPActivityReactNative',
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            '@* - * > [text="立减券"] + [text="去查看"] +n [text$="使用有效"]',
            '[text*="立减券" || text="积点"] + [text="开心收下"]',
            '[text*="立减券" || text="积点"] + [text="查看积点攻略"] +n [text="请前往“会员中心”查看"] <n * + *',
            '[text*="立减券" || text="积点"] +n [text="请前往“会员中心”查看"] + *',
            '@TextView - * > [text="积点"] + [text="去查看"] + [text="请前往“会员中心”查看"]',
            'Dialog > View > Button[text="关闭"][clickable=true] + Button[text="刷新重试"][clickable=true][visibleToUser=true]',
            'TextView[text="去查看"] +n TextView[text$="使用有效"] + View',
            '[text="去查看"] + [text="票券有效期7*24小时"] + View',
            '[text="请前往“会员中心”查看"] -n [text="查看积点攻略"] - [text*="立减券" || text="积点"] <n * + *',
            '[text="浦发立减券"] + [text="去查看"] <n * + TextView',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '开通指纹支付，以后再说',
      desc: '260303',
      rules: [
        {
          matches: ['[text="开通指纹支付"] +n @* > [text="稍后再说"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.unionpay.activity.react.UPActivityReactNative'],
        },
      ],
    },
    {
      key: 10,
      name: '迪士尼梦享券500-60，立即领取',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          fastQuery: true,
          activityIds: 'com.unionpay.activity.react.UPActivityReactNative',
          anyMatches: [
            'TextView[text="60元梦享券-乐园门票"] <<n ViewGroup +n ViewGroup > @ViewGroup[visibleToUser=true] > TextView[text="立即领取"]',
            '[text="60元梦享券-乐园门票"] <<n * +n * [text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '迪士尼梦享券1000-120，立即领取',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          fastQuery: true,
          activityIds: 'com.unionpay.activity.react.UPActivityReactNative',
          anyMatches: [
            'TextView[text="120元梦享券-乐园门票"] <<n ViewGroup +n ViewGroup > @ViewGroup[visibleToUser=true] > TextView[text="立即领取"]',
            '[text="120元梦享券-乐园门票"] <<n * +n * [text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '迪士尼梦享券2000-200，立即领取',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          fastQuery: true,
          activityIds: 'com.unionpay.activity.react.UPActivityReactNative',
          anyMatches: [
            'TextView[text="200元梦享券-乐园门票"] <<n ViewGroup +n ViewGroup > @ViewGroup[visibleToUser=true] > TextView[text="立即领取"]',
            '[text="200元梦享券-乐园门票"] <<n * +n * [text="立即领取"]',
          ],
        },
      ],
    },

    {
      key: 13,
      name: '小程序，签到成功',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          matches: '[text="签到成功"] + TextView',
        },
      ],
    },
    {
      key: 14,
      name: '小程序，抽奖弹窗，谢谢参与，知道了',
      desc: '261031，未中奖，添加招商立减金',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          forcedTime: 3000,
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            'View > TextView[text="谢谢参与"] + TextView[text="知道了"] + Image[text="scMOOk4eCwfO2MXMA57klCN2cRQucR4ZsJPAuCw81thJPT6XbjhgNwMbAPAiq3hLBd4o0iqaRfxjmM16IkusKLl+YfM7Etm+Ty3VgYWWEXAiV2i27uIq4pB4BzRbd4E7E7rliWqX2owOgTfotu7ixoDIHLqtu8gZ0bOGbusuava4MINu6y4yXiB00G3dhaOYZNNnmzbM9KtMQWIKT9PBMB1JSzIwpSFTArSkXlPSt1w3povOcsWaLndLWWEpaCyllKmIs5SPlsLVUDJbinVLm2BtUOytkb0pM7WDP+PVKWG1cGJeAAAAAElFTkSuQmCC"][clickable=false]',
            'WebView[text="幸运扭蛋机"] > View > View > View > TextView[text="您离中奖还差一点点"] + TextView[text="知道了"] + Image[text="scMOOk4eCwfO2MXMA57klCN2cRQucR4ZsJPAuCw81thJPT6XbjhgNwMbAPAiq3hLBd4o0iqaRfxjmM16IkusKLl+YfM7Etm+Ty3VgYWWEXAiV2i27uIq4pB4BzRbd4E7E7rliWqX2owOgTfotu7ixoDIHLqtu8gZ0bOGbusuava4MINu6y4yXiB00G3dhaOYZNNnmzbM9KtMQWIKT9PBMB1JSzIwpSFTArSkXlPSt1w3povOcsWaLndLWWEpaCyllKmIs5SPlsLVUDJbinVLm2BtUOytkb0pM7WDP+PVKWG1cGJeAAAAAElFTkSuQmCC"]',
            'View > View > TextView[text$="立减券"] + TextView[text="去查看"] + TextView[text$="内有效"] + @View[clickable=true][visibleToUser=true] > Image[text="scMOOk4eCwfO2MXMA57klCN2cRQucR4ZsJPAuCw81thJPT6XbjhgNwMbAPAiq3hLBd4o0iqaRfxjmM16IkusKLl+YfM7Etm+Ty3VgYWWEXAiV2i27uIq4pB4BzRbd4E7E7rliWqX2owOgTfotu7ixoDIHLqtu8gZ0bOGbusuava4MINu6y4yXiB00G3dhaOYZNNnmzbM9KtMQWIKT9PBMB1JSzIwpSFTArSkXlPSt1w3povOcsWaLndLWWEpaCyllKmIs5SPlsLVUDJbinVLm2BtUOytkb0pM7WDP+PVKWG1cGJeAAAAAElFTkSuQmCC"]',
            'View > View > TextView[text="红包"] + TextView[text="开心收下"] +n @View[clickable=true][visibleToUser=true] > Image[text="scMOOk4eCwfO2MXMA57klCN2cRQucR4ZsJPAuCw81thJPT6XbjhgNwMbAPAiq3hLBd4o0iqaRfxjmM16IkusKLl+YfM7Etm+Ty3VgYWWEXAiV2i27uIq4pB4BzRbd4E7E7rliWqX2owOgTfotu7ixoDIHLqtu8gZ0bOGbusuava4MINu6y4yXiB00G3dhaOYZNNnmzbM9KtMQWIKT9PBMB1JSzIwpSFTArSkXlPSt1w3povOcsWaLndLWWEpaCyllKmIs5SPlsLVUDJbinVLm2BtUOytkb0pM7WDP+PVKWG1cGJeAAAAAElFTkSuQmCC"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '小程序，0元购，立即抢购',
      desc: '260621',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.activity.react.UPActivityReactNative',
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          matches:
            'View > TextView[text="￥ 0"] + TextView[text="预估到手价"] + TextView[text="立即抢购"]',
        },
      ],
    },
    {
      key: 16,
      name: '小程序，0元购上限+抢光',
      desc: '260621',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            'View > TextView[text="￥ 0"] + TextView[text="预估到手价"] + TextView[text^="达到限购次数"]',
            'View > TextView[text="￥ 0"] + TextView[text="预估到手价"] + TextView[text^="已抢光"]',
          ],
          action: 'back',
        },
      ],
    },
    {
      key: 17,
      name: '小程序，0元购上限',
      desc: '260621',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          matches:
            'View > TextView[text="￥ 0"] + TextView[text="预估到手价"] + TextView[text^="达到限购次数"]',
          action: 'back',
        },
      ],
    },
    {
      key: 18,
      name: '小程序，0元购已抢光',
      desc: '260621',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          matches:
            'View > TextView[text="￥ 0"] + TextView[text="预估到手价"] + TextView[text^="已抢光"]',
          action: 'back',
        },
      ],
    },
    {
      key: 19,
      name: '小程序，暂不领取权益',
      desc: 'D,双标卡权益',
      rules: [
        {
          actionMaximum: 2,
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          matches: '@View - View [text="立即兑换"]',
        },
      ],
    },
    {
      key: 20,
      name: '小程序，弹窗，会员惊喜开学季',
      desc: '261108，添加 U惠湖北弹窗',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            '@Image[clickable=true][visibleToUser=true] < View < View[id="FD5353B4-9FD7-4B48-BF34-8FAB8114B319--1794611280621"] + View > View > Image', ////261108，U惠湖北 ，海底捞弹窗
            'View[id="D3342588-D35A-4ABA-8A58-CB9C46471BA0--1794092452718"] + View[id="DB200B69-C76E-4175-B9A0-1C7F2DFA8F58--1794092452718"] > View > Image[clickable=true][visibleToUser=true]', //261108，U惠湖北 ，滨寿司弹窗
            'Image < View < View[id="5062BF3A-C7CB-4194-8DA2-45AC2EC3B86D--1794323455653"] + View[id="A8CCDDC8-F139-433E-8BDC-3A399B57065C--1794323455653"] > View > Image[clickable=false][visibleToUser=true]', //261108，U惠湖北 ，三顺烤肉弹窗，布局略有变化
            '@Image[clickable=true][visibleToUser=true] <<n View + View[id="1CEC4277-380E-42E3-BA36-C07721DB1887--1788439106611"]',
            'Image[clickable=true][visibleToUser=true] < View < View + View > View > @Image[visibleToUser=true]', //261111，测试改成通用
          ],
        },
      ],
    },
    {
      key: 21,
      name: '小程序，幸运扭蛋机，0次抽奖机会，返回',
      desc: '260913',
      rules: [
        {
          resetMatch: 'match',
          actionDelay: 3000,
          actionCd: 2000,
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          anyMatches: [
            'View > View > View > Button[text="剩余 0次 抽奖机会"][clickable=true][visibleToUser=true]',
          ],
          action: 'back',
        },
      ],
    },
    {
      key: 22,
      name: '小程序，弹窗，签到，去抽奖',
      desc: '261219',
      rules: [
        {
          actionDelay: 500,
          forcedTime: 6000,
          resetMatch: 'match',
          activityIds: [
            'com.unionpay.liteapp.app.UPLiteAppActivity0',
            'com.unionpay.liteapp.app.UPLiteAppActivity1',
            'com.unionpay.liteapp.app.UPLiteAppActivity2',
            'com.unionpay.liteapp.app.UPLiteAppActivity3',
            'com.unionpay.liteapp.app.UPLiteAppActivity4',
          ],
          excludeMatches: [
            'LinearLayout > TextView[vid="tv_dialog_info"][text*="开启定位服务"] + LinearLayout > @TextView[vid="btn_cancel"][clickable=true][visibleToUser=true][text*="取消" || text="取 消"] + TextView[vid="btn_ok"]',
          ],
          matches: [
            'View > Image + View > @Button[text="去抽奖"][clickable=true][visibleToUser=true] + TextView[visibleToUser=true]', //261211，弹窗，去抽奖，
            'View > View > @Button[text="去抽奖"][clickable=true][visibleToUser=true] + TextView[visibleToUser=true]', //261114，弹窗，签到，去抽奖，最后一个是X掉
            //'View > View > @Button[text="去抽奖"][clickable=true][visibleToUser=true] + TextView',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '无界卡每月一次星巴克，去领取',
      desc: '260131',
      rules: [
        {
          matches: [
            '@[id="wjGetGuestBoxBonusRightGroup06FromCreditCardPage"][text="去领取"] + [text^="用户每月可领一次"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.unionpay.cordova.UPActivityCordovaWeb'],
        },
      ],
    },
    {
      key: 24,
      name: '加载失败，刷新',
      desc: '260813',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          fastQuery: true,
          activityIds: 'com.unionpay.activity.UPActivityAppletCheck',
          matches:
            'LinearLayout > ImageView[vid="img_fail_load"] + TextView[vid="tv_fail_load"] + TextView[text="刷新"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
