import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'mark.via',
  name: 'Via',
  groups: [
    {
      key: 1,
      name: '允许网站打开 * 吗？，确定',
      desc: '261129',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          excludeMatches: [
            'WebView[text*="知乎"]', //261129，排除 跳转知乎
            //'WebView[text*="知乎"] >n View > Button[text="App 内打开"]'
          ],
          anyMatches: [
            'LinearLayout > TextView[text^="允许网站打开"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            '[text^="打开" || text^="允许网站打开"] + [text="确定"]',
          ],
          activityIds: ['mark.via.Shell'],
        },
      ],
    },
    {
      key: 2,
      name: '掌上周五红包雨1，立即领取',
      desc: '251220',
      rules: [
        {
          matches: ['[id="app"] > [desc="picture"][index=1]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: ['mark.via.Shell'],
        },
      ],
    },
    {
      key: 3,
      name: '掌上周五红包雨2，有的打开',
      desc: '251220',
      rules: [
        {
          matches: ['[text^="手机安装"] + * > [text="有的，打开"]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: ['mark.via.Shell'],
        },
      ],
    },
    {
      key: 4,
      name: '掌上周五红包雨，立 即 打 开',
      desc: '251220',
      rules: [
        {
          matches: ['[id="invokeButton"][text="立 即 打 开"]'],
          resetMatch: 'match',
          activityIds: ['mark.via.Shell'],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，使用Chrome浏览器，继续',
      desc: '260401',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'mark.via.Shell',
          matches: '[text="Chrome浏览器"] + [desc="继续"][clickable=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，继续使用浏览器',
      desc: '260724',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'mark.via.Shell',
          anyMatches: [
            'View > TextView[text="当前浏览器"] + TextView[clickable=false][visibleToUser=true][text="继续"]',
            '[text="浏览器"] + View > [id="sacs_close"][text="继续"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '是否在app内阅读全文，取消',
      desc: '260518',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'mark.via.Shell',
          matches: '[text^="是否在" && text$="内阅读全文"] + [text="取消"]',
        },
      ],
    },
    {
      key: 8,
      name: '跳登陆弹窗，X掉',
      desc: '260518',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          activityIds: 'mark.via.Shell',
          matches:
            '[id="passportbox"] > [text="kSihFDy2c7KQEqcV0vSv1iGQ+L8m86x4W2K+8EMSAJLbEOIXoCSgCU+SYCSQLwqqW8HQBqAhcNeEiNRhmbxnW87QOhw2nlcotaaZQiK5w4A3V7JjEuNT3vsPDROQfiL6WXsk7gVH1e4vf7EtRwQfjt8JuharvVsHQNM4ykDX94FYhBKOJraAAAAAElFTkSuQmCC"]',
        },
      ],
    },
    {
      key: 9,
      name: 'PDD半价助力，无可用码，弹窗',
      desc: '260703，2台手机布局不同',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: 'mark.via.Shell',
          action: 'clickCenter',
          anyMatches: [
            'Dialog[text="暂无可用码"] > View > Button[clickable=true][visibleToUser=true][text="好的"]',
            'Dialog[text="暂无可用码"] > Button[clickable=true][visibleToUser=true][text="好的"]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: 'PDD半价助力，智能直达说明',
      desc: '260906，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          action: 'clickCenter',
          activityIds: 'mark.via.Shell',
          anyMatches: [
            'View > @View[desc^="立即进入"][clickable=true][visibleToUser=true] > TextView[text^="立即进入"]',
            'Dialog[text="提交失败"] > View > Button[text="OK"][clickable=true][visibleToUser=true]',
            'Dialog[text="站点公告"] > Button[text="我知道了"][clickable=true][visibleToUser=true]',
            'Dialog[text="站点公告"] > TextView[text="站点公告"] +n View > Button[text="我知道了"][clickable=true][visibleToUser=true]',
            'Dialog[text="智能直达说明"] > View > Button[clickable=true][visibleToUser=true][text="开启高效体验"]',
            'Dialog[text="暂无可用码"] > View > Button[clickable=true][visibleToUser=true][text="好的"]',
            'Dialog[text="智能直达说明"] > Button[clickable=true][visibleToUser=true][text="开启高效体验"]',
            'Dialog[text="暂无可用码"] > Button[clickable=true][visibleToUser=true][text="好的"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '安装应用，稍后再说',
      desc: '260911',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'mark.via.Shell',
          matches:
            'View > TextView[text^="安装应用"] + Button[id="installButton"][text="安装应用"] + Button[text="稍后再说"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，我已阅读并关闭窗口',
      desc: '260930，添加 小提示，确定',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: '.Shell',
          anyMatches: [
            'View >  TextView[text="小提示"] +n View > @View[desc="确定"][clickable=true][visibleToUser=true] > TextView[text="确定"]',
            'View > View > @View[desc="我已阅读并关闭窗口"][clickable=true][visibleToUser=true] > TextView[text="我已阅读并关闭窗口"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '星巴克WIFI，连接上网',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: '.Shell',
          matches:
            'View > View > Button[text="连接上网！"][clickable=true][visibleToUser=true][index=parent.childCount.minus(1)]',
        },
      ],
    },
  ],
});
