import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jingyao.easybike',
  name: '哈啰',
  groups: [
    {
      key: 1,
      name: '骑车抽免单弹窗，',
      desc: '261229，添加  管制公告',
      rules: [
        {
          fastQuery: true,
          order: -1,
          resetMatch: 'match',
          forcedTime: 5000,
          activityIds:
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
          anyMatches: [
            'View > View[desc="单车禁停区提醒"] +n View[desc="不接受"] + View[desc="接受"][clickable=true][visibleToUser=true]', //261229，弹窗，单车禁停区提醒，接受
            'LinearLayout > FrameLayout[vid="creativeContainer"] + ImageView[vid="actionDialogClose"][clickable=true][visibleToUser=true]',
            'View > View[desc*="管制公告"] +n View[desc="不接受"] + View[desc="接受"][clickable=true][visibleToUser=true]',
            'View > View[desc*="管制公告"] +n View[desc="我知道了"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，请授权以下权限，稍后再说1',
      desc: '260913',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds:
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',

          anyMatches: [
            'TextView[text^="位置权限已关闭"] <<n FrameLayout + ScrollView > LinearLayout > @Button[text="稍后再说"][id="android:id/button2"][clickable=true][visibleToUser=true] + Button[text="去授权"][id="android:id/button1"][clickable=true][visibleToUser=true]',
            '[vid="alertTitle"][text*="权限"] <<n * +n * [id="android:id/button2"][text="稍后再说"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '请打开定位服务',
      desc: '260616',
      rules: [
        {
          activityIds:
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
          anyMatches:
            'View > View[desc^="请打开定位服务"] +2 View[desc="取消"][clickable=true]',
          resetMatch: 'match',
          actionCd: 500,
        },
      ],
    },
    {
      key: 4,
      name: '确认开锁',
      desc: '261229',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          action: 'clickCenter',
          excludeMatches: [
            'View > View[desc="单车禁停区提醒"] +n View[desc="不接受"] + View[desc="接受"][clickable=true][visibleToUser=true]', //261229，弹窗，单车禁停区提醒，接受
            'View > View[desc*="管制公告"] +n View[desc="不接受"] + View[desc="接受"][clickable=true][visibleToUser=true]',
            'View > View[desc*="管制公告"] +n View[desc="我知道了"][clickable=true][visibleToUser=true]',
          ],
          activityIds:
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
          anyMatches: [
            'View > View[desc="确认开锁"][clickable=true][visibleToUser=true]', //261229，确认开锁，新布局
            'View > View > ImageView[desc="确认开锁"][clickable=true][visibleToUser=true]',
            '[desc="骑行卡" || desc="主题卡"] <n * +n [desc="确认开锁"]',
          ],
        },
      ],
    },

    {
      key: 5,
      name: '弹窗，我知道了',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
          anyMatches: [
            'View > View > Button[desc="我知道了"][clickable=true][visibleToUser=true]', //261210，弹窗，恭喜骑到联名车了
            //name: '碳积分要过期，去领取',
            //desc: 'D，261010',
            //'ImageView[desc="确认开锁"][clickable=true][visibleToUser=true] -n View  >  View[desc*="碳积分要过期" && desc*="去领取"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，位置权限已关闭，稍后再说',
      desc: '261224，添加 首页领取奖励 ',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.hellobike.atlas.business.portal.PortalActivity',
          anyMatches: [
            'RelativeLayout[vid="viewContainer"] > ImageView[vid="iv_extra_explain"] + ImageView[vid="iv_dismiss"][clickable=true][visibleToUser=true]', //261224，弹窗，哈罗租车
            'RelativeLayout > RelativeLayout + ImageView[vid="ivClose"][clickable=true][visibleToUser=true]', //261220，弹窗，领奖成功，X掉
            'TextView[text^="位置权限已关闭"] <<n FrameLayout + ScrollView > LinearLayout > @Button[text="稍后再说"][id="android:id/button2"][clickable=true][visibleToUser=true] + Button[text="去授权"][id="android:id/button1"][clickable=true][visibleToUser=true]',
            '[vid="alertTitle"][text*="权限"] <<n * +n * [id="android:id/button2"][text="稍后再说"]',
            '[text="单车"] - [text^="+"] - ImageView <<n * +n * >2 [text="领取"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '哈啰还不知道您在哪里',
      desc: '261026，添加 消息通知，添加 骑行任务弹窗',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 300,
          activityIds: 'com.hellobike.atlas.business.portal.PortalActivity',
          anyMatches: [
            '[vid="title_tv"][text="哈啰还不知道您在哪里"] +2 @[vid="sign_out_tv"][text="暂不开启"] + [vid="agreement_tv"][text="快速开启定位"]',
            'TextView[text="开启消息通知"] < FrameLayout +n FrameLayout > LinearLayout > Button[text="取消"][clickable=true][visibleToUser=true]',
            'LinearLayout > LinearLayout[vid="hbDialogLayout"] + View[vid="indicatorView"] + ImageView[vid="actionDialogClose"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '月卡弹窗',
      desc: '260807，添加车主福利弹窗，IDS，哈罗快送跑腿弹窗',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 5000,
          actionCd: 500,
          fastQuery: true,
          activityIds: 'com.hellobike.atlas.business.portal.PortalActivity',
          anyMatches: [
            'LinearLayout > FrameLayout[vid="creativeContainer"] + ImageView[vid="actionDialogClose"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，系统定位服务已关闭，取消',
      desc: '260928，添加matchroo测试，添加打开定位服务，,添加IDS,消息通知 com.hellobike.business.hitch.common.home.HLPHHomeActivity',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 300,
          forcedTime: 3000,
          matchRoot: false,
          activityIds: [
            'com.hellobike.atlas.business.portal.PortalActivity',
            'com.hellobike.business.hitch.common.home.HLPHHomeActivity',
          ],
          anyMatches: [
            'TextView[text^="请打开定位服务"] < FrameLayout + FrameLayout[id="com.jingyao.easybike:id/bottomContainer"] > LinearLayout > Button[text="取消"][clickable=true][visibleToUser=true]',
            'RelativeLayout > @ImageView[clickable=true][visibleToUser=true] + FrameLayout > TextView[text^="允许哈啰出行使用你的定位" || text$="定位服务"]',
            'RelativeLayout > TextView[text="开启消息通知"] + TextView[vid="ivClose"][clickable=true][visibleToUser=true][text.length=1]',
            '[text^="请打开定位服务"] <<n * +n * [text="取消"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '单单返1',
      desc: '261220',
      rules: [
        {
          resetMatch: 'match',
          //fastQuery: true,
          //resetMatch: 'app',
          //actionMaximum: 1,
          activityIds: 'com.hellobike.atlas.business.portal.PortalActivity',
          excludeMatches: [
            'RelativeLayout > RelativeLayout + ImageView[vid="ivClose"][clickable=true][visibleToUser=true]', //261220，排除 弹窗，领奖成功，X掉
          ],
          anyMatches: [
            'View > @View[text=""][childCount=3][clickable=true][visibleToUser=true] > TextView + TextView[text.length>1] + TextView[text="单单返"]', //261220，单单返，有奖励的有数字，childcount=3
            //name: '奖励金入口'
            //desc: 'D，260615',
            //'ViewGroup > ViewGroup > @ViewGroup[clickable=true] > ViewGroup > TextView[text="奖励金"]',
            //'@ViewGroup[clickable=true] [text="奖励金"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '开启消息通知，返回',
      desc: '251208',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          fastQuery: true,
          activityIds: 'com.hellobike.hitch.business.homenew.HitchHomeActivity',
          anyMatches: '[vid="tvPushTip"] + [vid="ivIcon"] + [vid="tvOpen"]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，签到1',
      desc: '261213',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          actionCd: 2500,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=true][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，签到1-matchroot',
      desc: 'D，261213，测试matchRoot',
      rules: [
        {
          resetMatch: 'match',
          matchRoot: true,
          matchDelay: 1000,
          forcedTime: 3000,
          actionCd: 2500,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=true][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '签到奖励弹窗',
      desc: '260920,fastQuery=true,clickable=true',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'RelativeLayout > RelativeLayout[vid="rlDialogContent"] + ImageView[vid="ivClose"][clickable=true][visibleToUser=true]',
            '[vid="ivTopBg"] +n [vid="ivClose"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，明日再来1，X掉',
      desc: '261224，排除知道了在上层的情况',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches: [
            //'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][visibleToUser=true]',
            //'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=false][visibleToUser=true]',
          ],
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"][visibleToUser=true]', //261224，弹窗，明日再来，新布局
            'TextView[text="我的奖励金"] +n View >n View > @TextView[clickable=true][visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[clickable=false][visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '奖励金页面，上方，今日签到1',
      desc: '261213，排除 签到，明日再来',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 6000,
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches: [
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'View > TextView[text="任意完成以下订单，回来领奖励金"] +n TextView[text="知道了"][clickable=true][visibleToUser=true]', //261213，弹窗，知道了，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][visibleToUser=true]',
          ],
          anyMatches: [
            'View > TextView[text="我的奖励金"] +n View > View >  @View[clickable=true][visibleToUser=true] > View[childCount=2] > TextView[text="今日签到"]',
            'View > TextView[text="我的奖励金"] +n View > View >  @View[clickable=true][visibleToUser=true] > View > TextView[text="今日签到"]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，知道了1',
      desc: '261213，排除 签到 和 明日再来，clik无反应就clickCenter',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"][visibleToUser=true]', //261224，弹窗，明日再来，新布局
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View > View > TextView[text="签到"][index=parent.childCount.minus(1)][clickable=false][visibleToUser=true]',
          ],
          anyMatches: [
            'View > TextView[text="任意完成以下订单，回来领奖励金"] +n TextView[text="知道了"][clickable=true][visibleToUser=true]', //261213，弹窗，知道了，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=true][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '单单返2',
      desc: '260925，改进单单返BUG，数字TextView+单单返，图标Image+单单返，clik无反应就clickCenter',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            '@View[clickable=true] TextView + [text="单单返"][parent.childCount=2 || parent.childCount=3]',
          ],
        },
      ],
    },
    {
      key: 19,
      name: '领行完领奖励金1',
      desc: '261207，，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          matchDelay: 500,
          forcedTime: 4000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View[id="monad-return-ball"] > @View[clickable=false][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View + TextView[text.length>0] + View > TextView[text="奖励金"]', //261207，新布局，
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View + TextView[text.length>0] + View > TextView[text="奖励金"]', ////261118，新布局，
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] > TextView[text="奖励金"] - TextView - View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"]',
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View +2 View > TextView[text="奖励金"]', //261118，新布局，
          ],
        },
      ],
    },
    {
      key: 20,
      name: '新人首单，X',
      desc: '260911，添加 兑换取消',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > View > TextView[text^="兑换" || text=" 单车1.5元券"] +2 @TextView[text="再想想"][clickable=true][visibleToUser=true] + TextView[text="确认兑换"]',
            'View > @TextView[text="再想想"][clickable=true][visibleToUser=true] + TextView[text="确认兑换"]',
            '@TextView[clickable=true] + [text="新人首单，兑免费骑车"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '碳积分奖励',
      desc: '251130，添加 开心收下',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: 'Image < * - [text$="0碳积分"] < View + View > TextView',
        },
      ],
    },
    {
      key: 22,
      name: '秒杀月卡付款',
      desc: 'D，251123',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: '[vid="paySubmitTv"][text="立即支付¥0.01"]',
        },
      ],
    },
    {
      key: 23,
      name: '秒杀价月卡',
      desc: 'D，251213，增加价格变化，0.01,0.99,1.99,7天无限次卡',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
            'com.alipay.mobile.nebulacore.ui.H5Activity',
          ],
          anyMatches: [
            'View > View > TextView[text="单车7天不限次卡"] + TextView[text="秒杀价"] + TextView[text!="￥0.1"] +n TextView[text^="仅剩"] + Image[text="quality,q_80"][visibleToUser=true]', //261230，秒杀
            '[text="单车30天不限次卡" || text="单车7天不限次卡"] + [text="秒杀价"] + [text="￥0.01" || text="￥1.99" || text="￥0.99"] +n [text^="仅剩"] + [text="quality,q_80"]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '弹窗，付款，SSL authentication failed',
      desc: '260308',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            'TextView[text="SSL authentication failed, continue to access?"] <<n FrameLayout + ScrollView > LinearLayout > Button[text="CANCEL"][clickable=true][visibleToUser=true] + Button[text="CONTINUE"][clickable=true][visibleToUser=true]', //261213，弹窗，SSL authentication failed, continue to access? CONTINUE
            '[vid="pay_inner_title"][text="付款金额"] + [vid="pay_close_iv"]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '请打开系统定位开关后用车,X掉',
      desc: '260928，测试日志反馈中经常达到上限',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches:
            '[text="请打开系统定位开关后用车"] <n * + @*[clickable=true][visibleToUser=true] +n [text="去开启"]',
        },
      ],
    },
    {
      key: 26,
      name: '领行完领奖励金2',
      desc: '261207，，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          matchDelay: 1000,
          forcedTime: 3000, //测试缩短刷新
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            'View[id="monad-return-ball"] > @View[clickable=false][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View + TextView[text.length>0] + View > TextView[text="奖励金"]', //261207，新布局，
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View + TextView[text.length>0] + View > TextView[text="奖励金"]', //261118，新布局，
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] > TextView[text="奖励金"] - TextView - View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"]',
            'View[id="monad-return-ball"] > @View[clickable=true][visibleToUser=true] >  View > Image[text="c628086d6b3a4923907c57bc4326aa13_mask"] < View +2 View > TextView[text="奖励金"]', //261118，新布局，
          ],
        },
      ],
    },
    {
      key: 27,
      name: '弹窗，签到2',
      desc: '261213，测试降低actionCd',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          actionCd: 1500,
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=true][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '弹窗，明日再来2，X掉',
      desc: '261224，排除知道了在上层的情况',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          excludeMatches: [
            //'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][visibleToUser=true]',
            //'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=false][visibleToUser=true]',
          ],
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"][visibleToUser=true]', //261224，弹窗，明日再来，新布局
            'TextView[text="我的奖励金"] +n View >n View > @TextView[clickable=true][visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[clickable=false][visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
          ],
        },
      ],
    },

    {
      key: 29,
      name: '奖励金页面，上方，今日签到2',
      desc: '261213，与13相比，activityId不同',
      rules: [
        {
          actionCd: 6000,
          matchDelay: 1000,
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          excludeMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"][visibleToUser=true]', //261224，弹窗，明日再来，新布局
            'View > TextView[text="任意完成以下订单，回来领奖励金"] +n TextView[text="知道了"][clickable=true][visibleToUser=true]', //261213，弹窗，知道了，新布局
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][visibleToUser=true]',
          ],
          anyMatches: [
            'TextView[text="我的奖励金"] +n View > View > @View[clickable=false][visibleToUser=true] > TextView + TextView[text="今日签到"]',
            'TextView[text="我的奖励金"] +n View > View > @View[clickable=true][visibleToUser=true] > View >  TextView + TextView[text="今日签到"]',
          ],
        },
      ],
    },
    {
      key: 30,
      name: '弹窗，知道了2',
      desc: '261213，添加文明出行，排除 签到 和 明日再来，fastQuery=false,clickable=true，',
      rules: [
        {
          action: 'clickCenter',
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          excludeMatches: [
            'View > Image + View > TextView[text="签到"]', //261213，弹窗，签到，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="签到"][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > @TextView[visibleToUser=true][text.length=0] +n TextView[text="明日再来"][visibleToUser=true]',
          ],
          anyMatches: [
            'View > TextView[text="任意完成以下订单，回来领奖励金"] +n TextView[text="知道了"][clickable=true][visibleToUser=true]', //261213，弹窗，知道了，新布局
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=true][visibleToUser=true]',
            'TextView[text="我的奖励金"] +n View >n View > TextView[text="知道了"][clickable=false][visibleToUser=true]',
            'View > View > TextView[text="我知道了"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text*="公告"] +n TextView[text="我知道了"][clickable=true][visibleToUser=true]', //杭州盲道礼让公告
          ],
        },
      ],
    },
    {
      key: 31,
      name: '骑行完弹窗',
      desc: '260309,添加有无故障弹窗',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            '[text="gENrrooPRRSKS2nmR644j"]',
            '[text="有故障"] + [text="没故障"]',
          ],
        },
      ],
    },

    {
      key: 32,
      name: '一键收碳',
      desc: '260702',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            '[text^="骑行领碳积分"] + * > [text="一键收碳"]',
            'View > View > View > TextView[text="一键收碳"]',
          ],
        },
      ],
    },
    {
      key: 33,
      name: '弹窗，恭喜抽中，立即收下',
      desc: '261227，添加  中奖碳积分，去领取',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 10,
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: [
            'View > View > Image + TextView[text="恭喜你抽中"] + TextView + TextView[text="立即收下"][clickable=true][visibleToUser=true]', //261227，弹窗，恭喜抽中，立即收下
            'View > View > View > TextView - @View > Image[text="aab668b57491499e89ee4a5b766bcf77_35"]',
            'Image[text="ea6cf0c3c8f6483c9dbbe484a2ea60e3_icon_green_c"] < View + TextView + View > TextView[text="去领取"]',
            '@View > [text="碳积分"] + * + [text="去领取"]',
          ],
        },
      ],
    },
    {
      key: 34,
      name: '低碳会员页面，碳积分奖励，',
      desc: '260509',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.hellobike.moped.platform.offline.web.OhoRealmWebActivity',
          anyMatches: '@View Image[text="aab668b57491499e89ee4a5b766bcf77_35"]',
        },
      ],
    },

    {
      key: 35,
      name: '弹窗，这不是哈啰的二维码哦，知道了',
      desc: '261124',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.hellobike.platform.scan.v2.NewPlatformScanActivity',
          matches:
            'TextView[text="这不是哈啰的二维码哦"][vid="title_tv"] <<n LinearLayout + LinearLayout > Button[text="知道了"][vid="confirm_btn"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 36,
      name: '弹窗，请授权以下权限，稍后再说2',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.hellobike.moped.platform.flutter.activity.OhoRidingBoostActivity',
          matches:
            'TextView[text^="位置权限已关闭，开启后以便您准确查找周围车辆、进行车辆开关锁"][id="android:id/message"] <<n FrameLayout + ScrollView > LinearLayout > Button[text="稍后再说"][id="android:id/button2"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 37,
      name: '拖住滑块，还车',
      desc: 'D，260916，测试，不建议打开避免误还车',
      rules: [
        {
          resetMatch: 'match',
          action: 'swipe',
          swipeArg: {
            start: {
              x: 'left+65',
              y: 'top+height/2',
            },
            end: {
              x: 'right',
              y: 'top+height/2',
            },
            duration: 1000, //滑动时长
          },
          activityIds: [
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
            'com.hellobike.moped.platform.flutter.activity.OhoRidingBoostActivity',
          ],
          anyMatches:
            'View > @View[clickable=false][visibleToUser=true] + ImageView +(2,3) View[desc="按住滑块，拖到右边还车"]',
        },
      ],
    },
    {
      key: 38,
      name: '骑行任务弹窗，关闭',
      desc: '260505',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.hellobike.ride.components.taskactivty.RideTaskDialogActivity',
          anyMatches: '[vid="iv_close"]',
        },
      ],
    },
    {
      key: 39,
      name: '占位31',
      desc: '禁用',
      rules: [
        {
          resetMatch: 'match',
          action: 'swipe',
          swipeArg: {
            start: {
              x: 'left+65',
              y: 'top+height/2',
            },
            end: {
              x: 'right',
              y: 'top+height/2',
            },
            duration: 1000, //滑动时长
          },
          activityIds: [
            'com.hellobike.flutter.platform.android.flutterboost.FlutterHostFragmentActivity',
            'com.hellobike.moped.platform.flutter.activity.OhoRidingBoostActivity',
          ],
          anyMatches:
            'View > @View[clickable=false][visibleToUser=true] + ImageView +(2,3) View[desc="按住滑块，拖到右边还车bak"]',
        },
      ],
    },
    {
      key: 40,
      name: '0.1秒杀7天不限次周卡',
      desc: '260920',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity',
          matches:
            'View > TextView[text="单车7天不限次卡"] + TextView[text="秒杀价"] +n TextView[text!="已售罄" && text^="仅剩"] + Image[text="quality,q_80"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 41,
      name: '弹窗，卡情况介绍，X掉',
      desc: '260920',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity',
          anyMatches:
            'View > View[childCount=5] > @TextView[clickable=true][visibleToUser=true] + TextView + TextView[text^="限量" && text$="张"]',
        },
      ],
    },
    {
      key: 42,
      name: '弹窗，签到3',
      desc: '261217',
      rules: [
        {
          matchDelay: 1000,
          forcedTime: 3000,
          actionCd: 2500,
          resetMatch: 'match',
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity',
          excludeMatches: [],
          anyMatches: [
            'View > Image[text="请点击下方按钮，立即签到"] + View > TextView[text="签到"][clickable=true][visibleToUser=true]', //261217，新IDS，签到
            'View > Image + View > TextView[text="签到"][clickable=true][visibleToUser=true]', //261217，新IDS，签到
          ],
        },
      ],
    },
    {
      key: 43,
      name: '弹窗，明日再来3，X掉',
      desc: '261224',
      rules: [
        {
          matchDelay: 1000,
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity',
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"]',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '弹窗，知道了3',
      desc: '261217',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity',
          excludeMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] +n TextView[text="明日再来"][visibleToUser=true]', //261217，排除 明日再来
            'View > Image + View > TextView[text="签到"][clickable=true][visibleToUser=true]', //261217，新IDS，签到
            'View > Image[text="请点击下方按钮，立即签到"] + View > TextView[text="签到"][clickable=true][visibleToUser=true]', //261217，排除 签到3
          ],
          matches:
            'View > TextView[text="任意完成以下订单，回来领奖励金"] +n TextView[text="知道了"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 45,
      name: '秒杀 7天不限次卡',
      desc: '261230',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          resetMatch: 'match',
          actionCd: 300,
          activityIds: 'com.hellobike.bundlelibrary.web.WebActivity', //原有的ids: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View > TextView[text="单车7天不限次卡"] + TextView[text="秒杀价"] + TextView[text!="￥0.1"] +n TextView[text^="仅剩"] + Image[text="quality,q_80"][visibleToUser=true]',
        },
      ],
    },
  ],
});
