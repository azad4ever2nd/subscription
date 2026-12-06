import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.cgbchina.xpt',
  name: '广发银行',
  groups: [
    {
      key: 1,
      name: '带不再提示的弹窗，X掉',
      desc: '261206',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 5000,
          matchDelay: 1200, //原来1500
          actionCd: 3000,
          activityIds:
            'com.cgb.mobilebank.sit.launcher.module.main.activity.IndexActivity',
          anyMatches: [
            'View > View > View + @ImageView[clickable=true][visibleToUser=true] + ImageView[clickable=true][visibleToUser=true] + ImageView[desc=" 不再提示"]', //261204，弹窗，广告，不再提示，X掉
            'View > @ImageView[clickable=true][visibleToUser=true] + ImageView + ImageView[desc*="不再提示"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '发现新版本，稍后再说',
      desc: '261026，添加 弹窗 退出',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds:
            'com.cgb.mobilebank.sit.launcher.module.main.activity.IndexActivity',
          anyMatches: [
            'TextView[text*="新版本"] <n LinearLayout +n LinearLayout > TextView[vid="tv_left"][text="稍后再说" || text="暂不更新"][clickable=true][visibleToUser=true]',
            'TextView[text="您确定要退出手机银行吗？"] < LinearLayout +2 LinearLayout > TextView[text="取消"][vid="tv_left"] + View + TextView[text="确定"][vid="tv_right"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '广告,弹窗',
      desc: '260417，添加 IDS',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: [
            'com.cgb.mobilebank.sit.launcher.module.main.activity.IndexActivity',
            'com.alipay.mobile.nebulacore.ui.H5Activity',
          ],
          anyMatches: '@[vid="ad_table_close"] + [vid="ad_table_view_base"]',
        },
      ],
    },
    {
      key: 4,
      name: '手机银行天天领福利，抽奖弹窗',
      desc: '261206，添加 广告弹窗',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > View > View + @ImageView[clickable=true][visibleToUser=true] + ImageView[clickable=true][visibleToUser=true] + ImageView[desc=" 不再提示"]', //261206，弹窗，广告，不再提示，X掉
            'WebView[text="手机银行天天领福利"] > View > View > Image + View + @Image[clickable=true][visibleToUser=true] + Image[text="prizeDialogBtn.13fe7a56"] + View',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '天天领福利，签到',
      desc: '261002"',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches:
            'View[text="0"] < View < View - View > @Image[clickable=true][visibleToUser=true] + View',
        },
      ],
    },
    {
      key: 6,
      name: '签到页面，去抽奖',
      desc: '260906',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View[text="1"] < View < View - View > View[text="提醒我签到"] +3 Image[clickable=true][visibleToUser=true]',
            'View[text="1"] < View < View +(6,10) View > View > Image[clickable=true][visibleToUser=true][text="20260629113116910808676207755"]',
            'View[text="1"] < View < View - View > @Image[clickable=true][visibleToUser=true][text.length=0] + View[text^="已连续签到"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '恭喜您完成任务，去领奖',
      desc: '260702',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches:
            'View > View > View[text="恭喜您完成任务"] + Button[clickable=true][visibleToUser=true][text="去领奖"]',
        },
      ],
    },
    {
      key: 8,
      name: '幸运大抽奖，还有次数，8积分抽',
      desc: '260710',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches:
            'View[text="1"] < View < View - View > View > View[id="luckDraw"] + @View[clickable=true][visibleToUser=true] > Image[text.length=0]',
        },
      ],
    },
    {
      key: 9,
      name: '抽奖提示，确认',
      desc: '260710',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches:
            'Dialog > View[text="温馨提示"] + View[text^="抽奖一次消耗您的8积分"] + View > Button[clickable=true][visibleToUser=true][text="确认 "]',
        },
      ],
    },
    {
      key: 10,
      name: '手机银行天天领福利，未中奖，知道了',
      desc: '260703，添加开盲盒',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > Image + Image[text="noPrizeDialogBtn.e21b1317"][clickable=true]',
            'View > Image + Image[text="prizeDialogBtn.cf846fd8"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，影音娱乐充值弹窗，确定',
      desc: '261026，添加 三方服务商提供',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            '[vid="tv_title"] +n [vid="tip"][text^="广发银行不承担影娱充值产品"] + * > [vid="tv_right"][text="确定"]',
            'LinearLayout > TextView[text="温馨提示"] +n LinearLayout > TextView[text="取消"] + View + TextView[text="确认"][vid="tv_right"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },

    {
      key: 12,
      name: '理财，一键输入',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > @View[text="一键输入"][clickable=true][visibleToUser=true] - View > View > EditText[text.length=0] + View[text="0/34"]',
        },
      ],
    },
    {
      key: 13,
      name: '理财，自主购买',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView > View > @Button[text="自主购买"][clickable=true][visibleToUser=true] - View > View > View > View > EditText[text.length>0]',
        },
      ],
    },
    {
      key: 14,
      name: '理财，本人已阅读并同意',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > @CheckBox[checked=false][clickable=true][visibleToUser=true] + View > View[text="本人已阅读并同意"]',
        },
      ],
    },
    {
      key: 15,
      name: '理财，本人已阅读并同意，转入',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > @Button[text="同意协议并转入"][clickable=true][visibleToUser=true] -n View > CheckBox[checked=true][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 16,
      name: '智能金转出，同意协议并转出',
      desc: '260928',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches:
            'WebView > View > View > View > View > @Button[text="坚持赎回"][clickable=true][visibleToUser=true] + * + Button[text="取消赎回"]',
          matches:
            'WebView > View > Button[text="同意协议并转出"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，智能金转出，同意协议并转出转出，坚持赎回',
      desc: '260928',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView > View > View > View > View > @Button[text="坚持赎回"][clickable=true][visibleToUser=true] + * + Button[text="取消赎回"]',
        },
      ],
    },

    {
      key: 18,
      name: '弹窗，温馨提示，验证',
      desc: '261025',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.cgb.mobilebank.android.login.module.login.activity.LoginActivityV2',
          matches:
            'LinearLayout > TextView[vid="tv_left"][text="取消"] + View + TextView[vid="tv_right"][text="验证"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 19,
      name: '人脸识别场景，我已阅读并同意',
      desc: '261002',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView > View[text="您将进入人脸识别场景"] +n @View[clickable=true][visibleToUser=true] > CheckBox[checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 20,
      name: '同意并发起人脸识别',
      desc: '261002',
      rules: [
        {
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          actionMaximum: 1,
          resetMatch: 'match',
          actionCd: 5000,
          matches:
            'WebView > @Button[text="同意并发起人脸识别"][clickable=true][visibleToUser=true] + Button[text="拒绝"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 21,
      name: '秒杀，第一步，立即抢购',
      desc: '261004',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 2000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches:
            'View > Button[text="立即抢购"][clickable=true][visibleToUser=true]',
          matches:
            'View[text="￥1.00"] + View[text^="￥"] +n View > View[text="立即抢购"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 22,
      name: '秒杀，第二步，立即抢购',
      desc: '261004',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 2000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View[text="￥1.00"] + View[text^="库存"] +n View > Button[text="立即抢购"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 23,
      name: '秒杀，第三步，下一步',
      desc: '261004',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 2000,
          actionCd: 6000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView[text="确认订单"] > View Button[text="下一步"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 24,
      name: '弹窗，恭喜中奖了，取消',
      desc: '261004',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View[text="恭喜您中奖了"] < View +n View > @View[text="取消"][clickable=true][visibleToUser=true] + View[text="去使用"]',
        },
      ],
    },
    {
      key: 25,
      name: '浏览产品，去完成',
      desc: '261102',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View[text^="浏览" && text$="产品"] +(2,4) View > View[text="去完成"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 26,
      name: '浮动窗，打开通知开关，关闭',
      desc: '261018',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View > View[text="打开通知开关"] +n Button[text="关闭"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 27,
      name: '微信立减金领取，去领取',
      desc: '261127',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionDelay: 3000, //261127，延时动作，
          actionCd: 3000, //261127，延长冷却时间
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View[text="广发银行微信立减金"] + View + View[text="去领取"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 28,
      name: '弹窗，隐私政策更新提示，同意',
      desc: '260904',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.cgb.mobilebank.android.login.module.login.activity.LoginActivityV2',
          anyMatches:
            'LinearLayout > TextView[text="不同意"] +n TextView[text="同意并继续"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
