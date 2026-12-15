import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.android.settings',
  name: '设置',
  groups: [
    {
      key: 1,
      name: '启用百度输入法',
      desc: '',
      rules: [
        {
          fastQuery: true,
          actionMaximum: 1,
          resetMatch: 'app',
          matches: [
            '[text="百度输入法"] <<n [vid="head"] + [vid="end"] > [vid="enable_mode"][text="未启用"]',
          ],
          activityIds: ['com.android.settings.SubSettings'],
        },
      ],
    },
    {
      key: 2,
      name: '注意，必须将手机解锁才能运行此应用',
      desc: '260227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches: [
            '[vid="message"][text="注意：重新启动后，您必须将手机解锁才能运行此应用"] <<n * + * > [id="android:id/button1"][text="确定"]',
          ],
          activityIds: ['com.android.settings.SubSettings'],
        },
      ],
    },
    {
      key: 3,
      name: '启用百度输入法，风险提示',
      desc: '260227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches: [
            '[vid="alertTitle"][text="风险提示"] <<n * +n * > [id="android:id/button2"][text="确定"]',
          ],
          activityIds: ['com.android.settings.SubSettings'],
        },
      ],
    },
    {
      key: 4,
      name: 'WIFI 网络详情，确定',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.SubSettings',
          matches:
            'FrameLayout[vid="action_bar_container"] > ViewGroup[vid="action_bar"] > LinearLayout > Button + FrameLayout + Button[id="android:id/button2"][desc="确定"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '开启位置服务，打开',
      desc: '260329，小米华为',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches: [
            '[id="android:id/title"][text="开启位置服务" || text="访问我的位置信息"] <<n * +n * [id="android:id/switch_widget"][checked=false]',
          ],
          activityIds: 'com.android.settings.Settings$LocationSettingsActivity',
        },
      ],
    },
    {
      key: 6,
      name: '开启位置服务，打开后返回',
      desc: '260515，华为小米，华为没有@[vid="up"]',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          preKeys: [5],
          activityIds: 'com.android.settings.Settings$LocationSettingsActivity',
          matches:
            '@[desc="返回" || desc="向上导航"] <<n * + * [id="android:id/title"][text="开启位置服务" || text="访问我的位置信息"] < * +n * > [id="android:id/switch_widget"][checked=true]',
        },
      ],
    },
    {
      key: 7,
      name: '连接与共享，自动打开NFC',
      desc: '261215，小米',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.android.settings.Settings$WirelessSettingsActivity',
          anyMatches: [
            'TextView[vid="summary"][text="允许手机在接触其他设备时交换数据"] - TextView[vid="switch_text"][text="NFC"][visibleToUser=true] < RelativeLayout + Switch[id="android:id/switch_widget"][checkable=true][checked=false][visibleToUser=true]', //261215，
            //'[vid="switch_text"][text="NFC"] + [vid="summary"][text="允许手机在接触其他设备时交换数据"] <n RelativeLayout + Switch[id="android:id/switch_widget"][checkable=true][checked=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '连接与共享，自动打开NFC后，返回',
      desc: '261215，小米',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.android.settings.Settings$WirelessSettingsActivity',
          anyMatches: [
            '@ImageView[vid="up"][desc="返回"][clickable=true][visibleToUser=true] <<n FrameLayout + FrameLayout >n Switch[id="android:id/switch_widget"][checkable=true][checked=true][visibleToUser=true] - RelativeLayout > TextView[vid="switch_text"][text="NFC"][visibleToUser=true] + TextView[vid="summary"][text="允许手机在接触其他设备时交换数据"][visibleToUser=true]', //261215
            //'@[vid="up"][desc="返回"] <<n * + * [id="android:id/switch_widget"][checked=true] - * > [vid="switch_text"][text="NFC"]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '设置网络，完成',
      desc: '260523',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.android.settings.wifi.dialog.WifiSettingsDialogActivity',
          matches:
            '[id="android:id/title"][text="设置网络"] + * [id="android:id/back_button"][text="完成"]',
        },
      ],
    },
    {
      key: 10,
      name: '设置，USB用于，仅限充电',
      desc: '261028',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.connecteddevice.usb.UsbModeChooserActivity',
          matches:
            'TextView[text="USB 用于"][vid="alertTitle"] < LinearLayout + ScrollView @LinearLayout[clickable=false][visibleToUser=true] > ImageView[vid="icon"] + TextView[vid="title"][text="仅限充电"]', //text="传输文件"
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，点击确定将会停用，确定 ',
      desc: '261202',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.CleanSubSettings',
          anyMatches: [
            'TextView[text^="点击“确定”将会停用"][id="android:id/message"] <<n FrameLayout + LinearLayout > LinearLayout > Button[text="取消"][id="android:id/button2"] + Button[text="确定"][id="android:id/button1"]', //261202，弹窗，点击确定将会停用，确定
          ],
        },
      ],
    },
  ],
});
