import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ygkj.chelaile.standard',
  name: '车来了',
  groups: [
    {
      key: 1,
      name: '弹窗，出行提醒，我已知晓',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'cn.net.chelaile.android.app.busline.SpecialAlertDialog',
          matches:
            'LinearLayout > LinearLayout > TextView[text*="我已知晓"][vid="cll_common_icon_dialog_btn_positive"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '占位2',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'cn.net.chelaile.android.app.busline.SpecialAlertDialog',
          matches:
            'LinearLayout > LinearLayout > TextView[text*="我已知晓"][vid="cll_common_icon_dialog_btn_positive"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 3,
      name: '占位3',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'cn.net.chelaile.android.app.busline.SpecialAlertDialog',
          matches:
            'LinearLayout > LinearLayout > TextView[text*="我已知晓"][vid="cll_common_icon_dialog_btn_positive"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，开启通知权限，暂不开启',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'dev.xesam.chelaile.app.module.PanelHostActivity',
          matches:
            'LinearLayout > TextView[text="开启通知权限"] +2 LinearLayout > @TextView[text="暂不开启"][vid="cll_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
    {
      key: 5,
      name: '占位5',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'dev.xesam.chelaile.app.module.PanelHostActivity',
          matches:
            'LinearLayout > TextView[text="开启通知权限"] +2 LinearLayout > @TextView[text="暂不开启"][vid="cll_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
    {
      key: 6,
      name: '占位6',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'dev.xesam.chelaile.app.module.PanelHostActivity',
          matches:
            'LinearLayout > TextView[text="开启通知权限"] +2 LinearLayout > @TextView[text="暂不开启"][vid="cll_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，开启定位权限，取消',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'dev.xesam.chelaile.app.module.transit.TransitStrategyActivity',
          matches:
            'LinearLayout > TextView[text="开启定位权限"][vid="cll_common_icon_dialog_title"] +2 LinearLayout > @TextView[text="取消"][vid="cll_common_icon_dialog_btn_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
    {
      key: 8,
      name: '占位8',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'dev.xesam.chelaile.app.module.transit.TransitStrategyActivity',
          matches:
            'LinearLayout > TextView[text="开启定位权限"][vid="cll_common_icon_dialog_title"] +2 LinearLayout > @TextView[text="取消"][vid="cll_common_icon_dialog_btn_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
    {
      key: 9,
      name: '占位9',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'dev.xesam.chelaile.app.module.transit.TransitStrategyActivity',
          matches:
            'LinearLayout > TextView[text="开启定位权限"][vid="cll_common_icon_dialog_title"] +2 LinearLayout > @TextView[text="取消"][vid="cll_common_icon_dialog_btn_negative"][clickable=true][visibleToUser=true] + TextView[text="去开启"]',
        },
      ],
    },
  ],
});
