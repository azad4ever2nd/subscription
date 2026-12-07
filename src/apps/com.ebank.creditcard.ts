import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.ebank.creditcard',
  name: '阳光惠生活',
  groups: [
    {
      key: 1,
      name: '首页分期弹窗',
      desc: '',
      rules: [
        {
          matches: ['@* + [text*="限时优惠"] +6 [text="立即办理"]'],
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗',
      desc: '',
      rules: [
        {
          matches: ['[id="app"] + * > TextView + TextView'],
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 3,
      name: '开启消息通知',
      desc: '',
      rules: [
        {
          matches: ['[text="仅开启服务通知"] - [text="开启全部通知"] < * - *'],
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 4,
      name: '开启系统通知，取消',
      desc: '260120',
      rules: [
        {
          matches: [
            '[text="提示"] + [text*="系统通知" || text*="推送功能"] +n * > [text="取消"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 5,
      name: '确认购买',
      desc: '260801',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            '@[text="确认购买"] + [text="提醒我"]',
            'WebView > View > View > View > Button[clickable=true][visibleToUser=true][text="确认购买"] + Button[text="提醒我"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '优惠券不在销售时间内，确认',
      desc: '261019',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 350,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'TextView[vid="dialog_content"][text*="优惠券不在销售时间内"] < ScrollView +n LinearLayout > TextView[text="确认"][vid="dialog_button_positive"][clickable=true][visibleToUser=true]',
            '[vid="dialog_content"][text*="优惠券不在销售时间内"] < * +n * > [vid="dialog_button_positive"][text="确认"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '每日/每月限购',
      desc: '261117',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 100,
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          anyMatches: [
            'TextView[text^="每个用户每月仅可购买2张"][vid="dialog_content"] < ScrollView + View + LinearLayout > @TextView[text="取消"][vid="dialog_button_negative"][clickable=true][visibleToUser=true] + View + TextView[text="查看订单"][vid="dialog_button_positive"]', //261117，弹窗，每个用户每月仅可购买2张，请检查您的已支付或待支付订单[OS001028]，取消"
            '[vid="dialog_content"][text*="仅可购买1张" || text^="每个用户每月仅可购买2张" || text^="每个用户每日仅可购买1张" ] <<n * +n * > [vid="dialog_button_negative"][text="取消"]',
            'TextView[vid="dialog_content"][text*="仅可购买1张" || text^="每个用户每月仅可购买2张" || text^="每个用户每日仅可购买1张" ] < ScrollView +n LinearLayout > @TextView[vid="dialog_button_negative"][clickable=true][visibleToUser=true][text="取消"] +2 TextView[text="查看订单"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '太火爆了，确认',
      desc: '260101',
      rules: [
        {
          matches: [
            '[vid="dialog_content"][text*="火爆"] < * +n * > [vid="dialog_button_positive"][text="确认"]',
          ],
          actionCd: 0,
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 9,
      name: '抢购网络太堵啦，确定',
      desc: '260126',
      rules: [
        {
          matches: [
            '[vid="dialog_content"][text^="现在网络太堵啦" || text*="请稍后再试一次吧"] <<n * +n * > [vid="dialog_button_positive"][text="确定"]',
          ],
          actionCd: 0,
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.alipay.mobile.nebulacore.ui.H5Activity'],
        },
      ],
    },
    {
      key: 10,
      name: '加载失败，返回',
      desc: '261108',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.nebulacore.ui.H5Activity',
          matches:
            'WebView[text="加载失败"] > Image + TextView + Button[text="返回"][clickable=true][visibleToUser=true]', //261108，加载失败，返回，多半是网络问题
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，更新，暂不更新',
      desc: '261101',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.sunshineupgrade.UpgradeActivity',
          matches:
            'LinearLayout > TextView[text="更新内容"] +n LinearLayout > @TextView[text="暂不更新"][vid="btn_dialog_update_no"][clickable=true][visibleToUser=true] + TextView[text="立即更新"]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，更新内容，暂不更新',
      desc: '261107',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds: '.loading.LoadingActivity',
          matches:
            'LinearLayout > TextView +(2,4) LinearLayout > @TextView[text="暂不更新"][vid="btn_dialog_update_no"][clickable=true][visibleToUser=true] + TextView[text="立即更新"][vid="btn_dialog_update_yes"]',
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，隐私协议更新',
      desc: '261207',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: '.sunshineservice.privacy.PrivacyActivity',
          matches:
            'LinearLayout > TextView[vid="tv_user_secret_agreement"] + LinearLayout > TextView[vid="tv_cancel"] + TextView[vid="tv_ensure"][vid="tv_ensure"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
