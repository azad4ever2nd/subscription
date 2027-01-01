import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.taobao.trip',
  name: '飞猪旅行',
  groups: [
    {
      key: 1,
      name: '签到按钮',
      desc: '261005，测试顺序，如果小号签到没问题，就是从上到下',
      rules: [
        {
          anyMatches: [
            '@View > View + View > [text="今日签到" || text="门票订购"]',
            '[text="今日签到"] <<n *[depth=19] + * > *[index=1]',
            '@* > * + * > [text="今日签到" || text="门票订购"]',
          ],
          actionCd: 0,
          actionMaximum: 2,
          resetMatch: 'match',
          activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
        },
      ],
    },
    {
      key: 2,
      name: '签到成功',
      desc: '261020，第一K40，第二nova7，两台手机而成不同，改布局，漏签，动态，只能通过关键信息',
      rules: [
        {
          actionMaximum: 3,
          matchDelay: 3000,
          forcedTime: 5000,
          actionCd: 100,
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'fliggyx.android.unicorn.ActWebviewActivity',
          excludeMatches: [
            'View > TextView[text="我知道了"][clickable=true][visibleToUser=true]', //270101，排除 弹窗
          ],
          anyMatches: [
            '@View[clickable=false][visibleToUser=true] > TextView + TextView[text="连签"] +n TextView[text="里程"]',
            'View > View > View > View > @TextView[clickable=true][visibleToUser=true] + TextView[text*="连签"]',
            'View > @TextView[clickable=true][visibleToUser=true] + TextView[text^="已连签"] + TextView[text*="保持连签"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '广东景点玩乐券',
      desc: '261216',
      rules: [
        {
          actionCd: 100,
          actionMaximum: 20,
          resetMatch: 'match',
          anyMatches: [
            'WebView[text*="请到广东过大年"] > View >  View > View > View[id="207908"] > View > View > Button[id="J_rxpi_trackerlink_id_agdizhiswe"][clickable=true][visibleToUser=true]', //261216，text="2027年“请到广东过大年”文旅消费券"
            '@* > [text="O1CN01EmIdr51vV7c1P87T9_!!6000000006177-2-tps-750-178.png_790x10000.jpg_"]',
          ],
          activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
        },
      ],
    },
    {
      key: 4,
      name: '体验调研',
      desc: '260306',
      rules: [
        {
          anyMatches: ['[text="体验调研"] + @TextView + * [text="提交反馈"]'],
          resetMatch: 'match',
          activityIds: ['fliggyx.android.unicorn.ActWebviewActivity'],
        },
      ],
    },
    {
      key: 5,
      name: '打开通知，X掉',
      desc: '260328，增加IDS，[text="O1CN01ypsdCy1Q7zBKRuXQ9_!!6000000001930-2-tps-62-62.png_110x10000"]',
      rules: [
        {
          anyMatches: [
            '@* + [text^="打开通知" || text="仅打开重要通知，关闭营销打扰"] <<n * +n [text="立即打开"]',
          ],
          resetMatch: 'match',
          activityIds: [
            'fliggyx.android.unicorn.ActWebviewActivity',
            'com.taobao.trip.flutter.TripFlutterActivity',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，广告，X掉',
      desc: '270101，',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'fliggyx.android.unicorn.ActWebviewActivity',
            'com.taobao.trip.home.HomeActivity',
          ],
          anyMatches: [
            'View > TextView[text="我知道了"][clickable=true][visibleToUser=true]', //270101，弹窗，我知道了
            'View > View > Image[text="O1CN01TD5wn71Ptmtb9GAxE_!!6000000001899-2-tps-60-60"][visibleToUser=true]',
            '[text^="O1CN01TD5wn71Ptmtb9GAxE_!!6000000001899-2-tps-60-60"]',
            '[text^="O1CN01EmIdr51vV7c1P87T9_!!6000000006177-2-tps-750-178"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，新版本，X掉',
      desc: '261211，fastQuery=true',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.home.HomeActivity',
          matches:
            'RelativeLayout > ImageView[vid="fliggy_update_cancel_btn"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 8,
      name: '新版本2',
      desc: '260406，添加IDS，[vid="fliggy_update_content_layout"] + ',
      rules: [
        {
          anyMatches: ['[vid="fliggy_update_cancel_btn"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.alipay.mobile.quinox.LauncherActivity',
            'com.taobao.trip.flutter.TripFlutterActivity',
            'com.unionpay.activity.react.UPActivityReactNative',
            'fliggyx.android.unicorn.ActWebviewActivity',
          ],
        },
      ],
    },
  ],
});
