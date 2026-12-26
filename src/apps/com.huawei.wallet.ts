import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.wallet',
  name: '华为钱包',
  groups: [
    {
      key: 1,
      name: '发现新版本',
      desc: '',
      rules: [
        {
          matches: ['[text="发现新版本"] <<2 * +2 * >2 [text="以后再说"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.updatesdk.service.otaupdate.AppUpdateActivity',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '开启通知',
      desc: '',
      rules: [
        {
          matches: [
            '@[vid="iv_notification_close"][desc="关闭"] + [vid="tv_notification_title"]',
          ],
          fastQuery: true,
          resetMatch: 'app',
          activityIds: ['com.huawei.wallet.view.MainActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '定位权限',
      desc: '',
      rules: [
        {
          matches: [
            '[vid="location_tip_title"][text*="位置权限"] <<5 * + [vid="button_layout"] > [vid="cancel"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.huawei.pay.ui.PermissionsActivity'],
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，当前参与人数较多，请稍后重试。知道了',
      desc: '261223',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.huawei.nfc.carrera.ui.bus.opencard.BindBusCardAddActivity',
          matches:
            'TextView[text="当前参与人数较多，请稍后重试。"] <<n ScrollView + LinearLayout > Button[text="知道了"][vid="ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，是否每次使用华为钱包都自动开启 NFC？，取消',
      desc: '261226',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.huawei.nfc.NFCEntranceActivity',
          anyMatches: [
            'TextView[vid="msg"][text="为方便您使用，是否每次使用华为钱包都自动开启 NFC？"] < LinearLayout < ScrollView + LinearLayout > @Button[text="取消"][vid="cancel"] + View + Button[text="确定"][vid="ok"][visibleToUser=true]',
          ],
        },
      ],
    },
  ],
});
