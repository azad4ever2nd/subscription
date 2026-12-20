import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.hwid',
  name: 'HMS Core',
  groups: [
    {
      key: 1,
      name: '弹窗，发送通知，禁止1',
      desc: '261220',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: [
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity1',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity2',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity3',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity4',
          ],
          matches:
            'TextView[id="android:id/alertTitle"][text*="发送通知"] < LinearLayout < LinearLayout +2 LinearLayout[id="android:id/buttonPanel"] > LinearLayout > Button[id="android:id/button2"][text="禁止"]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，发送通知，禁止2',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity1',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity2',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity3',
            'com.huawei.hms.runtimekit.stub.HMSKitSingleInstanceCoreTransparentActivity4',
          ],
          matches:
            'TextView[id="android:id/alertTitle"][text*="发送通知"] < LinearLayout < LinearLayout + FrameLayout + LinearLayout > LinearLayout > @Button[text="禁止"][id="android:id/button2"][clickable=true][visibleToUser=true] + Button[text="允许"][id="android:id/button1"][clickable=true]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，支付成功，返回商户',
      desc: '261220',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionDelay: 1500,
          activityIds: [
            'com.huawei.hms.runtimekit.stub.HMSKitStandardC2TransparentActivity1',
            'com.huawei.hms.runtimekit.stub.HMSKitStandardC2TransparentActivity2',
            'com.huawei.hms.runtimekit.stub.HMSKitStandardC2TransparentActivity3',
            'com.huawei.hms.runtimekit.stub.HMSKitStandardC2TransparentActivity4',
          ],
          matches:
            'TextView[text="支付成功"][id="com.huawei.hms.paymentservice:id/pay_result_success_desc"] <<n ScrollView + RelativeLayout > Button[text="返回商户"][id="com.huawei.hms.paymentservice:id/pay_result_ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
