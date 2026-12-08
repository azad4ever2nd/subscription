import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.unionpay.tsmservice.mi',
  name: '银联可信服务安全组件小米版本',
  groups: [
    {
      key: 1,
      name: '弹窗，交易尚未完成，确定放弃？确定',
      desc: '261208',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.unionpay.uppay.PayActivity',
          matches:
            'LinearLayout > TextView[text="交易尚未完成，确定放弃？"][vid="tv_dialog_title"] + LinearLayout > RelativeLayout > TextView[text="确定"][vid="btn_ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
