import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'ctrip.android.view',
  name: '携程旅行',
  groups: [
    {
      key: 1,
      name: '升级或新版本',
      desc: '新版本@[vid="a"][desc="关闭"] - * > [vid="a"][text*="新版本"] 整合 立即升级',
      rules: [
        {
          anyMatches: [
            '[vid="a"][text*="新版本" || text*="升级"] <<n * + [vid="a"][desc="关闭"]',
          ],
          actionMaximum: 2,
          resetMatch: 'match',
          activityIds: [
            'ctrip.android.publicproduct.home.business.activity.CtripHomeActivity',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '618弹窗',
      desc: '260804',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'ctrip.android.publicproduct.home.business.activity.CtripHomeActivity',
          anyMatches: [
            '@ImageView[clickable=true][visibleToUser=true][vid="a"] < RelativeLayout + RelativeLayout >n ImageView[desc="广告素材"]',
            'RelativeLayout > RelativeLayout[vid="a"] - RelativeLayout > ImageView[vid="a"]',
            '@[vid="a"][clickable=true] < * + *[vid="a"] [text="立刻领取"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '开启推送通知',
      desc: '260810',
      rules: [
        {
          anyMatches: [
            'View > @Image[clickable=false][visibleToUser=true] - View > TextView[text="去开启"]',
            '[text="去开启"] < * + Image',
          ],
          resetMatch: 'match',
          activityIds: ['ctrip.android.view.h5v2.view.H5Container'],
        },
      ],
    },
    {
      key: 4,
      name: '签到',
      desc: '260814，添加clickable=true，两台手机布局不同',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches: [
            'WebView >(8,10) View > TextView[id="signBtnInModal"][text="立即签到"][clickable=true][visibleToUser=true]',
            'View > View > View > TextView[id="signBtnInModal"][clickable=false][text="立即签到"]',
            '[id="NotificationModal"] +2 * [id="signBtnInModal"][text="立即签到"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '签到后弹窗',
      desc: '260601，解决clickable bug',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [4],
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches: [
            '[id="popup_bg-id"] <n * +n TextView[text=""][childCount=0][clickable=true][visibleToUser=true]',
            '[id="popup_bg-id"] <<n * +n TextView[text=""][childCount=0][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '确定退出吗，x掉',
      desc: '26/6/7',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches:
            'View > Image + View + View > @[text="继续退出"] + [text="去淘宝闪购"]',
        },
      ],
    },
    {
      key: 7,
      name: '升级，开心收下',
      desc: '260624',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches: 'View > View > View > TextView[text="开心收下"]',
        },
      ],
    },
    {
      key: 8,
      name: '签到页面，左上角，立即领取',
      desc: '260807',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [5],
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches:
            'View > @View[clickable=false][visibleToUser=true] > TextView[text^="+"] + View > TextView[text="立即领取"]',
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，开启签到提醒，X掉 或 退出',
      desc: '260905',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'ctrip.android.view.h5v2.view.H5Container',
          anyMatches:
            'WebView[text="携程会员签到"] > View > View > View > @Image[clickable=true][visibleToUser=true] + Image[text="头图"] + View > TextView[text="继续退出"][clickable=true][visibleToUser=true] + TextView[text="提醒我"]',
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，谨防诈骗，知道了',
      desc: '261226',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.h5v2.view.H5Container',
          matches:
            'Dialog > TextView[text^="谨防诈骗，郑重提醒"] +n View > TextView[text="知道了"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 11,
      name: '勾选同意',
      desc: '261227',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.h5v2.view.H5Container',
          matches:
            'View > CheckBox[checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 12,
      name: '占位12',
      desc: '261227',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.h5v2.view.H5Container',
          matches:
            'View > CheckBox[checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 13,
      name: '发现一波红包，一键领取，X掉',
      desc: '260525',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'ctrip.android.reactnative.preloadv2.CRNBaseActivityV2',
          anyMatches: '[desc="一键领取"] <n * + @*[clickable=true] > ImageView',
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，联名卡，立即领取，X掉',
      desc: '261118',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'ctrip.android.reactnative.preloadv2.CRNBaseActivityV2',
          matches:
            'ViewGroup > ImageView + @ViewGroup[clickable=false][visibleToUser=true] > TextView[text.length=1][clickable=false][visibleToUser=true] < ViewGroup + ViewGroup > ViewGroup > TextView[text="立即领取"]',
        },
      ],
    },
  ],
});
