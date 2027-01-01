import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.icbc',
  name: '中国工商银行',
  groups: [
    {
      key: 1,
      name: '广告弹窗',
      desc: '261206',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.icbc.activity.main.MainActivity'],
          anyMatches: [
            'LinearLayout > @CheckBox[text="3个月内不再提示"][vid="remember_checkbox"][checked=false][visibleToUser=true][clickable=true] + ImageView[vid="iv_close"][visibleToUser=true][clickable=true]', //261206，弹窗，更新提示，勾选 3个月内不再提示
            'LinearLayout > CheckBox[text="3个月内不再提示"][vid="remember_checkbox"][checked=true][visibleToUser=true][clickable=true] + ImageView[vid="iv_close"][visibleToUser=true][clickable=true]', //261206，弹窗，更新提示，勾选 3个月内不再提示 后，X掉
            '[vid="dialog"] + [vid="img_close"][desc="关闭"]',
            '[vid="close_iv"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '工行消费季立减金，领取',
      desc: '251211，一个是标题，一个是按钮',
      rules: [
        {
          anyMatches: [
            '[text="工享湖北消费季"] +n [text="领取"]',
            '[text="工享湖北消费季"] +n * >n [text="领取"]',
          ],
          actionCd: 0,
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 3,
      name: '周一，江城礼遇四选一',
      desc: '260706，新布局',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          actionMaximum: 300,
          action: 'clickCenter',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
          anyMatches: [
            'View > TextView[text*="优惠券"] +n Button[clickable=true][visibleToUser=true][text="立即领取"]',
            '[text="详情"] + * + [text$="元优惠券"] + Button[text*="立即领取"]',
            '[id="app"] > [id="viewWrapper"] >n [text=" 立即领取"]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '周一，江城礼遇四选一，刷新重试',
      desc: '260720，最大次数，刷新重试',
      rules: [
        {
          resetMatch: 'match',
          actionCdKey: 2,
          action: 'clickCenter',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
          anyMatches: [
            'View > TextView[text*="最大参与次数" || text*="活动太火爆" || text$="请稍后再试"] + Button[clickable=true][visibleToUser=true][text="我知道了"]',
            '[text*="活动太火爆，请稍后再试"] + [text="我知道了"]',
            '[text="刷新重试"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '周一，江城礼遇四选一，抢完，返回 或 重试',
      desc: '260807，',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionMaximum: 3,
          activityIds: 'com.icbc.activity.web.ICBCWebView',
          anyMatches: [
            'WebView > View > TextView[text="商品已抢完"] + Button[clickable=true][visibleToUser=true][text="我知道了"]',
            '[text="商品已抢完"] + [text="我知道了"]',
            '[text="商品已领完"]',
            '[text="已领完"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '工行开盲盒，抽奖',
      desc: '260706，点第二个，(@[id="lotteryIconFile"] + * > [text^="剩余次数："][text!*="0次"]) || ',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            '@TextView[clickable=false][visibleToUser=true] <2 View < View + View > TextView[text="拆盲盒剩余次数：1次"]',
            '@*[parent.childCount=3] <<n * + * > [text="拆盲盒剩余次数：1次"]',
          ],
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 7,
      name: '盲盒来早了',
      desc: '261013，添加 当前活动火爆请稍后重试',
      rules: [
        {
          action: 'back',
          anyMatches: [
            'WebView > TextView[text="当前活动火爆请稍后重试"]',
            'TextView[text*="当前活动火爆请稍后重试"]',
            'View[desc*="当前活动火爆请稍后重试"]',
            '[text^="活动未开始"] + [text="确定"]',
            '[text*="当前活动火爆请稍后重试"]',
            '[desc*="当前活动火爆请稍后重试"]',
          ],
          actionCd: 700,
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 8,
      name: '盲盒抽完了',
      desc: '260706',
      rules: [
        {
          action: 'back',
          anyMatches: [
            '[text^="来的太晚啦"] + [text="知道了"]',
            'View > View > View > View > TextView[text="拆盲盒剩余次数：0次1"]',
          ],
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 9,
      name: '各种中奖',
      desc: '270101，添加 勾选，添加未中奖，数字藏品中奖',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
          anyMatches: [
            'View > View > TextView[text="奖励派送中，稍后送达～"] + TextView[text="开心收下按钮点击两次关闭弹框"][clickable=true][visibleToUser=true]',
            'View > View > @Button[clickable=true][text="关闭"] + TextView[text="恭喜获得"]',
            'View > @Button[text="关闭"][visibleToUser=true] - View > Button[text="去许愿"]', //270101，弹窗，助力成功，去许愿，X掉
            'TextView[text="差一点就中奖了"] < View + View > Image[text="关闭"][clickable=true][clickable=true]', //270101，差一点就中奖了，X掉
            'TextView[text^="不要灰心" || text="差一点就中奖了"] <n View + View > Image[text="关闭按钮"][clickable=false]',
            'Dialog > TextView[text*="日前领取" || text$="过期未领将失效"] + Button[text="立即领取"]',
            'Dialog[id="giftModel"] > TextView[text="去兑好物"] + TextView[text="开心收下"][clickable=true][visibleToUser=true] + TextView[text=""]', //261207，弹窗，中奖，去兑好物，开心收下
            'Dialog[id="cardGiftModel"] > Image[text="开心收下"][clickable=true][visibleToUser=true]', //261107，北京好物，数字卡片
            'Dialog[id="giftModel"] > View > View > TextView[text="恭喜中奖啦"] + Image[text="关闭"][clickable=true][visibleToUser=true]', //270101，弹窗，恭喜中奖啦，X掉
            'Dialog[id="giftModel"] > View > View > TextView[text="恭喜您中奖啦！"] + Image[text="关闭"][clickable=true][visibleToUser=true]', //261207，弹窗，中奖，去兑好物，开心收下，X掉
            'Dialog > View > Button[text="完成"]',
            '[text="微信立减金" || text="支付宝红包"] + [text="立即领取"] + [text="关闭"]',
            'Dialog > View > View > TextView[text="很遗憾，未中奖"] + Image[text="关闭"][clickable=true][visibleToUser=true]',
            '[text="恭喜中奖了"] <<n * + * > [text="关闭"]',
            '[text="恭喜您中奖！"] + [text="关闭"]',
            '[text^="奖品已发放至"] < * + [text="确认"]',
            '[text="去兑好物"] + [text="开心收下"]',
            'WebView > CheckBox[checked=false][visibleToUser=true][clickable=true]',
            '[text="很遗憾，未中奖"] + [text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '恭喜获得，领取',
      desc: '251219,clickCenter',
      rules: [
        {
          action: 'clickCenter',
          matches: ['[text="关闭"] + [text^="恭喜获得"] +n @[text="领取"]'],
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 11,
      name: '江城每日签到',
      desc: 'D',
      rules: [
        {
          matches: ['@[text="立即签到"] + [text="兑换记录"]'],
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 12,
      name: '江城每日签到成功',
      desc: 'D',
      rules: [
        {
          action: 'back',
          matches: ['[text^="签到成功"] + [text*="我知道了"]'],
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，X掉',
      desc: '261201，添加 勾选， 我知道了',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > TextView[text="去许愿"]', //261201，弹窗，助力成功，去许愿
            'View > Image +n @TextView - View > TextView[text="去许愿"]',
            'View > CheckBox[text*="我知道了"] + Button[text="我知道了"][clickable=true][visibleToUser=true]',
            'View > @CheckBox[text*="我知道了"][clickable=true][visibleToUser=true][checked=false]', //勾选后checked不会改变状态，忽略
            'View > CheckBox[text*="我知道了"][clickable=true][visibleToUser=true][checked=true] + Button[text="我知道了"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '浇水',
      desc: '270101，每月要变更id',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'app',
          action: 'clickCenter',
          matches:
            'View > Image[text="96107ccb175a4d8c874d5a319b2ee4903018575440"][clickable=true][visibleToUser=true]',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },

    {
      key: 15,
      name: '浇水成功',
      desc: '先禁用，要找出与去微信浇水的不同点',
      rules: [
        {
          matches: ['@Image < * - * > [text="奖励派送中，稍后送达～"]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: 'com.icbc.activity.web.ICBCWebView',
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，评价，下次再说',
      desc: '261101，fastQuery=true,clickable=true，添加 软件更新',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds: '.activity.web.ICBCWebView',
          actionCd: 700,
          anyMatches: [
            'LinearLayout > @CheckBox[text="3个月内不再提示"][checked=false][visibleToUser=true] + ImageView[vid="iv_close"][clickable=true][visibleToUser=true]', //勾选 3个月不再提示
            'LinearLayout > CheckBox[text="3个月内不再提示"][checked=true][visibleToUser=true] + ImageView[vid="iv_close"][clickable=true][visibleToUser=true]', //勾选 3个月不再提示 后，X掉
            'LinearLayout > TextView[text*="评价"] +n TextView[text="下次再说"][vid="tv_dismiss"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '前往微信浇水',
      desc: '260615',
      rules: [
        {
          actionMaximum: 2,
          preKeys: [14],
          actionCd: 30000,
          resetMatch: 'app',
          anyMatches: [
            'View > View > TextView[text="奖励派送中，稍后送达～"] + TextView[text^="前往微信再浇一次" && text$="赢更多奖励!"] + Image[clickable=true][visibleToUser=true]', //261118，弹窗，浇水成功，前往微信再多浇一次赢更多奖励，去浇水
            //'(View > TextView[text^="前往微信再浇一次"] + Image)',
            //'[text^="前往微信再浇一次"] + Image',
          ],
          activityIds: [
            'com.icbc.activity.web.ICBCWebView',
            'com.tencent.mm.plugin.base.stub.WXBizEntryActivity',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '前往微信再浇一次后，关闭',
      desc: '261118',
      rules: [
        {
          preKeys: [17],
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 7000,
          activityIds: [
            'com.icbc.activity.web.ICBCWebView',
            'com.tencent.mm.plugin.base.stub.WXBizEntryActivity',
          ],
          matches:
            '@Image[text=""][clickable=true][visibleToUser=true] < View - View > TextView[text="奖励派送中，稍后送达～"] + TextView[text^="前往微信再浇一次" && text$="赢更多奖励!"] + Image[clickable=true][visibleToUser=true]', //261118，弹窗，浇水成功，前往微信再多浇一次赢更多奖励，去浇水后，再X掉
        },
      ],
    },
    {
      key: 19,
      name: '恭喜完成任务，去看看',
      desc: '260904,整合14',
      rules: [
        {
          matches: ['@[vid="iv_task_center"] + [vid="iv_close_task_center"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.icbc.activity.specialEdition.CommonEditionActivity',
            'com.icbc.myaccountsixth.MyAccountSixthActivity',
            'com.scene.ui.WebViewActivity',
            'com.icbc.activity.web.ICBCWebView',
            'com.icbc.activity.web.ICBCWebViewToExternal',
            'com.icbc.mydetail.MyDetailMainActivity',
            '.family_assets.FamilyAssetsActivity',
          ],
        },
      ],
    },
    {
      key: 20,
      name: '场景号取关',
      desc: '',
      rules: [
        {
          matches: ['[id="android:id/title"][text="不再关注"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.scene.ui.SceneListActivity',
        },
      ],
    },
    {
      key: 21,
      name: '分享到，微信好友',
      desc: '260218',
      rules: [
        {
          matches: [
            '[vid="ebdpshr_title_tv"][text="分享到"] + * @[vid="ebdpshr_item_layout"] > [vid="ebdpshr_item_name"][text="微信好友"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.ebdp.share.ui.ShareActivity',
        },
      ],
    },
    {
      key: 22,
      name: '弹窗，开启推送通知，X掉',
      desc: '260930',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          activityIds: '.oisc.UI.mainPage.OISCMainActivity',
          matches:
            'TextView[text="开启推送通知"] < LinearLayout < LinearLayout + ImageView[vid="close_iv"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
