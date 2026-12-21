import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'cn.dongguanbank.mbank.prd',
  name: '东莞银行',
  groups: [
    {
      key: 1,
      name: '立即签到',
      desc: '261221',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 5,
          //matchDelay: 1000,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches: [
            'View > TextView[text="还没有补签机会 快去完成任务领取吧"] +3 Button[text="close"][clickable=true][visibleToUser=true]', //261221，排除 兑换补签
          ],
          anyMatches: [
            'WebView > View > View > @View[clickable=true][visibleToUser=true] > [text="立即签到"][visibleToUser=true]',
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="立即签到"][visibleToUser=true]',
            'View > View > TextView[text*="新一轮周期" || text*="重新开始"] + TextView[text="去签到"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '签完到弹窗，X掉',
      desc: '261113',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            '@Image +n [text="恭喜获得"] +n [text="积分"] + [text="分享好友还可再领积分噢!"]',
            'View > View > @Image[clickable=true][visibleToUser=true] +n [text$="积分"] + [text="开心收下"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '话题PK赛，点击下载海报',
      desc: '261102',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            //'View > Image + TextView[clickable=true][visibleToUser=true][text="点击下载海报"]',
            'WebView[text="话题PK赛"] > View > View > View  > TextView[text="点击下载海报"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '今日已签到，返回',
      desc: '260523',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          action: 'back',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            '*[clickable=false] > [text="今日已签到"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '积分商城提示，我已知悉',
      desc: '260704',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 100,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View > TextView[text="温馨提示"] + View + TextView[text="我已知悉"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，积分商城提示，周四秒杀日',
      desc: '260910',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView[text="积分商城"] > View > View > View[childCount=2] > Image + TextView[clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 7,
      name: '周四秒杀活动，第一步，立即兑换',
      desc: 'D,260910',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 100,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView > View > View > View > View > View > Button[text="立即兑换"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，周四秒杀活动尚未开始，确认',
      desc: '260702',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'View > TextView[text^="活动尚未开始"] + View > Button[text=" 确认"][clickable=true][visibleToUser=true]',
            'View > TextView[text="活动尚未开始\\n"] + View > Button[text=" 确认"][clickable=true][visibleToUser=true]',
            'View > TextView[text="—温馨提示—"] + TextView[text^="只有特定的用户参加此活动"] + View > Button[text=" 确认"][clickable=true][visibleToUser=true]', //26115，弹窗，特定用户，确认
          ],
        },
      ],
    },
    {
      key: 9,
      name: '周四秒杀活动，第二步，提交订单',
      desc: '261217',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 300,
          order: -1,
          forcedTime: 3000,
          actionMaximum: 1,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          excludeMatches: [
            'Dialog > TextView[text="去支付？"] + View > Button[text="确认"][clickable=true][visibleToUser=true]',
          ],
          matches:
            'WebView[text="提交订单"] > View > View > Button[text="提交订单"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，周四秒杀活动，第三步，提交订单后 确认',
      desc: '261217',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 300,
          order: -2,
          forcedTime: 4000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'Dialog > TextView[text="去支付？"] + View > Button[text="确认"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 11,
      name: '周四秒杀活动，第四步，兑换',
      desc: '261217',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 5000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView[text="积分商城兑换"] > View > View > View > View > View > Button[text="兑换"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '话题PK，去浏览',
      desc: '261102',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > TextView[text^="浏览" || text^="分享活动"][text*="（0/1）"] + TextView[text="去浏览"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，授权，勾选',
      desc: '261105',
      rules: [
        {
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          resetMatch: 'match',
          actionCd: 600,
          anyMatches: [
            'View > View > @View[text="未选中，复选框"][clickable=true][visibleToUser=true] + TextView[text^="我已知悉" && text$="不再提醒"]',
            'View > View > @View[text="未选中，复选框"][clickable=true][visibleToUser=true] + View > TextView[text^="我已阅读并同意"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，授权，勾选后，同意',
      desc: '261105',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'View > View > Button[text="拒绝"] + @Button[text="同意"][clickable=true][clickable=true][clickable=true] + TextView[text^="备注"]',
        },
      ],
    },

    {
      key: 15,
      name: '弹窗，协议更新，确定',
      desc: '260831',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.mobile.mbank.launcher.activity.IndexActivity_',
          matches:
            '[vid="ln_dialog_bod_content"] > TextView[text="协议更新提示"] +n LinearLayout > TextView[text="同意"][vid="btn_submit"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
