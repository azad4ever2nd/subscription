import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.android.permissioncontroller',
  name: '权限控制器',
  groups: [
    {
      key: 1,
      name: '弹窗，发送通知？禁止',
      desc: '261214',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.permission.ui.GrantPermissionsActivity',
          matches:
            'TextView[vid="permission_message"][text$="发送通知？"] <<n ScrollView + FrameLayout > LinearLayout > @Button[text="禁止"][vid="permission_deny_button"][clickable=true][visibleToUser=true] + View + Button[text="允许"][vid="permission_allow_button"]',
        },
      ],
    },
  ],
});
