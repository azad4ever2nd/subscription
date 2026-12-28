import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.lbe.security.miui',
  name: '权限管理服务',
  groups: [
    {
      key: 1,
      name: '弹窗，已拒绝，不再提醒，保持提醒',
      desc: '261228',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.miui.privacy.clipboard.ClipboardTipActivity',
          matches:
            'LinearLayout > TextView + TextView[text="不再提醒"][vid="btn_top_end"] + TextView[text="保持提醒"][vid="btn_bottom_start"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
