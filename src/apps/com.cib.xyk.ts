import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.cib.xyk',
  name: '兴业生活',
  groups: [
    {
      key: 1,
      name: '定位服务',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.cib.fintech.activity.MainActivity',
          matches:
            '[vid="mobile_web_dialog_title"][text="定位服务"] +n * > [text="知道了"]',
        },
      ],
    },
    {
      key: 2,
      name: '新版本，以后再说',
      desc: '260426',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.cib.fintech.activity.MainActivity',
          matches:
            '[vid="mobile_kits_txt_title"][text*="版本" || text*="更新"] < * +n * [vid="btn_neg"][text="以后再说"]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，修改密码，暂不修改，不要再提醒我',
      desc: '261231',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.cib.fintech.activity.MainActivity',
          matches:
            'LinearLayout > TextView[text="立即修改"] + TextView[text="暂不修改"] + TextView[text="不要再提醒我"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，您已选择不再提醒，确定',
      desc: '261231',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.cib.fintech.activity.MainActivity',
          matches:
            'LinearLayout > LinearLayout > TextView[text="确定"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，66积分消费返现，X掉',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cib.fintech.activity.MainActivity',
          matches:
            'RelativeLayout[vid="mobile_widget_id_middle_dialog"] > RelativeLayout + ImageView[clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
