import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'cn.com.spdb.mobilebank.per',
  name: '浦发银行',
  groups: [
    {
      key: 1,
      name: '签到',
      desc: '',
      rules: [
        {
          matches: ['[text="去签到"]'],
          actionMaximum: 5,
          resetMatch: 'match',
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebX5Activity',
        },
      ],
    },
    {
      key: 2,
      name: '收藏基金',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          anyMatches: [
            'TextView[text="更多"] - Image <n View[clickable=true][visibleToUser=true] + @View[clickable=true][visibleToUser=true] > Image + TextView[text="收藏"]', //261210，基金页面，收藏（第2个按钮）
            'TextView[text="收藏"] - Image < @View[clickable=false][visibleToUser=true] <2 View + View > Button[text="定投"] + Button[text="购买"]',
            'View[childCount=3] > @View[clickable=true][index=2][visibleToUser=true] > Image[text=""] + TextView[text="收藏"]', //261119，基金页面，收藏（3个按钮，收藏是第3个）
          ],
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，终止定投计划，终止投资',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            '[text*="确定要终止定投计划吗"] [text="终止投资"]',
            //'[text="交易确认"] <<n * + * [text="确定"]',
            //'[text^="交易确认"] [text="确定"]',
          ],
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，我知道了',
      desc: '261220',
      rules: [
        {
          anyMatches: [
            'Dialog > View > TextView[text="基金模拟体验金"] + TextView[text="点击领取"][clickable=true][visibleToUser=true]', //261220，弹窗，抽奖，点击领取
            'Dialog > View > TextView[text^="兑换码"] + TextView[text="一键复制"][clickable=true][visibleToUser=true]', //261220，弹窗，抽奖，一键复制
            '[text="我知道了"]',
          ],
          resetMatch: 'match',
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageOutLinkActivity',
        },
      ],
    },
    {
      key: 5,
      name: '财篮子签到',
      desc: '260110',
      rules: [
        {
          matches: ['[text="万理财体验金"] + @* + [text^="已累计签到"]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageOutLinkActivity',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，取消关注，确定',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
          anyMatches: [
            'TextView[text*="确定取消关注"] <<n View + View > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261210，弹窗，取消关注
            'WebView > View > View > View[text*="确定取消关注"] > View > View > View > Button[clickable=true][visibleToUser=true][text="确定"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '基金体验金，更换 活动奖励发放',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 5000,
          actionMaximum: 4,
          excludeMatches: [
            'TextView[text="交易确认"] <<n View + View > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261210，弹窗，交易确认，确定
            'View > View + View > RadioButton[text="活动奖励发放至银行卡"][checked=true][visibleToUser=true][clickable=true]', //261210，排除 活动奖励发放至银行卡
            'View > View[text^="选择账户"][clickable=true][visibleToUser=true]',
            //'View > View + View > RadioButton[text="活动奖励发放至银行卡"][checked=false][visibleToUser=true][clickable=true]',
          ],
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
          matches:
            'View > View > TextView[text="活动奖励发放"] + @View[clickable=true][visibleToUser=true] > TextView[text="更换"]',
        },
      ],
    },
    {
      key: 8,
      name: '基金体验金，勾选 活动奖励发放至银行卡',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          //actionMaximum: 1,
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
          excludeMatches: [
            'TextView[text="交易确认"] <<n View + View > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261210，弹窗，交易确认，确定
            'View > View + View > RadioButton[text="活动奖励发放至银行卡"][checked=true][visibleToUser=true][clickable=true]', //261210，排除 活动奖励发放至银行卡
            'View > View[text^="选择账户 关闭" && text*="余额"][clickable=true][visibleToUser=true]', //261210，排除 选择账户
          ],
          matches:
            'View > View + View > RadioButton[text="活动奖励发放至银行卡"][checked=false][visibleToUser=true][clickable=true]',
        },
      ],
    },
    {
      key: 9,
      name: '基金体验金，勾选活动奖励发放至银行卡，选择账户',
      desc: '261114',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          anyMatches: [
            'View > View[text^="选择账户 关闭" && text*="余额"][clickable=true][visibleToUser=true]', //261210，选择账户
          ],
        },
      ],
    },
    {
      key: 10,
      name: '基金体验金，勾选活动奖励发放至银行卡，下一步',
      desc: '261114',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          excludeMatches: [
            'View > View[text^="选择账户 关闭" && text*="余额"][clickable=true][visibleToUser=true]', //261210，选择账户
            'TextView[text="交易确认"] <<n View + View > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261210，弹窗，交易确认，确定
          ],
          anyMatches: [
            'RadioButton[text="活动奖励发放至银行卡"][checked=true][visibleToUser=true][clickable=true] < View <<n View[id="my-scollapse"] +n View > View > Image[text="step-up.208b9bb0"] + Image[text="step-next.fd7e4974"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，交易确认，确定',
      desc: '261210',
      rules: [
        {
          resetMatch: 'match',
          //actionDelay: 3000,
          forcedTime: 3000,
          activityIds:
            'cn.com.spdb.mobilebank.per.activity.web.stage.StageCommonWebActivity',
          matches:
            'TextView[text="交易确认"] <<n View + View > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261210，弹窗，交易确认，确定
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，跳转第三方，立即前往',
      desc: '261106',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          anyMatches: [
            'View > View > TextView[text="稍后查看"] + TextView[text="立即前往"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="稍后查看"] + TextView[text="立即前往"][clickable=true][visibleToUser=false]', //261108，弹窗，按钮不可见
          ],
        },
      ],
    },
    {
      key: 13,
      name: '收藏成功，返回',
      desc: '261119',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          matches:
            'View > View > View > Image[text="成功"] + TextView[text="收藏成功！去看看 >"][visibleToUser=true]', //261119，收藏成功，返回
        },
      ],
    },
    {
      key: 14,
      name: '纪念秒币兑换，提交预约',
      desc: '261223',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionMaximum: 2,
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          excludeMatches: [
            'View > View > Button[text="确认预约"][clickable=true][focusable=true][visibleToUser=true]', //261223，排除 确认预约
            'View > View[childCount=3] > View[childCount=3] + View[childCount=2] + View > View[childCount=2] > View + View[desc="javascript:;"]', //261223，验证信息
            'View > View[childCount=3] > View[childCount=3] + View[childCount=2] + View > View[childCount=2]', //261223，验证信息
            'View > View >n View[desc="javascript:;"]', //261223，验证信息，改通用测试
            'View > View[text="系统提示 关闭 尚未到预约时间 确定"] > View > View > Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，排除 弹窗，未到预约时间，确定
            'View > View[text*="尚未到预约时间"] >n Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，排除 弹窗，未到预约时间，确定，改通用测试
          ],
          matches:
            'View > View > Button[text="提交预约"][clickable=true][focusable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 15,
      name: '纪念秒币兑换，确认预约',
      desc: '261223',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          //actionMaximum:2,
          excludeMatches: [
            //'View > View > Button[text="确认预约"][clickable=true][focusable=true][visibleToUser=true]',//261223，排除 确认预约
            'View > View[childCount=3] > View[childCount=3] + View[childCount=2] + View > View[childCount=2] > View + View[desc="javascript:;"]', //261223，验证信息
            'View > View[childCount=3] > View[childCount=3] + View[childCount=2] + View > View[childCount=2]', //261223，验证信息
            'View > View >n View[desc="javascript:;"]', //261223，验证信息，改通用测试
            'View > View[text="系统提示 关闭 尚未到预约时间 确定"] > View > View > Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，排除 弹窗，未到预约时间，确定
            'View > View[text*="尚未到预约时间"] >n Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，排除 弹窗，未到预约时间，确定，改通用测试
          ],
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          matches:
            'View > View > Button[text="确认预约"][clickable=true][focusable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，未到预约时间，确定',
      desc: '261223',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: '.activity.web.stage.StageCommonWebActivity',
          anyMatches: [
            'View > View[text="系统提示 关闭 尚未到预约时间 确定"] > View > View > Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，弹窗，未到预约时间，确定
            'View > View[text*="尚未到预约时间"] >n Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]', //261223，弹窗，未到预约时间，确定，改通用测试
          ],
        },
      ],
    },

    {
      key: 17,
      name: '弹窗，立减金领取成功，确定',
      desc: '261202',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.activity.web.stage.StageOutLinkDeprecatedActivity',
          anyMatches: [
            'View > View > TextView[text="恭喜您"] + TextView + TextView[text="确定"][clickable=true][visibleToUser=true]', //261202，弹窗，中奖立减金，X掉
            'WebView > View > TextView[text="领取成功"] + View > TextView[text="确定"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '弹窗，灵活+，X掉',
      desc: '261113',
      rules: [
        {
          resetMatch: 'match',
          actionDelay: 2000,
          activityIds: '.activity.MainActivity',
          matches:
            'View > View > Image[text="lvTnRzn4UQ5+Voef1UFMVSIAIwAjAAMYARgBGAEYARgBGAEYARjACMAIwAjACMAIwAjAAEYARgBGAEYARgBGAAYwAjACMAIwAjBapv4FzmHxkuOPVpoAAAAASUVORK5CYII="][clickable=true][visibleToUser=true]', //261113，弹窗，灵活+，X掉
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，点击验证指纹',
      desc: '270102',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionMaximum: 2,
          actionCd: 3000,
          activityIds: '.activity.MainActivity',
          matches:
            'LinearLayout > RelativeLayout > Button[text="点击验证指纹"][vid="btn_loginway_finger"][visibleToUser=true]',
        },
      ],
    },
  ],
});
