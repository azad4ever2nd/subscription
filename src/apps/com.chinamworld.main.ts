import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinamworld.main',
  name: '中国建设银行',
  groups: [
    {
      key: 1,
      name: '弹窗',
      desc: '260810',
      rules: [
        {
          matches:
            'RelativeLayout > FrameLayout[vid="indicator_container_container"] + ImageView[vid="close"][desc="关闭"][clickable=true][visibleToUser=true]',
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.ccb.start.view.startdialog.StartDialogActivity',
        },
      ],
    },
    {
      key: 2,
      name: '建行社保卡，勾选',
      desc: '261101，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          forcedTime: 3000,
          activityIds: 'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[clickable=true][checked=false][visibleToUser=true]',
            'View > CheckBox[checked=false][visibleToUser=true][clickable=true]', //261227，通用 勾选
          ],
        },
      ],
    },
    {
      key: 3,
      name: '建行社保卡,立即参与',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          activityIds: 'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[checked=true] +2 CheckBox[checked=true] +2 Image[text="loginBtn.f302f730"][visibleToUser=true]',
            'View > View > CheckBox[checked=true][visibleToUser=true] +n CheckBox[checked=true][visibleToUser=true] +n Image[text="loginBtn.f302f730"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，建行社保卡，好的 或 公告',
      desc: '261227',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          activityIds: 'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          anyMatches: [
            'Dialog > TextView[text="温馨提示"] + TextView[text*="推荐享好礼活动"] + View > @Button[text="取消"][clickable=true][visibleToUser=true] + Button[text="好的"][clickable=true][visibleToUser=true]', //弹窗，推荐享好礼活动，取消
            'Dialog > TextView[text="温馨提示"] +n View > Button[text="好的"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="尊敬的客户："] +n TextView[text.length=0][clickable=true][visibleToUser=true]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View >n @Image[visibleToUser=true][clickable=true][text="NWJ6tc6mwaKQfgbADXAJPIxaVNUQJguwpoNgAy0x2ew8SgXab+AzNTubJfuAmp7HtQL5K8AARxBdk+5zMOgAAAAASUVORK5CYII="] - View >n TextView[text*="建行社保福利日" || text^="尊敬的客户"]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > Dialog > View > Button[text="好的"][visibleToUser=true]',
            'Dialog > TextView[text="温馨提示"] + TextView + View > Button[text="好的"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '社保卡领60-20券',
      desc: '260506',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds: 'com.ccb.framework.ui.widget.webview.CcbWebViewActivity',
          matches: '[text="银联满60减20元券"] +n [text="立即领取"]',
        },
      ],
    },
    {
      key: 6,
      name: '新版本',
      desc: '251118',
      rules: [
        {
          matches:
            '[text*="新版本"] <<n [vid="dialog_content_scroll"] +2 * > @[vid="dlg_left_tv"][text="取消"] +2 [vid="dlg_right_tv"][text="去更新"]',
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        },
      ],
    },
    {
      key: 7,
      name: '签到成功',
      desc: '270102,签到改版,冲突领取立减金，先暂时屏蔽一个',
      rules: [
        {
          actionCd: 100,
          resetMatch: 'match',
          //excludeMatches:[
          //],
          anyMatches: [
            'View > TextView[text="系统公告"] +n View > TextView[text="我已知晓"][visibleToUser=true]', //261230，弹窗，系统公告，我已知晓
            'View > View + TextView[text="拒绝"] + @TextView[text="同意"][clickable=true][visibleToUser=true] + Image[text="关闭 按钮"]', //261230，弹窗，温馨提示，同意
            'View > TextView[text="请选择立减金种类"] +n @View[clickable=true][visibleToUser=true] > TextView[text="储蓄卡专享"]', //261230，弹窗，选择立减金各类
            'View > TextView[text^="尊敬的客户"] + TextView[text="知道了"] + Image[text="关闭 按钮"][visibleToUser=true]', //270102，弹窗，知道了，X掉
            '[text="立即使用"] -n [text="获得 1 龙积分" || text$="龙积分"] <<n * + * > [text="JkaCmWVQ500S2oPJIJv3pK4lAM8omfwAibAgp2L0QtsAAAAASUVORK5CYII="]',
            '@[text="确定"] -3 * > [text="AU8HaNGNFfbEAAAAAElFTkSuQmCC"]',
            '@[text="关闭 按钮"] +n [text="立即使用"]',
            'Image[text="AU8HaNGNFfbEAAAAAElFTkSuQmCC"] <<n * Image[text="关闭 按钮"]',
            '[text^="获得" && text$="龙积分"] <<n * + [text="关闭 按钮"]',
            'View > TextView[text="请勿重复签到"] + TextView[text="知道了"] + Image[text="关闭 按钮"]',
          ],
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        },
      ],
    },
    {
      key: 8,
      name: '签到待领',
      desc: '260807',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 200,
          actionMaximum: 5,
          excludeMatches: [
            'View > TextView[text="系统公告"] +n View > TextView[text="我已知晓"][visibleToUser=true]', //261230，弹窗，系统公告，我已知晓
            'View > View + TextView[text="拒绝"] + @TextView[text="同意"][clickable=true][visibleToUser=true] + Image[text="关闭 按钮"]', //261230，弹窗，温馨提示，同意
            'View > TextView[text="请选择立减金种类"] +n @View[clickable=true][visibleToUser=true] > TextView[text="储蓄卡专享"]', //261230，弹窗，选择立减金各类
          ],
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          anyMatches: [
            '[text="签到有礼楼层"] +n @View[clickable=false][childCount=1] + [text="今天"]',
            '[text="签到有礼楼层"] +n @View[clickable=true][childCount=1] + [text="今天"]',
            'TextView[text^="+" && text$="0"] < @View[childCount=1] + TextView[text="今天"]',
            '@View[childCount=1] + TextView[text="今天"]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '会员中心活动火暴',
      desc: '251127',
      rules: [
        {
          action: 'back',
          matches:
            '[text="活动火爆，请改日回到本页面再次领取"] + [text="确定"]',
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        },
      ],
    },
    {
      key: 10,
      name: '任务中心，稍后再来',
      desc: '260322，添加 火爆了',
      rules: [
        {
          anyMatches: [
            '[text="活动火爆，请稍候再试！"] + [text="知道了"] + [text="关闭 按钮"]',
            '[id="app"] > [text="我的礼包 按钮"] + [id="scroll"][childCount=1] [index=1]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
        },
      ],
    },

    {
      key: 11,
      name: '基金，关注',
      desc: '261012',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > View > TextView[text="定投"] -n View > TextView[text="关注"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 12,
      name: '占位12，勾选 本人已认真阅读并同意以上内容',
      desc: '261013，可禁用 或 占位',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          excludeMatches: 'LinearLayout > TextView[text="速盈购买"]',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          anyMatches: [
            '@TextView[visibleToUser=true] + View > TextView[text="本人已认真阅读并同意以上内容"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '阅读 产品资料概要，确定',
      desc: '260711"',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'TextView[vid="tv_risk_title"][text="产品资料概要"] <n RelativeLayout < LinearLayout +n LinearLayout > LinearLayout > Button[vid="next_btn"][clickable=true][visibleToUser=true][text="确定"]',
        },
      ],
    },
    {
      key: 14,
      name: '风险匹配告知书及确认函，确定',
      desc: '260711"',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'TextView[vid="tv_risk_title"][text*="风险匹配告知书" || text*="确认函"] <n RelativeLayout < LinearLayout +n LinearLayout > Button[vid="next_btn"][clickable=true][visibleToUser=true][text="确定"]',
        },
      ],
    },
    {
      key: 15,
      name: '本人已认真阅读并同意以上内容,复制并粘贴',
      desc: '260831',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 2000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          anyMatches: [
            '@TextView[clickable=false][visibleToUser=true][text="复制并粘贴"] - TextView[text^="本人已阅读风险揭示"] < View + View > EditText[text.length=0]',
            '@TextView[text="复制并粘贴"][clickable=false][visibleToUser=true] <n View + View > EditText[text.length=0]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '理财，风险提示及协议确认，复制并粘贴',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'EditText[text.length=0] < View - View > TextView[text^="本人已阅读风险揭示"] + TextView[text="复制并粘贴"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 17,
      name: '理财，风险提示及协议确认，勾选本人已认真阅读并同意以上内容',
      desc: '260916',
      rules: [
        {
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          resetMatch: 'match',
          preKeys: [16],
          actionMaximum: 1,
          matches:
            'View > TextView + TextView[text="本人已认真阅读并同意以上内容"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 18,
      name: '理财，风险提示及协议确认，复制并粘贴，勾选同意，确定',
      desc: '260916',
      rules: [
        {
          preKeys: [17],
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > View > View > TextView[text="确定"][index=parent.childCount.minus(1)]',
        },
      ],
    },
    {
      key: 19,
      name: '理财，交易确认，确定',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > @TextView[text="确定"][clickable=true][visibleToUser=true] -n View > TextView[text="交易确认"]',
        },
      ],
    },
    {
      key: 20,
      name: '速盈，勾选 本人已认真阅读并同意',
      desc: '261013',
      rules: [
        {
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          actionMaximum: 1,
          resetMatch: 'match',
          anyMatches: [
            'View > @TextView[clickable=true][visibleToUser=true] + View > TextView[text="本人已认真阅读并同意以上内容"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '速盈，本人已认真阅读并同意，下一步',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [20],
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'WebView > View > View > View > Button[text="下一步"][clickable=true][focusable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 22,
      name: '速盈，交易确认，确定',
      desc: '261021，赎回时排除验证码',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          excludeMatches: [
            'View > TextView[text*="验证码已发送至您尾号"]',
            'View > TextView[text^="重新发送"]',
          ],
          matches:
            'View > View > View > Button[text="确定"][clickable=true][focusable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 23,
      name: '整存整取页面，一键全部勾选',
      desc: '261021，排除确认',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          excludeMatches:
            'View > @TextView[text="确认"][clickable=true][visibleToUser=true] -n View > TextView[text="存入金额"]',
          anyMatches: [
            'View > View > Button[text="确认存入"] - View > TextView[text="一键全部勾选"] - View > @View[clickable=true][visibleToUser=true] > Image[text="V74Ofw+8qgAAAABJRU5ErkJggg=="]', //整存整取页面
          ],
        },
      ],
    },
    {
      key: 24,
      name: '整存整取页面，确认存入',
      desc: '261021，排除 确认 ',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          actionCd: 4000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          excludeMatches:
            'View > @TextView[text="确认"][clickable=true][visibleToUser=true] -n View > TextView[text="存入金额"]',
          anyMatches: [
            'View > View > Button[text="确认存入"][clickable=true][visibleToUser=true][focusable=true]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '整存整取页面，存入金额，确认',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          anyMatches: [
            'View > @TextView[text="确认"][clickable=true][visibleToUser=true] -n View > TextView[text="存入金额"]',
          ],
        },
      ],
    },
    {
      key: 26,
      name: '弹窗，中奖龙积分，X掉',
      desc: '261028',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > View > @Image[text="关闭 按钮"][clickable=true][visibleToUser=true] + TextView[text^="获得" && text$="龙积分"]',
        },
      ],
    },
    {
      key: 27,
      name: '弹窗，任务判定中，X掉 或 确定 ',
      desc: '261028',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          anyMatches: [
            'View > View > TextView[text="任务判定中，请耐心等待。"] + TextView[text="确定"][clickable=true] + Image[text="关闭 按钮"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="任务判定中，请耐心等待。"] + @TextView[text="确定"][clickable=true] + Image[text="关闭 按钮"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '弹窗，同意并授权，同意',
      desc: '暂时不开，备用，261029',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > TextView[text="拒绝"] + TextView[text="同意"] + Image[text="关闭 按钮"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 29,
      name: '弹窗，奖励待领取，去领取',
      desc: '暂时不开，备用，261029',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'View > TextView[text="去领取"] + Image[text="关闭 按钮"][index=parent.childCount.minus(1)][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 30,
      name: '现金管理类产品，确认购买',
      desc: '261109',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            'TextView[text*="建信理财龙宝现金管理"] +3 View > View[id="numKeyboard"] > View > TextView[text.length>=4] <<4 View +(10,12) View > TextView[text="确认购买"][clickable=true][visibleToUser=true]', //261109，现金管理类产品，确认购买
        },
      ],
    },
    {
      key: 31,
      name: '返回上一级菜单，完成',
      desc: '261104',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 5000,
          activityIds:
            'com.nantian.iBank.ui.activity.container.ProgramSingleWindowActivity',
          matches:
            '@LinearLayout[clickable=false][visibleToUser=true] > View[desc="返回上一级菜单"][clickable=false][visibleToUser=true] + View[clickable=false]',
        },
      ],
    },
  ],
});
