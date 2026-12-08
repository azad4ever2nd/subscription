import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.antfortune.wealth',
  name: '蚂蚁财富',
  groups: [
    {
      key: 1,
      name: '弹窗，内测更新，X掉',
      desc: '260829',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.alipay.mobile.quinox.LauncherActivity',
          matches:
            'FrameLayout > ImageView + ImageView[clickable=true][visibleToUser=true][id="com.alipay.mobile.android.security.upgrade:id/update_cancel_tv"]',
        },
      ],
    },
    {
      key: 2,
      name: '本月不再提示',
      desc: '260601',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          matches: '@CheckBox[checked=false] + [text="本月不再提示"]',
        },
      ],
    },
    {
      key: 3,
      name: '转出提示，继续转出',
      desc: '260601',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          matches:
            'CheckBox[checked=true] + [text="本月不再提示"] +n [text="继续转出"]',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，财运红包，X掉',
      desc: '260802，',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          matches:
            '@TextView[clickable=true][visibleToUser=true] < View +2 TextView[text="已学习，去使用"]', //财运红包
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，体验金领取成功,立即攒下',
      desc: '261201，换textview就是X掉',
      rules: [
        {
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > View > @TextView[clickable=true][visibleToUser=true] - View > TextView[text="体验金领取成功"] +n TextView[text="立即攒下"][clickable=true][visibleToUser=true]', //261201，弹窗，体验金领取成功
            'Dialog > View > View > TextView[clickable=true][visibleToUser=true] - View > TextView[text="体验金领取成功"] +n TextView[text="立即攒下"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，获得体验金，X掉',
      desc: '260904',
      rules: [
        {
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          matches:
            '@Image[clickable=true][visibleToUser=true] < View + View TextView[text="转入余额宝(元)"]',
        },
      ],
    },
    {
      key: 7,
      name: '完成',
      desc: '261113',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'WebView > View > TextView[text="申请提交成功"] +n Button[text="立即领取"][clickable=true][visibleToUser=true]', //261113，提交申请后，有优惠领取
            'TextView[text="申请提交成功"] <<n RelativeLayout + LinearLayout >n FrameLayout > TextView[text="完成"][id="com.alipay.multiplatform.phone.xriver_integration:id/textView_rightButton1"][clickable=true][visibleToUser=true]', //261113，提交申请后，领取优惠后，再完成
            //'FrameLayout > TextView[text="完成"][id="com.alipay.multiplatform.phone.xriver_integration:id/textView_rightButton1"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '体验金，立即领取，去使用',
      desc: '261208',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'WebView > View > TextView[text="申请提交成功"] +n TextView[text="支付有礼"] +  TextView[text$="元财运红包"] + Button[text="立即领取"][clickable=true][visibleToUser=true]', //261208，余额宝转出成功后，送的财运红包，立即领取
            'WebView > View > TextView[text="申请提交成功"] +n TextView[text="支付有礼"] +  TextView[text$="元财运红包"] + Button[text="去使用"][clickable=true][visibleToUser=true]', //261208，余额宝转出成功后，送的财运红包，去使用
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="余额宝体验金"] + Button[text="立即领取"][clickable=true][visibleToUser=true]', //261201，余额宝转出成功后，送的体验金，立即领取
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="余额宝体验金"] + Button[text="去使用"][clickable=true][visibleToUser=true]', ////261201，余额宝转入成功后，送的体验金，立即领取后，去使用
          ],
        },
      ],
    },
  ],
});
