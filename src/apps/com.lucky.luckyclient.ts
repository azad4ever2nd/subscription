import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.lucky.luckyclient',
  name: '瑞幸咖啡',
  groups: [
    {
      key: 1,
      name: '弹窗，协议，同意',
      desc: '261228',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.lucky.luckincoffee.splash.SplashActivity',
          matches:
            'LinearLayout > TextView[vid="tv_launch_tip_content"] +n LinearLayout > TextView[vid="tv_splash_launch_dis_agree"][text.length=7] + TextView[vid="tv_launch_tip_btn"][text="同意"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '立即更新',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.luckin.commclient.update.UpdateActivity',
          matches: '*[index=1] <n * + [vid="dismiss_btn"]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，获取地理位置权限，拒绝 或 同意',
      desc: '261129',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.lucky.luckincoffee.MainActivity',
          matches:
            'LinearLayout > TextView[text*="地理位置权限"] + LinearLayout > TextView[text="拒绝"][vid="btn_permission_refuse"][clickable=true] + View + TextView[text="同意"][vid="btn_permission_agree"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
