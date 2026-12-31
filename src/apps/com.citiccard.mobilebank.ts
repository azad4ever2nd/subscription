import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.citiccard.mobilebank',
  name: '动卡空间',
  groups: [
    {
      key: 1,
      name: '弹窗，分期',
      desc: '261011，添加 小组件弹窗',
      rules: [
        {
          matchDelay: 1000,
          forcedTime: 3000,
          fastQuery: true,
          resetMatch: 'match',
          anyMatches: [
            '[vid="dialog"] + [vid="cancelArea"]',
            'TextView[text*="添加小组件"][vid="tv_message"] < LinearLayout +n LinearLayout > @Button[text="暂不添加"][vid="btn_cancel"][clickable=true][visibleToUser=true] +2 Button[text="添加小组件"][vid="btn_confirm"]',
          ],
          activityIds: 'com.citiccard.mobilebank.web.applet.NewAppletActivity',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，开启消息通知1，X掉',
      desc: '260721',
      rules: [
        {
          matchDelay: 1000,
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.applet.NewAppletActivity',
          matches:
            'ViewGroup > ImageView[vid="ivNotificationBg"] +n ImageView[clickable=true][visibleToUser=true][vid="ivClose"]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，开启消息通知2，X掉',
      desc: '260406',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches: '[vid="btOpenNotification"] + [vid="ivClose"]',
        },
      ],
    },
    {
      key: 4,
      name: '跳至第三方易百信息技术，知道了',
      desc: '260417',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches:
            '[vid="tv_title"][text="服务提示"] +n * [vid="btn_confirm"][text="我知道了"]',
        },
      ],
    },
    {
      key: 5,
      name: '笔笔返开始，5元',
      desc: '260706，clickable=false，+ [text!="100%"]',
      rules: [
        {
          actionCd: 0,
          order: -2,
          action: 'clickCenter',
          resetMatch: 'match',
          anyMatches: [
            'TextView[text="当前剩余领取次数 1"] + View > View > View > View > View > View > TextView[text="5 元"] + TextView[clickable=false][visibleToUser=true][text="立即领取"]',
            '[text="当前剩余领取次数 1"] + * TextView[text="5 元"] + TextView[text="立即领取"]',
          ],
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
        },
      ],
    },
    {
      key: 6,
      name: '笔笔返开始，2元',
      desc: '260706， clickable=false，+ [text!="100%"]',
      rules: [
        {
          actionCd: 0,
          resetMatch: 'match',
          order: -1,
          action: 'clickCenter',
          anyMatches: [
            'TextView[text="当前剩余领取次数 1"] + View > View > View > View > View > View > TextView[text="2 元"] + TextView[clickable=false][visibleToUser=true][text="立即领取"]',
            '[text="当前剩余领取次数 1"] + * TextView[text="2 元"] + TextView[text="立即领取"]',
          ],
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
        },
      ],
    },
    {
      key: 7,
      name: '笔笔返开始，1.5元',
      desc: '260706，clickable=false， + [text!="100%"]',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          action: 'clickCenter',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          anyMatches: [
            'TextView[text="当前剩余领取次数 1"] + View > View > View > View > View > View > TextView[text="1.5 元"] + TextView[clickable=false][visibleToUser=true][text="立即领取"]',
            '[text="当前剩余领取次数 1"] + * TextView[text="1.5 元"] + TextView[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，笔笔返未到时间，我知道了',
      desc: '261226',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            'View > View > TextView[text="礼品未到领取时间！"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]', //261226，弹窗，礼品未到领取时间！，我知道了
            'TextView[text="礼品未到领取时间！"] + TextView[text="我知道了"]',
          ],
          activityIds: ['com.citiccard.mobilebank.web.webpage.CommonWebPage'],
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，笔笔返额外奖励弹窗',
      desc: '261231',
      rules: [
        {
          excludeMatches: [
            'TextView[text="活动细则"] < View +2 @View[clickable=true][visibleToUser=true] >  Image[text="u+10W+quXxu5mKQe9j8msoSIIVyQoAAAAABJRU5ErkJggg=="]', //261225，弹窗，活动细则
          ],
          matches: [
            'View > View  > TextView[text="本场礼品领取时间已结束！"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]', //261225，弹窗，本场礼品领取时间已结束！，我知道了
            'TextView[text="去参与笔笔返活动"] <n View + View > Image[text="u+10W+quXxu5mKQe9j8msoSIIVyQoAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]', //261225，弹窗，暂无资格
            '[text="中信银行信用卡"] [text="u+10W+quXxu5mKQe9j8msoSIIVyQoAAAAABJRU5ErkJggg=="][visibleToUser=true]',
            'View > TextView[text="恭喜您获得奖励金"] +n TextView[text="查看奖品"] + Image[text="u+10W+quXxu5mKQe9j8msoSIIVyQoAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]', //261231，弹窗，恭喜您获得奖励金，X掉
          ],
          resetMatch: 'match',
          activityIds: ['com.citiccard.mobilebank.web.webpage.CommonWebPage'],
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，不在抢兑时间，我知道了',
      desc: '260905',
      rules: [
        {
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches:
            'View > TextView[text="当前不在抢兑时间内"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 11,
      name: '9分享兑，去兑换',
      desc: '261004，慎用',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: '.web.webpage.CommonWebPage',
          matches:
            'View > View > TextView[text="价格: 1个权益+9个积分"] + TextView[text="去兑换"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，365权益兑换还没开始，我知道了',
      desc: '260704',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches:
            'View > View > TextView[text="温馨提醒"] + TextView[text="权益兑换暂未开始！"] + View > TextView[clickable=false][visibleToUser=true][text="我知道了"]',
        },
      ],
    },
    {
      key: 13,
      name: '9分享兑，去下单',
      desc: '261004',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: '.web.webpage.CommonWebPage',
          matches:
            'WebView[text="订单兑换"] > View > View > View > TextView[text="去下单"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 14,
      name: '9分享兑，立即支付',
      desc: '261004',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: '.web.webpage.CommonWebPage',
          matches:
            'WebView[text="收银台"] > View > TextView[text="1权益+9积分"] +n View[clickable=true][visibleToUser=true] > @View[clickable=true][visibleToUser=true] > TextView[text="立即支付"]',
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，推荐有礼，X掉',
      desc: '260928',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          anyMatches: [
            'View > View > Image[text="1787731085779jlbPK"] + TextView[clickable=true][visibleToUser=true]',
            'View > View > Image[text="202609221819185328"] + TextView[clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，支付完成后',
      desc: '251208',
      rules: [
        {
          matches: ['[text="202512041727537784"] + View'],
          resetMatch: 'match',
          activityIds: ['com.citiccard.mobilebank.web.webpage.CommonWebPage'],
        },
      ],
    },
    {
      key: 17,
      name: '系统检测到VPN，继续使用',
      desc: '260704',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'click',
          activityIds:
            'com.citiccard.mobilebank.newconfig.appconstruct.TabsAppHomeActivity',
          matches:
            'TextView[text*="VPN"] < LinearLayout +2 LinearLayout > Button[vid="btn_confirm"][clickable=true][visibleToUser=true][text="继续使用"]',
        },
      ],
    },
    {
      key: 18,
      name: '绿色能量',
      desc: '260922,添加自助还款，电子账单，运动和支付',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          anyMatches: [
            'ListView > View > @Image[clickable=false][visibleToUser=true][text="VK8fr6+sLwGnB552X3pvyv71EBhCUCcrVq1euHOf09gevPFGYnvp1uJmTJr399ksvPdXrcL8DlWgBfyVLJ3IAAAAASUVORK5CYII="] + TextView[text^="绿色"]',
            'ListView > @View[clickable=true][visibleToUser=true] > Image[clickable=false][visibleToUser=true][text="0OtyvnGzoNS+5EoIAAAAASUVORK5CYII="] +n TextView[text$="电子账单" || text="动卡空间自助还款"]',
          ],
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，幸运草清零提醒',
      desc: '260616',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches:
            'View > @TextView - View > Image[text="4656869f9eb3431d87476a3e387ca50b"]',
        },
      ],
    },
    {
      key: 20,
      name: '弹窗，绿色能量，X掉',
      desc: '260305',
      rules: [
        {
          anyMatches: [
            'View > @TextView[text=""][clickable=true][visibleToUser=true] - View > Image[text="9a740cc03229465f9a9e52b824219781"]', //261226，弹窗，立即使用，X掉
            '[text="4510f582e365476090afa7c73685b7ba"] < * + TextView[clickable=true]',
          ],
          resetMatch: 'match',
          activityIds: ['com.citiccard.mobilebank.web.webpage.CommonWebPage'],
        },
      ],
    },

    {
      key: 21,
      name: '合成三叶草',
      desc: '260916,增加三叶草不足，三叶草清零抽奖提示',
      rules: [
        {
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 1500, //261122，延长
          anyMatches: [
            'TextView[text*="三叶草不足"]  < View <n View + Image[text="wN856FOtsI2bwAAAABJRU5ErkJggg=="][clickable=false][visibleToUser=true]',
            'TextView[text*="三叶草不足"]  < View <n View + Image[text="wN856FOtsI2bwAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
            'View > View > View > TextView[text="恭喜你"] +3 Button[clickable=true][visibleToUser=true][text="开心收下"]',
            '[text="恭喜你"] +3 [text="开心收下"]',
            '* - * > [text="9b4b1bdec2d54f369d23adfb8099d075"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '用户登陆，同意协议',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionMaximum: 1,
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches:
            'WebView[text="用户登录"] > View > @View[clickable=true][visibleToUser=true] > TextView[text="我已阅读上述内容并同意"] + TextView[text="《用户信息授权协议》"]',
        },
      ],
    },
    {
      key: 23,
      name: '易百信息技术申请获取，授权并登录',
      desc: '260417',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citiccard.mobilebank.web.webpage.CommonWebPage',
          matches: '[text^="易百信息技术"] +n [text="授权并登录"]',
        },
      ],
    },
    {
      key: 24,
      name: '首页弹窗广告',
      desc: '260808，延长等待时间，取消matchTime，添加分期弹窗',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 2000,
          forcedTime: 4000,
          fastQuery: true,
          activityIds:
            'com.citiccard.mobilebank.newconfig.appconstruct.TabsAppHomeActivity',
          anyMatches: [
            'FrameLayout > RelativeLayout > ImageView[vid="dialog"] + ImageView[vid="cancelArea"][clickable=true][visibleToUser=true]',
            '[vid="dialog"] + [vid="cancelArea"]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '弹窗，更新，X掉',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds: '.newconfig.appconstruct.TabsAppHomeActivity',
          matches:
            'RelativeLayout > LinearLayout[vid="ll_app_upgrade_content"] + ImageView[vid="iv_close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
