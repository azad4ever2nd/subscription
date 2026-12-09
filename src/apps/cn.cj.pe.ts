import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'cn.cj.pe',
  name: '139邮箱',
  groups: [
    {
      key: 1,
      name: '弹窗，我已阅读并同意，确定登录',
      desc: '261209',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.mail139.account.login.activity.LoginActivity',
          matches:
            'LinearLayout > TextView[vid="tv_protocol"] + ImageView + LinearLayout > Button + View + Button[text="确定登录"][vid="right_btn"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，趣玩AI，X掉',
      desc: '261209',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.activity.MessageList',
          matches:
            'RelativeLayout > ImageView[vid="iv"] + ImageView[vid="btn"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，开启139邮箱通知，X掉',
      desc: '261209',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.activity.MessageList',
          matches:
            'TextView[text="开启139邮箱通知"] < LinearLayout + RelativeLayout > ImageView[vid="close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 4,
      name: '占位4',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.activity.MessageList',
          matches:
            'TextView[text="开启139邮箱通知"] < LinearLayout + RelativeLayout > ImageView[vid="close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '占位5',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.activity.MessageList',
          matches:
            'TextView[text="开启139邮箱通知"] < LinearLayout + RelativeLayout > ImageView[vid="close"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，领奖详情，我已了解',
      desc: '261209',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.mail139.common.module.admarket.AdWebViewActivity',
          matches:
            'Dialog > View > View > @TextView[text="我已了解"][clickable=true][visibleToUser=true] + Image[text="wV0oqIyVxieWzUDyqRYK8nxUu51l2VkUYQD+ApgVJy796bcDAAAAAElFTkSuQmCC"]',
        },
      ],
    },
    {
      key: 7,
      name: '占位7',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.mail139.common.module.admarket.AdWebViewActivity',
          matches:
            'Dialog > View > View > @TextView[text="我已了解"][clickable=true][visibleToUser=true] + Image[text="wV0oqIyVxieWzUDyqRYK8nxUu51l2VkUYQD+ApgVJy796bcDAAAAAElFTkSuQmCC"]',
        },
      ],
    },
  ],
});
