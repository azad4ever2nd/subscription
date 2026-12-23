import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'cn.com.cmbc.newmbank',
  name: '民生银行',
  groups: [
    {
      key: 1,
      name: '隐私政策，同意并继续',
      desc: '260601',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'cn.com.cmbc.newmbank.privacy.PrivacyPolicyActivity',
          matches:
            '[text="隐私政策"] +n * > [vid="btn_privacy_policy_agree"][text="同意并继续"]',
        },
      ],
    },
    {
      key: 2,
      name: '打开消息通知',
      desc: '260915',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: 'cn.com.cmbc.newmbank.activity.MainActivity',
          anyMatches: [
            'TextView[text="下次再说"][vid="tv_alert_msg_cancel"] -n TextView[text^="为了用卡安全" || text*="请打开消息通知"] <n LinearLayout + ImageView[vid="iv_alert_msg_close"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: 'V+任务，每月一次，去完成',
      desc: '260201，',
      rules: [
        {
          matches: [
            '[text^="每月一次" && text$="产品浏览"] < * +2 [text="去完成"]',
          ],
          resetMatch: 'match',
          activityIds: ['cn.com.cmbc.newmbank.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 4,
      name: 'V+任务领卡券',
      desc: '251206,整合浏览任务完成',
      rules: [
        {
          anyMatches: [
            '[text="4Sf0Hfm7X8Ar14i2VC1FrsAAAAASUVORK5CYII="] <<n * + * > [text="wG3E8rLbFftjgAAAABJRU5ErkJggg=="]',
            '[vid="tv_countdown_over"][text*="任务完成"]',
          ],
          activityIds: ['cn.com.cmbc.newmbank.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 5,
      name: '民生V+任务，抽奖',
      desc: '260202',
      rules: [
        {
          matches: [
            '@Image < * + [text="您还有1次抽奖机会"] + * > [text=" 我的奖品"]',
          ],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: ['cn.com.cmbc.newmbank.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 6,
      name: 'V+任务完成，抽奖结果弹窗',
      desc: '260201',
      rules: [
        {
          matches: ['[text^="恭喜获奖"] + [text="开心收下"]'],
          resetMatch: 'match',
          activityIds: ['cn.com.cmbc.newmbank.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 7,
      name: '复制券码弹窗',
      desc: '260117',
      rules: [
        {
          matches: [
            '[text="提示"] + [text^="兑换码已复制成功"] + * > [text="确定"]',
          ],
          resetMatch: 'match',
          activityIds: ['cn.com.cmbc.newmbank.activity.WebViewActivity'],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，阅读全部内容，已阅读并同意',
      desc: '261223',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.activity.WebViewActivity',
          matches:
            'LinearLayout > TextView[text="请滑动至页面底部完整阅读全部内容"][vid="btn_tips"] + LinearLayout > TextView[text="不同意"] + TextView[text="已阅读并同意"][vid="btn_agree1"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
