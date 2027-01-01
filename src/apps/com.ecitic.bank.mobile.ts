import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ecitic.bank.mobile',
  name: '中信银行',
  groups: [
    {
      key: 1,
      name: '开启消息通知',
      desc: '260830，',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds: 'com.ecitic.bank.mobile.ui.MainActivity',
          anyMatches: [
            'LinearLayout > @Button[vid="alert_cancel"][text="取消"][clickable=true][visibleToUser=true] + Button[vid="alert_confirm"][text="立即开启"]',
            'TextView[text="开启消息通知"] < FrameLayout +n LinearLayout > Button[vid="alert_cancel"][text="取消"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '新版签到，点击Image后 跳转到 会员签到 页面',
      desc: '261128',
      rules: [
        {
          resetMatch: 'app',
          actionMaximum: 1,
          activityIds: '.ui.MainActivity',
          matches:
            'View > Image + View[childCount=2] > TextView[text="会员专属活动"] + Image[clickable=true][visibleToUser=true]', //261128，布局有变，要从这跳到签到页面点击 立即签到
        },
      ],
    },
    {
      key: 3,
      name: '会员签到，立即签到',
      desc: '261128',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [2],
          actionCd: 3000,
          activityIds: '.ui.webview.CordovaExternalWebViewActivity',
          matches:
            'View > View > TextView + Button[text="立即签到"][index=parent.childCount.minus(1)][clickable=true][visibleToUser=true]', //261128，会员签到，点击签到
        },
      ],
    },
    {
      key: 4,
      name: '老版签到',
      desc: '暂时禁用，等恢复布局再修改，260730，签到改版，[text="会员签到"] [text="立即签到"]',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 2,
          action: 'clickCenter',
          activityIds: 'com.ecitic.bank.mobile.ui.MainActivity',
          anyMatches: [
            'View > View > View > View > View > View > Button[text="立即签到"][clickable=true][visibleToUser=true]',
            //'View > TextView[text="会员专属活动1"] + View >10 Button[text="立即签到1"][clickable=true][visibleToUser=true]',
            //'View > View > TextView[text="会员专属活动1"] + Image',
            //'[text="去签到，按钮1"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗2',
      desc: '260831',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 2000,
          activityIds: 'com.ecitic.bank.mobile.ui.MainActivity',
          matches:
            'RelativeLayout > RelativeLayout[vid="id_cordova_view"] + ImageView[clickable=true][visibleToUser=true][vid="close_product_send"]',
        },
      ],
    },
    {
      key: 6,
      name: '浏览任务完成，点击返回',
      desc: '260522',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: [
            'com.ecitic.bank.mobile.ui.MainActivity',
            'com.ecitic.bank.mobile.ui.webview.CordovaWebViewActivity',
          ],
          matches: '[text="任务已完成点击查看奖励"]',
        },
      ],
    },
    {
      key: 7,
      name: '财富周游记，',
      desc: '251210，抽奖完成',
      rules: [
        {
          anyMatches: [
            '[text="1765279045133733545"] + Image',
            '[text="恭喜中奖"] + [text="确定"]',
          ],
          resetMatch: 'match',
          activityIds: [
            'com.ecitic.bank.mobile.ui.webview.CordovaWebViewActivity',
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '新版签到',
      desc: '260503，D',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 3,
          activityIds:
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          matches: '[text="立即签到"]',
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，活动公告，我知道了',
      desc: '261201，添加 返回，抽奖公告',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          anyMatches: [
            'View > View > TextView[text="可前往【我的奖品】查看"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261201，弹窗，能量抽奖，确定
            'View > @Button[clickable=true][text="我知道了"] - View > TextView[text.length=1][clickable=false]',
            'View > View + Button[clickable=true][visibleToUser=true][text="我知道了"]',
            'View[id="activity-close-dialog"] > View > TextView[text="返回" || text="返 回"][clickable=true][visibleToUser=true]', //261125，弹窗，非受邀客户，返回，View > TextView[text="抱歉，您不是本次活动的受邀客户(MKSN500)"]
          ],
        },
      ],
    },
    {
      key: 10,
      name: '恭喜中奖，确定',
      desc: '260806，添加领取成功',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          anyMatches: [
            'View > View > View > TextView[text="领取成功"] +n Button[clickable=true][visibleToUser=true][text="确定"]',
            'View > TextView[text="恭喜中奖"] +n Button[clickable=true][visibleToUser=true][text="确定"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '红会员一万达标抢券',
      desc: '260917，限1次',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          actionMaximum: 1,
          action: 'clickCenter',
          activityIds:
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          matches:
            'TextView[text="您还剩1次兑换机会"] < View +n View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '红会员一万达标抢券2',
      desc: '260917，不限',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          action: 'clickCenter',
          activityIds:
            'com.ecitic.bank.mobile.ui.webview.CordovaExternalWebViewActivity',
          matches:
            'TextView[text="您还剩1次兑换机会"] < View +n View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 13,
      name: '抽奖，弹窗',
      desc: '261118',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            //'Dialog > View > View > Image[text="close"]',//261118，弹窗，抽奖结果，X掉
            'Dialog > View > View > @View[clickable=true][visibleToUser=true] > Image[text="queRenBtn"]', //261118，弹窗，抽奖结果，开心收下
          ],
          activityIds: ['com.citic.jk.activity.H5ContainerAty'],
        },
      ],
    },
    {
      key: 14,
      name: '财富，签到享好礼，立即签到',
      desc: '261206',
      rules: [
        {
          resetMatch: 'app',
          actionMaximum: 2,
          activityIds: 'com.citic.jk.activity.H5ContainerAty',
          anyMatches: [
            'View[id="DailyCheckIn"] > View > View > View[childCount=1] - @View[childCount=2][clickable=true][visibleToUser=true] > TextView[text.length=0][clickable=false][visibleToUser=true]', //261202，签到是一行第一个的情况，属性有变
            'View[id="DailyCheckIn"] > View > View > View[childCount=1] - View[childCount=2] > TextView[text.length=0][clickable=false][visibleToUser=true]',
            'View[id="DailyCheckIn"] > View > View > View[childCount=2][index=parent.childCount.minus(1)] > TextView[text.length=0][clickable=false][visibleToUser=true]', //261122，签到是最后一个的情况
          ],
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，签到成功，X掉',
      desc: '261207',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citic.jk.activity.H5ContainerAty',
          excludeMatches: [
            'Dialog > View > View > View > Image[text="ZXJKZXRR_3ee1d125-8a9a-4d4b-9b96-53c9b28a44ab_1793668789780"][clickable=true][visibleToUser=true]', //261207，排除 开心收下
            'Dialog > View > Image[text="ZXJKZXRR_4ca0b3ca-5725-45f5-a917-c02982304a24_1789379125947"]', //261126，排除 弹窗，补签卡，
          ],
          matches:
            'Dialog > View > @Image[text="RAszQptmiCmRvNJiA+QAIrgwxo14tFrwANgrygYQnQ7jXvU6OcQFqhpSBJlrsk2wKaRJSJVwHnPRamaZ8x4zrUBOKNyR8h0Ahyh5Y7POAF2VO6IW58AR2i54zP+A6T5HMvkIOb9AAAAAElFTkSuQmCC"][clickable=true][visibleToUser=true] + Image',
        },
      ],
    },
    {
      key: 16,
      name: '财富，做任务',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 19000,
          forcedTime: 3000,
          activityIds: 'com.citic.jk.activity.H5ContainerAty',
          matches:
            'TextView[text^="+" && text$="分"] - TextView < View + TextView[text="去观看" || text="去阅读" || text="去了解" || text="去浏览"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，已完成，返回',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          activityIds: 'com.citic.jk.activity.H5ContainerAty',
          matches:
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="已完成"] + TextView[text="返回"]',
        },
      ],
    },
    {
      key: 18,
      name: '弹窗，谢谢参与，我知道了',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.citic.jk.activity.H5ContainerAty',
          matches:
            'Image[text="popupBgN"] < View + View > @View[clickable=true][visibleToUser=true] > Image[text="zdlBtn"]',
        },
      ],
    },
  ],
});
