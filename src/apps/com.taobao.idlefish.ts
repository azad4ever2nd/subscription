import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.taobao.idlefish',
  name: '闲鱼',
  groups: [
    {
      key: 1,
      name: '新版本',
      desc: '251209',
      rules: [
        {
          matches: [
            '[vid="title"][text*="新版本" || text*="升级"] +n * > [vid="left"][text="暂不升级"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.taobao.idlefish.maincontainer.activity.MainActivity',
        },
      ],
    },

    {
      key: 2,
      name: '首页弹窗',
      desc: '261212，添加 无ID',
      rules: [
        {
          matchDelay: 1000,
          forcedTime: 3000,
          resetMatch: 'match',
          anyMatches: [
            'View > View > TextView[text="立即使用"] + TextView[text=""][clickable=false][visibleToUser=true]', //261212，弹窗，红包，立即使用，X掉
            '[text^="O1CN01mEcanQ1FdcvgegTFb_!!6000000000510-2-tps-96-96"]',
            'ImageView[vid="fish_layer_js_native_window_background_view"] + RelativeLayout > FrameLayout[childCount=4] > * + View + ImageView + ImageView[clickable=true][visibleToUser=true]',
          ],
          activityIds:
            'com.taobao.idlefish.maincontainer.activity.MainActivity',
        },
      ],
    },
    {
      key: 3,
      name: '悬浮弹权限',
      desc: '',
      rules: [
        {
          matches: ['[text*="开启悬浮窗权限"] <<4 * + * [text="否"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.fleamarket.yunlive.arch.component.mini.PermissionActivity',
        },
      ],
    },
    {
      key: 4,
      name: '开启系统通知',
      desc: '260906，添加 桌面小组件',
      rules: [
        {
          resetMatch: 'match',
          matchTime: 3000,
          forcedTime: 3000,
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostTransparencyActivity',
          anyMatches: [
            'View[desc^="开启系统通知"] > ImageView[clickable=true][index=0]',
            'View > View > @ImageView[clickable=false][visibleToUser=true] + View[desc="添加闲鱼关注桌面小组件"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，闲鱼交易须知，我知道了',
      desc: '261111',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostTransparencyActivity',
          matches:
            'View > View[childCount=3] > @ImageView[clickable=false][visibleToUser=true] + ImageView + View[desc="我知道了"]', //261111，弹窗，闲鱼交易须知，我知道了
        },
      ],
    },
    {
      key: 6,
      name: '占位，弹窗',
      desc: '261111',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostTransparencyActivity',
          matches:
            'View > View[childCount=3] > @ImageView[clickable=false][visibleToUser=true] + ImageView + View[desc="我知道了"]', //261111，弹窗，闲鱼交易须知，我知道了
        },
      ],
    },
    {
      key: 7,
      name: '订单支付完成，返回',
      desc: '251215，方便重复下单',
      rules: [
        {
          action: 'back',
          matches: ['[desc^="支付成功\\n返回首页\\n查看订单"]'],
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostActivity',
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，确定删除本条记录吗？确认',
      desc: '261122，添加 删除该条历史',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostActivity',
          anyMatches: [
            'View > View[childCount=3][desc*="选上拿红包" || desc*="粉丝优惠，好评红包"] > ImageView + ImageView + ImageView[clickable=false][visibleToUser=true]', ////261122，弹窗，拿红包，X掉
            'View > View[childCount=3][desc*="选上拿红包"] > ImageView + ImageView + ImageView[clickable=false][visibleToUser=true]', //261105，弹窗，拿红包，X掉
            'View > View > View > View[desc="删除该条历史？"] + View[desc="取消"] + View[desc="确定"][clickable=false][visibleToUser=true]',
            'View > View > View > ImageView[desc="确定删除本条记录吗？"] > Button[desc="取消"] + Button[desc="确认"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '分享，立即查看1',
      desc: '251213,增加ids',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          anyMatches: [
            '@[vid="goDetail"][text="立即查看"] <<n * + [vid="ivClose"]',
          ],
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostActivity',
        },
      ],
    },
    {
      key: 10,
      name: '小额免密',
      desc: '260101,([text="闲鱼社区小额免密 推荐你"] <2 * +2 * > [text="关闭"]) || ',
      rules: [
        {
          matches: ['[text^="闲鱼社区小额免密"] <<n * +n * > [text="关闭"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.alipay.android.msp.ui.views.MspContainerActivity'],
        },
      ],
    },
    {
      key: 11,
      name: '放弃本次付款',
      desc: '251215 ',
      rules: [
        {
          matches: ['[text="是否放弃本次付款？"] < * +n * [text="放弃"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.alipay.android.msp.ui.views.MspContainerActivity'],
        },
      ],
    },
    {
      key: 12,
      name: '进入直播间失败',
      desc: '251201',
      rules: [
        {
          matches: [
            '[vid="title"][text^="进入直播间失败"] + * > [vid="confirm"][text="确定"]',
          ],
          fastQuery: true,
          activityIds: ['com.fleamarket.yunlive.LiveAudienceFlowActivity'],
        },
      ],
    },
    {
      key: 13,
      name: '直播间立即购买',
      desc: '251201，整合瑞幸，汉堡王',
      rules: [
        {
          matches: [
            '[desc^="优惠已抵￥2."] -n [desc*="瑞幸-生椰拿铁特惠点单" || desc*="汉堡王代下单汉堡4选1"] <<n * +n [desc="收藏"] +n @[desc="按钮"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.fleamarket.yunlive.LiveAudienceFlowActivity'],
        },
      ],
    },
    {
      key: 14,
      name: '直播间购物车去购买',
      desc: '251202，D,相当于立即购买',
      rules: [
        {
          matches: [
            '[text*="瑞幸-生椰拿铁特惠点单"] +n [text="¥"] + [text="7"] +n [text="去购买"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.fleamarket.yunlive.LiveAudienceFlowActivity'],
        },
      ],
    },
    {
      key: 15,
      name: '直播间列表进去',
      desc: '251227，D,需要汉堡王可添加 text*="汉堡王代下单汉堡4选1" || ',
      rules: [
        {
          matches: ['[text*="瑞幸-生椰拿铁"] < @* +n [text="去购买"]'],
          resetMatch: 'match',
          activityIds: ['com.fleamarket.yunlive.LiveAudienceFlowActivity'],
        },
      ],
    },
    {
      key: 16,
      name: '直播间价格不对，返回',
      desc: '251225',
      rules: [
        {
          action: 'back',
          matches: [
            '[desc="返回"] +n [desc^="立即购买 ¥9." || desc^="立即购买 ¥8."]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.fleamarket.yunlive.LiveAudienceFlowActivity'],
        },
      ],
    },
    {
      key: 17,
      name: '闲鱼红包',
      desc: '251206',
      rules: [
        {
          matches: ['View [text^="¥" && text$="商品专属红包"]'],
          actionMaximum: 5,
          resetMatch: 'match',
          activityIds: ['com.taobao.idlefish.webview.WebHybridActivity'],
        },
      ],
    },
    {
      key: 18,
      name: '提取卡券跳转，返回',
      desc: '251208',
      rules: [
        {
          matches: ['@[vid="bar_left"] + [vid="center_text"][text="下单选品"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.taobao.idlefish.webview.WebHybridActivity'],
        },
      ],
    },
    {
      key: 19,
      name: '订单支付完成，返回2',
      desc: '251220',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'click',
          activityIds: 'com.taobao.idlefish.webview.WebHybridActivity',
          matches: '[text="请选择门店"] + * > @[text="取消"] + [text="确定"]',
        },
      ],
    },
    {
      key: 20,
      name: '分享，立即查看2',
      desc: '251213,增加ids',
      rules: [
        {
          matches: [
            '@[vid="goDetail"][text="立即查看"] <<n * + [vid="ivClose"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.taobao.idlefish.webview.WebHybridActivity',
            'com.fleamarket.yunlive.LiveAudienceFlowActivity',
            'com.taobao.idlefish.maincontainer.activity.MainActivity',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '弹窗，不给定位权限无法推荐最合适的宝贝，取消',
      desc: '260913',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.taobao.idlefish.maincontainer.activity.MainActivity',
          matches:
            'TextView[text^="不开启定位、定位权限"][vid="tv_alert"] <<n LinearLayout + FrameLayout LinearLayout > @Button[text="取消"][vid="left_btn"][clickable=true][visibleToUser=true] + Button[text="去开启"][vid="right_btn"]',
        },
      ],
    },

    {
      key: 22,
      name: '立即支付',
      desc: '251203',
      rules: [
        {
          matches: ['[desc="选择支付方式"] <<n * +n * [desc="立即支付"]'],
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.AIOService.ApiService.handlers.cashier.CashierDialogActivity',
        },
      ],
    },
    {
      key: 23,
      name: '占位，直播间确认购买',
      desc: '251202，整合瑞幸，汉堡王',
      rules: [
        {
          matches: [
            '[desc^="¥7."] - [desc*="瑞幸-生椰拿铁特惠点单" || desc*="汉堡王代下单汉堡4选1"] <<n * + [desc^="确认购买 7."]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostTransparencyActivity',
        },
      ],
    },
    {
      key: 24,
      name: '占位，确认购买价格不对，返回',
      desc: '251228',
      rules: [
        {
          action: 'back',
          matches: [
            '[desc*="瑞幸-生椰拿铁" || desc*="汉堡王代下单汉堡4选1"] <<n * +n [desc^="确认购买 9." || desc^="确认购买 8."]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.idlefish.flutterbridge.flutterboost.boost.FishFlutterBoostTransparencyActivity',
        },
      ],
    },
    {
      key: 25,
      name: '滑块验证',
      desc: '261119',
      rules: [
        {
          action: 'swipe',
          resetMatch: 'match',
          swipeArg: {
            start: {
              x: 'left+18',
              y: 'top+height/2',
            },
            end: {
              x: 'right',
              y: 'top+height/2',
            },
            duration: 1000,
          },
          anyMatches: [
            'TextView[text="通过验证以确保正常访问"] + View > View > View > View',
          ],
          activityIds: '.webview.WebHybridActivity',
        },
      ],
    },
    {
      key: 26,
      name: '弹窗，闲鱼交易须知，我知道了，X掉',
      desc: '261205',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: '.detail.DetailActivity',
          matches:
            'View > ImageView > @ImageView[clickable=true][visibleToUser=true] + View[desc="我知道了"]',
        },
      ],
    },
  ],
});
