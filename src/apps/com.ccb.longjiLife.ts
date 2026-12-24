import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.ccb.longjiLife',
  name: '建行生活',
  groups: [
    {
      key: 1,
      name: '弹窗，更新，X掉 或 暂不升级',
      desc: '261125',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.MainActivity',
          matches:
            'LinearLayout > @ImageButton[vid="btn_update_download_cancel"][clickable=true][visibleToUser=true] - LinearLayout > LinearLayout > Button[vid="btn_update_cancel"][clickable=true][visibleToUser=true] + Button[vid="btn_update_confirm"]',
        },
      ],
    },
    {
      key: 2,
      name: '每日签到，成功了',
      desc: '261224，添加首页签到成功',
      rules: [
        {
          actionCd: 500,
          resetMatch: 'match',
          excludeMatches: 'View > View > [text="7天签到礼包"]',
          activityIds: 'com.ccb.longjiLife.MainActivity',
          anyMatches: [
            'WebView[text="签到有礼"] > View > @TextView[text="确定"][clickable=true] + View[clickable=true][visibleToUser=true] > Image[text="HHQmSr8qjmYAAAAASUVORK5CYII="]', //261224，新布局
            'View > View > TextView[text="签到成功"] +3 TextView[text="确定领取"] + TextView',
            'View > TextView +n TextView[text="知道了"][clickable=false]',
            'View > TextView +n TextView[text="知道了"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '签到成功奖励弹窗，',
      desc: '260915',
      rules: [
        {
          resetMatch: 'match',
          excludeMatches: 'View > View > [text="7天签到礼包"]',
          matches:
            '[text="签到成功"] + [text^="奖励8选1" || text$="领取"] +n [text="确定领取"] + TextView[index=parent.childCount.minus(1)]',
          activityIds: 'com.ccb.longjiLife.MainActivity',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗',
      desc: '251118',
      rules: [
        {
          resetMatch: 'match',
          matches: '[id="app"] >2 *[index=1][childCount=2] > Image[index=1]',
          activityIds: 'com.ccb.longjiLife.MainActivity',
        },
      ],
    },
    {
      key: 5,
      name: '建行生活授权',
      desc: '261114',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: '.MainActivity',
          anyMatches: [
            'View > TextView[text="免责声明"] +(6,9) TextView[text="若未勾选，在15天后再次提示"] + TextView[text="返回"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]', //261114，建行生活授权，我知道了
            'WebView[text="授权页"] > View > View > CheckBox[checked=false][visibleToUser=true][clickable=true]', //261114，建行生活授权，勾选同意
            'WebView[text="授权页"] > View > View > CheckBox[checked=true][visibleToUser=true][clickable=true] +2 Button[text="授权并登录"][clickable=true][visibleToUser=true]', //261114，建行生活授权，勾选同意，登录
          ],
        },
      ],
    },
    {
      key: 6,
      name: '0元抢',
      rules: [
        {
          matches: '[text="0元抢"]',
          actionCd: 0,
          resetMatch: 'match',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 7,
      name: '活动太火爆了',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 0,
          matches: '[text^="活动太火爆"] +3 * > [text="知道了"]',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 8,
      name: '优惠券已抢光',
      desc: '',
      rules: [
        {
          action: 'back',
          resetMatch: 'match',
          matches: '[text^="优惠券已抢光"] +3 * > [text="知道了"]',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 9,
      name: '已抢光',
      desc: '260831，排除 低碳挑战， [text*="欢乐周末惠"] <<n * +n * > [text="已抢光"]',
      rules: [
        {
          action: 'back',
          resetMatch: 'match',
          excludeMatches: 'TextView[text="低碳挑战"]',
          matches: '[text="已抢光"]',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 10,
      name: '未中奖，弹窗',
      desc: 'D',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: ['[text="cancel.ca07b919"]'],
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 11,
      name: '低碳生活，一键收取',
      desc: '261113，增加 弹窗，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 2000,
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'WebView[text="低碳生活"] > View > Image[text="oneKey"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '弹窗2',
      desc: '251205,D，匹配规则是图形按钮',
      rules: [
        {
          resetMatch: 'match',
          matches:
            '[text="NWJ6tc6mwaKQfgbADXAJPIxaVNUQJguwpoNgAy0x2ew8SgXab+AzNTubJfuAmp7HtQL5K8AARxBdk+5zMOgAAAAASUVORK5CYII="]',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 13,
      name: '占位13，财富会员，中间横幅，社保卡活动，身份信息验证',
      desc: 'D，261014，冲突14，',
      rules: [
        {
          actionCd: 500,
          resetMatch: 'match',
          anyMatches: [
            'View > TextView[text="身份信息验证"] +n CheckBox[checked=false][visibleToUser=true]',
            '[text="身份信息验证"] +n CheckBox[checked=false]',
            //规则备份
            //name: '占位12，财富会员，中间横幅，社保卡活动',
            //desc: 'D，260114，整合12，13，16',
            //actionCd: 100,
            //'[text="身份信息验证"] +n CheckBox[checked=false]',
            //'[text="身份信息验证"] +n [text="loginBtn.f302f730"]', //规则12
            //'[text*="活动期间每周三15:00起开放报名领券入口"] <<n * + [text="NWJ6tc6mwaKQfgbADXAJPIxaVNUQJguwpoNgAy0x2ew8SgXab+AzNTubJfuAmp7HtQL5K8AARxBdk+5zMOgAAAAASUVORK5CYII="]', //规则 13
            //'[text="温馨提示"] + [text*="报名人数已满" || text="今日报名人数已满，您可下个领券日再来~" || text^="活动期间每周三"] + * > [text="好的"]', //规则 13
            //'[text="温馨提示"] + * > [text="好的"]', //规则12
          ],
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，建行社保卡活动，公告，X掉',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          action: 'clickCenter',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'View > View > TextView[text="尊敬的客户："] +n TextView[text.length=0][clickable=true][visibleToUser=true]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View >n @Image[visibleToUser=true][clickable=true][text="NWJ6tc6mwaKQfgbADXAJPIxaVNUQJguwpoNgAy0x2ew8SgXab+AzNTubJfuAmp7HtQL5K8AARxBdk+5zMOgAAAAASUVORK5CYII="] - View >n TextView[text*="建行社保福利日" || text^="尊敬的客户"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '财富会员，中间横幅，社保卡活动，身份信息验证，勾选同意',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 300,
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[checked=false][visibleToUser=true]',
            'View > View > CheckBox[checked=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '建行社保卡，勾选同意后，立即参与',
      desc: '260806',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          action: 'clickCenter',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[checked=true] +2 CheckBox[checked=true] +2 Image[visibleToUser=true][text="loginBtn.f302f730"]',
            'View > View > CheckBox[checked=true][visibleToUser=true] +n CheckBox[checked=true][visibleToUser=true] +n Image[text="loginBtn.f302f730"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，建行社保卡活动，好的',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          action: 'clickCenter',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'Dialog > TextView[text="温馨提示"] +n View > Button[text="好的"][clickable=true][visibleToUser=true]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > Dialog > View > Button[text="好的"][visibleToUser=true]',
            'Dialog > TextView[text="温馨提示"] + TextView + View > Button[text="好的"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '低碳挑战，领取奖励',
      desc: '261025',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          matches:
            'ListView View > TextView[text="领取奖励"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，低碳挑战，领取成功，X掉',
      desc: '261202',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.ccb.cloudmerchant.view.WebViewActivity',
          anyMatches: [
            'View > View > @TextView[text="立即体验"][clickable=true][visibleToUser=true] + CheckBox[checked=true][visibleToUser=true][clickable=true] +n CheckBox[checked=true][visibleToUser=true][clickable=true]', //261117，弹窗，开启低碳之旅，立即体验
            'View > View > TextView[text*="上线通知"] +2 TextView[text.length=0][clickable=true][visibleToUser=true]',
            'View > View > TextView[text$="公告"] + TextView[text.length>1] + TextView[text=""][clickable=true][visibleToUser=true]', //261113，升级公告，X掉
            'View > View > Image - View > TextView[text="龙积分"] + TextView[text^="+"] +  TextView[text="确认领取"][clickable=true][visibleToUser=true]', //261117，弹窗，有龙积分待领取
            'View > TextView[text^="已领取" && text$="龙积分"] + Image[text="close.a59259d0"][clickable=true][visibleToUser=true]', //261202，弹窗，已领取龙积分，X掉
            'View > Button[text="查看积分"] + Image[text="close.c2f29ee4"][clickable=true][visibleToUser=true]',
            'View > Button[text="查看积分"] + Image[text="close.c2f29ee4"][clickable=false][visibleToUser=true]',
            'Dialog > TextView[text="任务领取成功"] + View > Button[text="确认"]', //261104，领取任务
            'View > View > TextView[text*="通知"] +n TextView[index=parent.childCount.minus(1)][text=""][clickable=true][visibleToUser=true]', //261130，弹窗，活动通知，X掉
          ],
        },
      ],
    },
  ],
});
