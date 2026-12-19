import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.taobao.taobao',
  name: '淘宝',
  groups: [
    {
      key: 1,
      name: '弹窗88VIP资格',
      desc: '',
      rules: [
        {
          matches: ['[vid="poplayer_native_state_id"] + [desc="关闭按钮"]'],
          resetMatch: 'match',
          activityIds:
            'com.alibaba.android.ultron.vfw.weex2.highPerformance.widget.UltronTradeHybridActivity',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗广告',
      desc: '261129,添加弹窗，物流通知弹窗',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            'FrameLayout > FrameLayout[vid="poplayer_native_state_id"] + ImageView[desc="关闭按钮"][clickable=true][visibleToUser=true]', //261129，弹窗，消费券待使用，X掉
            '@[text="O1CN01eVP9R729P4urD3Wq4_!!6000000008059-2-tps-112-112"] +n [text="去开启"]',
            //'[vid="poplayer_native_state_id"] + [desc="关闭按钮"]',
            '[desc="关闭浮条"] - * > * +2 *',
          ],
          activityIds: [
            //'com.taobao.tao.welcome.Welcome',//261130，测试关闭
            'com.alibaba.android.ultron.vfw.weex2.highPerformance.widget.UltronTradeHybridActivity',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，还有消费券没使用，X掉',
      desc: '261130，fastQuery: true',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.taobao.tao.welcome.Welcome',
          matches:
            'FrameLayout > @ImageView[desc="关闭按钮"][clickable=true][visibleToUser=true] - FrameLayout[vid="poplayer_native_state_id"]', //261130，弹窗，还有消费券没使用，X掉',
        },
      ],
    },
    {
      key: 4,
      name: '领淘金币',
      desc: '251205,D,添加弹窗',
      rules: [
        {
          actionMaximum: 2,
          resetMatch: 'app',
          anyMatches: [
            '[desc="领淘金币"] > [desc="领淘金币"]',
            'Dialog [text="关闭"]',
          ],
          activityIds: 'com.taobao.tao.welcome.Welcome',
        },
      ],
    },
    {
      key: 5,
      name: '签到红包',
      desc: '261219，添加 立即使用，删除聊天，消息通知，弹窗，领奖',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            'ListView > View > Image + View + Button[text="领取奖励"][clickable=true][visibleToUser=true]', //261219，领取奖励
            'View > View > Image[text="关闭"][clickable=true][visibleToUser=true]',
            'FrameLayout > FrameLayout > FrameLayout > View[desc="确认删除聊天吗？"] +n View[desc="删除"][clickable=true][visibleToUser=true]',
            'View > View > View > @Image[text="O1CN01eVP9R729P4urD3Wq4_!!6000000008059-2-tps-112-112"][clickable=true][visibleToUser=true] + TextView[text*="消息通知"] +n TextView[text="去开启"]',
            '[text="去赚元宝"] <<n * + View > [text^="O1CN01UVlufl1CzCsp8oehQ_!!6000000000151-2-gg_dtc.png_q50"]',
            '@[text="O1CN01zH3VkM1KrtQhLlTqz_!!6000000001218-2-tps-56-56.png_q50.jpg_"] + [text="做任务赚元宝"] + * >n [text="点击领元宝(1/1)"]',
            '@[text^="O1CN01JfbGY21lIcW06JOti_!!6000000004796-2-tps-64-64"] - * > [text="我知道了"]',
            '[text*="立即领"] - [text="O1CN019BmmLi1GZKvUisx8l_!!6000000000636-2-tps-393-223.png_q50.jpg_"] - [text*="元宝"] <n * + [text="关闭"]',
            '[id="SINGLE_ITEM_CASH_BACK_MAIN_ID" || id="MAJOR_HONGBAO_SEND_MODAL_MAIN"] + [text="关闭"]',
            '[id="SIGN_IN_AREA_ID"] [text="立即签到"]',
            '[id="SIGN_IN_AREA_ID"] > [text="继续领钱"] + * >n [text="点击领取"]',
            '[text="继续领钱"] < * + * >n [text="点击领取"]',
            '[text="点击领元宝(0/1)"] +n [text="领取"]',
            'Image < * + * >n [text^="添加"] +n * > [text$="元宝" && text^="立即领"]',
            '@Image < * + * >n [text="去领元宝" || text="浏览商品30秒"]',
            'Dialog >n [text="关闭"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - View >n TextView[text="立即使用"]',
          ],
          activityIds: [
            'com.taobao.themis.container.app.TMSActivity',
            'com.taobao.tao.welcome.Welcome',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '节日版金币',
      desc: '261018',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'app',
          anyMatches: [
            'WebView[text="淘金币首页"] View > View > View > Button[text="回日常版"][clickable=true][visibleToUser=true]',
            'View > View > Button[text="回日常版"] +n Button[text="赚金币"][clickable=true][visibleToUser=true]',
            '@[text="赚金币"] <<n * + [text="回日常版"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
      ],
    },
    {
      key: 7,
      name: '传统版淘金币签到',
      desc: '260319',
      rules: [
        {
          matches: ['@View > [text="点击签到" || text="签到领金币"]'],
          actionCd: 500,
          actionMaximum: 3,
          resetMatch: 'match',
          activityIds: 'com.taobao.themis.container.app.TMSActivity',
        },
      ],
    },
    {
      key: 8,
      name: '弹窗',
      desc: '251123,添加升级提示',
      rules: [
        {
          anyMatches: [
            '[vid="update_contentDialog_v2"] > [vid="update_imageview_cancel_v2"]',
            '[id="receivedAward"] > * + *',
          ],

          resetMatch: 'match',
          activityIds: 'com.taobao.themis.container.app.TMSActivity',
        },
      ],
    },
    {
      key: 9,
      name: '金币任务完成',
      desc: '返回',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          matches: '[text="任务已完成"] + [text="继续逛逛吧"]',
          activityIds:
            'com.taobao.android.detail2.core.framework.NewDetailActivity',
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，开启直播悬浮窗，暂不1',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          matches:
            '[text*="开启悬浮窗"] <<n [id="android:id/contentPanel"] + * [text="否"]',
          fastQuery: true,
          activityIds:
            'com.taobao.android.detail2.core.framework.floatwindow.permission.PermissionActivity',
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，开启直播悬浮窗，暂不2',
      desc: '261023',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          anyMatches: [
            'LinearLayout > TextView[text="开启直播悬浮窗"] +n LinearLayout > @TextView[text="暂不"][clickable=true][visibleToUser=true] + TextView[text="开启"][clickable=true]',
          ],
          activityIds: 'com.taobao.taolive.sdk.permisson.PermissionActivity',
        },
      ],
    },
    {
      key: 12,
      name: '闪购支付后的弹窗',
      desc: '260929，添加放弃付款,支付后推荐弹窗',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchTime: 3000,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          anyMatches: [
            'TextView[text="放弃"] < @FrameLayout[clickable=true][visibleToUser=true] + FrameLayout[clickable=true][visibleToUser=true] > TextView[text="继续付款"]',
            '@* > [text="关闭"] <<n * +n * [text="同意协议并开通"]',
            '@[text="关闭"] <<n * +n * [text="同意协议并开通"]',
            '[text="淘宝 推荐你"] <<n * +n @* > [text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，天降消费券',
      desc: '260905',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.taobao.android.tbabilitykit.pop.StdPopContainerActivity',
          matches:
            'View > View > Image[text="O1CN018F6Hlq1LXZWiBKDOs_!!6000000001309-2-tps-72-72.png_90x90q50.jpg_"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，开心收下，X掉',
      desc: '261007',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.taobao.search.uniform.SearchActivity',
          anyMatches: [
            'View > @TextView[clickable=true][visibleToUser=true] - View TextView[text="开心收下"]',
            'View > View  > Image[text="O1CN010E9BmS5GhFC1nPNG_!!6000000005844-2-tps-885-1065.png_790x10000q50.jpg_"] + View + TextView[text=""][clickable=true][visibleToUser=true]', //261209，弹窗，天降消费券
          ],
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，双11开门红，X掉',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.taobao.tao.TBMainActivity',
          matches:
            'FrameLayout > ImageView[desc="关闭按钮"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，平台加补券，X掉',
      desc: '261119',
      rules: [
        {
          anyMatches: [
            'View > View > Image[text="O1CN01zli3jp1P2CwJAXA77_!!6000000001782-2-tps-1180-1420.png_620x10000q95.jpg_"] + View + @View[clickable=true][visibleToUser=true]  > Image[text="O1CN0189ltRX1m133sTGBEJ_!!6000000004893-2-tps-72-72.png_110x10000q95.jpg_"][clickable=false][visibleToUser=true]', //261119，弹窗，平台加补券，X掉
            'View > View > Image[text^="O1CN01zli3jp1P2CwJAXA77_!!6000000001782-2-tps"] + View + @View[clickable=true][visibleToUser=true]  > Image[text^="O1CN0189ltRX1m133sTGBEJ_!!6000000004893-2-tps"][clickable=false][visibleToUser=true]', //261119，弹窗，平台加补券，X掉，改通用
          ],
          resetMatch: 'match',
          activityIds: [
            'com.taobao.android.detail.alittdetail.TTDetailActivity',
          ],
        },
      ],
    },
  ],
});
