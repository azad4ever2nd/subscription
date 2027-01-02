import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.eg.android.AlipayGphone',
  name: '支付宝',
  groups: [
    {
      key: 1,
      name: '首页弹窗',
      desc: '261229，添加 更新，添加 消息标为已读',
      rules: [
        {
          anyMatches: [
            'RelativeLayout > @ImageView[id="com.alipay.mobile.accountauthbiz:id/close_dialog_button"][desc="取消"][clickable=true][visibleToUser=true] +n LinearLayout > TextView[text="立即更新"]',
            'View > View > TextView[text="删除该聊天"] + View + @View[clickable=true][visibleToUser=true] > TextView[text="刪除"] + Button',
            'View > TextView[text="将所有消息标为已读？"] + @View[clickable=true][visibleToUser=true] > TextView[text="取消"] + Button',
            'View > View > TextView[text="标为已读"] + TextView[text="置顶"] + TextView[text="删除该聊天"][clickable=false][visibleToUser=true]',
            'View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View > View > View >  Button[desc="立即使用"]', //261229，弹窗，天降福利，立即使用，X掉
            //'[desc="推荐广告"] + * > [desc="关闭"]',
          ],
          resetMatch: 'match',
          activityIds: 'com.eg.android.AlipayGphone.AlipayLogin',
        },
      ],
    },
    {
      key: 2,
      name: '支付成功，二维码，完成',
      desc: '禁用，261115',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: '.AlipayLogin',
          anyMatches: [
            'TextView[text="支付成功"] <<n ScrollView + FrameLayout > FrameLayout > FrameLayout > FrameLayout[clickable=true][visibleToUser=true] >  TextView[text="完成"][clickable=false]', //261115，二维码支付
            'TextView[text="支付成功"] <<n ScrollView + FrameLayout >n FrameLayout[clickable=true][visibleToUser=true] >  TextView[text="完成"][clickable=false]', //261115，二维码支付，通用
          ],
        },
      ],
    },
    {
      key: 3,
      name: '开启地理位置权限2',
      desc: '260929，增加IDS，[id="com.alipay.mobile.antui:id/title_txt_2"][text="开启位置权限并允许支付宝获取你的地理位置"]',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: ['com.eg.android.AlipayGphone.AlipayLogin'],
          anyMatches: [
            'TextView[text*="开启位置权限" || text="开启地理位置权限"] -n @FrameLayout[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"][clickable=true][visibleToUser=true] <<n ScrollView + FrameLayout > LinearLayout > Button[text="确定"][id="com.alipay.mobile.antui:id/buttomButtonView"][clickable=true][visibleToUser=true]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1" || id="com.alipay.mobile.antui:id/title_txt_2"][text*="地理位置" || text="支付宝本地服务"]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1"][text*="地理位置" || text="支付宝本地服务"]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '占位4',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds: ['com.eg.android.AlipayGphone.AlipayLogin'],
          anyMatches: [],
        },
      ],
    },
    {
      key: 5,
      name: '开启重要消息通知',
      desc: '260705',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 0,
          activityIds:
            'com.alipay.android.phone.msgboxapp.ui.activity.MBoxTabPageActivity',
          anyMatches: [
            'TextView[text.length=1] < @FrameLayout[id="com.alipay.android.phone.messageboxapp:id/cancel_btn"][clickable=true] + LinearLayout > Button[text="去开启"]',
            '[id="com.alipay.android.phone.messageboxapp:id/image"] + [id="com.alipay.android.phone.messageboxapp:id/cancel_btn"]',
            '@[id="com.alipay.android.phone.messageboxapp:id/cancel_btn"] + * > [text="去开启"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '话费光大100-10',
      desc: '260608，fastQuery=true,clickable=true,布局有变，针对卡点的指定银行的优惠，根据需要添加银行和金额',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          anyMatches: [
            'TextView[text="光大银行立减金"] + TextView[text="-¥ 10.00"] <<n FrameLayout + FrameLayout Button[desc^="付款" || desc*="确认付款"] > FrameLayout[clickable=true]',
            '[desc="支付金额90.00元"] <<n * + * >n @Button[desc^="确认付款"]',
            '[desc="支付金额90.00元"] <<n * + * >n Button[desc^="付款"] > *[clickable=true]',
            '[text="光大银行立减金"] + [text="-¥ 10.00"] <<n * + * @Button[desc^="确认付款"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '指定银行还款优惠，确认付款',
      desc: '260608，fastQuery=true,clickable=true,增加新布局，针对卡点的指定银行的固定还款优惠，根据需要添加银行和金额',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionMaximum: 1,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          anyMatches: [
            'TextView[text="邮储银行立减金"] + TextView[text="-¥ 5.00"] <<n FrameLayout + FrameLayout Button[desc^="付款" || desc*="确认付款"] > FrameLayout[clickable=true]',
            '[text="邮储银行立减金"] + [text="-¥ 5.00"] <<n * + * @Button[desc*="确认付款"] > [text="确认付款"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，MspContainerActivity，放弃付款，推荐开通花呗',
      desc: '261207，fastQuery=true,clickable=true,',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 500,
          forcedTime: 3000,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          anyMatches: [
            'LinearLayout > @Button[text="放弃"][id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true] + Button[text="继续付款"][id="com.alipay.mobile.antui:id/btn_ensure"]',
            'TextView[text="放弃"][clickable=false][visibleToUser=true] < @FrameLayout[clickable=true][visibleToUser=true] + FrameLayout > TextView[text="继续付款"]',
            'TextView[text="是否放弃本次付款？"][id="com.alipay.mobile.antui:id/message"] <<n LinearLayout + LinearLayout > @Button[id="com.alipay.mobile.antui:id/btn_cancel"][text="放弃"][clickable=true][visibleToUser=true] + Button[text="继续付款"][id="com.alipay.mobile.antui:id/btn_ensure"]',
            'TextView[text*="是否放弃付款"][id="com.alipay.mobile.antui:id/message"] <<n LinearLayout  + LinearLayout > @Button[text="放弃"][id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true] + Button[text="继续付款"][id="com.alipay.mobile.antui:id/btn_ensure"]',
            'TextView[text="是否放弃本次付款？"] <<n FrameLayout +n FrameLayout >n @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="放弃"]', //261103
            'TextView[text="开通支付功能"] - FrameLayout > ImageView[index=parent.childCount.minus(1)][clickable=true][visibleToUser=true]',
            'TextView[text="拼多多 推荐你"] <n FrameLayout +n @FrameLayout[checked=false][clickable=true][visibleToUser=true] > TextView[text="关闭"]',
            'TextView[text="支付宝推荐你"] < FrameLayout +n @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="关闭"]', //261207，弹窗，推荐你，关闭
            'TextView[text="支付宝推荐你"] < FrameLayout  +n FrameLayout > TextView[text="关闭"][clickable=false][visibleToUser=true]',
            'TextView[text="支付宝推荐你"] < FrameLayout +n @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="关闭"]',
            'TextView[text="支付宝推荐你"] <n FrameLayout +n FrameLayout > TextView[text="不感兴趣"][clickable=false][visibleToUser=true]',
            'View > View > TextView[text="支付宝"] + TextView[text="邀请你"] + TextView[clickable=false][visibleToUser=true][text="跳过"]',
            'FrameLayout > TextView[text*="免密快捷支付"] + FrameLayout > CheckBox[clickable=true][checkable=true]',
            //'FrameLayout > FrameLayout > TextView[text="完成"][clickable=false][visibleToUser=true]', //261107，支付完成，完成，不开，避免一些活动跳过
            //'TextView[text="转入成功"] <<n ScrollView + FrameLayout >n @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="完成"]',//261121，余额宝转入完成，完成，不开，避免一些活动跳过
            //'TextView[text="支付成功"] <<n ScrollView + FrameLayout >n @FrameLayout[clickable=true][visibleToUser=true] > TextView[text="完成"]',//261130，生活缴费 完成
          ],
        },
      ],
    },
    {
      key: 9,
      name: '开启拼多多支付宝免密快捷支付，关闭',
      desc: '261106，fastquery=false,clickable=true',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          fastQuery: true,
          activityIds: 'com.alipay.android.msp.ui.views.MspContainerActivity',
          anyMatches: [
            'FrameLayout > FrameLayout > TextView + CheckBox[checked=true][visibleToUser=true][clickable=true]', //261106，开启拼多多支付宝免密快捷支付，关闭
            '@TextView[text="放弃"][clickable=false][visibleToUser=true] < FrameLayout + FrameLayout > TextView[text="继续付款"]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，闪购获取你的位置信息，拒绝',
      desc: '261121，fastQuery=true,clickable=true，添加 删除卡包券',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'TextView[text*="您的位置信息" || text*="您的地理位置"] <<n FrameLayout + LinearLayout > @Button[id="com.alipay.mobile.antui:id/btn_cancel"][text="拒绝"][clickable=true][visibleToUser=true] + Button[id="com.alipay.mobile.antui:id/btn_ensure"][text="允许"]',
            //'RelativeLayout > FrameLayout > TextView[text="完成"][id="com.alipay.multiplatform.phone.xriver_integration:id/textView_rightButton1"][clickable=true][visibleToUser=true]',
            'TextView[text*="优惠券删除无法恢复" && text*="确认删除？"] <<n LinearLayout + LinearLayout > @Button[text="取消"][id="com.alipay.mobile.antui:id/btn_cancel"] + Button[text="确认"][id="com.alipay.mobile.antui:id/btn_ensure"][clickable=true][visibleToUser=true]',
            'TextView[text*="确认删除" || text^="删除后无法恢复"] < ScrollView <n LinearLayout < LinearLayout + LinearLayout > @Button[text="取消"][id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true] + Button[text^="确认"][id="com.alipay.mobile.antui:id/btn_ensure"]',
          ],
        },
      ],
    },

    {
      key: 11,
      name: '会员签到',
      desc: '261223，添加碰友节签到',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          anyMatches: [
            'View > @View[childCount=3][clickable=true][visibleToUser=true] > TextView[text="每日签到"] + TextView[text^="今日签到+"] + TextView[text=""]', //261208,nova7签到
            'View > @View[childCount=3][clickable=true][visibleToUser=true] > TextView[text="签到领积分"] + TextView[text^="今日签到+"] + TextView[text=""]', ////261201，k40签到
            'View > @View[childCount=3][clickable=false][visibleToUser=true] > TextView[text="签到领积分"] + TextView[text^="今日签到+"] + TextView[text=""]', //261130，nova7签到
            'View > @View[clickable=false][visibleToUser=true] > TextView[text="每日签到"] + TextView[text=""] + View >n TextView[text^="今日签到+"]', //261130，nova7新布局
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="签到领积分"] + TextView[text^="今日签到+"]', //261122，nova7，会员签到，布局有变
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="每日签到"] +2 View >n TextView[text^="今日签到+"]', //261122，nova7，会员签到
            //'@View[clickable=true][visibleToUser=true] > TextView[text="每日签到"] + TextView + View >(4,6) TextView[text^="今日签到+"]', //261121，会员签到
            '@View[clickable=true][visibleToUser=true] > TextView[text="每日签到"] + TextView + View >n TextView[text^="今日签到+"]', //261121，会员签到
            //'[text="每日签到"] +2 * [text^="今日签到"]',
            //'@View > [text="每日签到"] +n * >n [text^="今日签到+"]',
            'View > View > View + @TextView[text="签到"][clickable=true][visibleToUser=true] + TextView[text="领碰金币"]', //261223，疯狂碰友节，签到
          ],
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        },
      ],
    },
    {
      key: 12,
      name: '领取积分',
      desc: '261222',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [11],
          anyMatches: [
            'View > View[childCount=1] > TextView[text^="领取" && text$="积分"][clickable=true][visibleToUser=true]', //261222，nova7新布局
            'View > View[childCount=1] > TextView[text^="领取" && text$="积分"][clickable=false][visibleToUser=true]', //261202，nova7新布局
            'TextView[text="我的订单"] <<n View  + View >n TextView[text^="领取" && text$="积分"][clickable=false][visibleToUser=true]', //261130，nova7布局
            '[text="赚更多积分"] <<n * -2 [text="每日签到"] <<n * [text^="领取"][text*="积分"]',
            'TextView[text="我的订单"] <<n View + View > View > View > View[index=parent.childCount.minus(1)] > TextView[text^="领取" && text$="积分"][clickable=true][visibleToUser=true]', //261122，nova7，领取积分
            //'View > View > View > View[index=parent.childCount.minus(1)] > TextView[text^="领取" && text$="积分"][clickable=true][visibleToUser=true]', //261123，nova7，领取积分，布局有变
            //'[text="我的订单"] <<n * + * >n [text^="领取" && text$="积分"]',
          ],
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        },
      ],
    },
    {
      key: 13,
      name: '数币节，立即抢',
      desc: '261216，添加 神券五六天',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 500,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          excludeMatches: [
            'WebView > View > View > Button[text="我知道了"][clickable=true][visibleToUser=true]', //排除 弹窗，我知道了
          ],
          anyMatches: [
            'View[text="交通银行 已抢完"] < View  + View > View[text="网商银行"][clickable=true][visibleToUser=true]', //261216，交行抢完 切 网商银行
            'View > View > ListView[text="选择组"] + @View[text=""][clickable=true][visibleToUser=true] > TextView[text="立即抢"]', //261216，数币节，立即抢
            'View > View > ListView[text="选择组"] + @View[clickable=true][visibleToUser=true] > TextView[text="立即抢"]', //261117，数币节
            'View[text="天天省钱"] > View > View[text="场次优惠券"] > View > @Button[text="立即抢"] - View > View[text="10"] + TextView[text="元"] + TextView[text="满20可用"]', //261122，神券五六天，立即抢
          ],
        },
      ],
    },
    {
      key: 14,
      name: '还款优惠，下一步去还款',
      desc: '261125，添加 银行卡抽奖',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000, //261125，延长冷却时间
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            '[text="本卡满¥1500.00"] + [text="-¥5.00"] +n * Button[text="下一步去还款"]',
            'WebView > View > View > TextView[text^="抽奖机会"] + TextView[visibleToUser=true]', //261125，合并，银行卡抽奖，action: 'clickCenter',
            //'WebView > View > View > TextView[text^="抽奖机会"] + TextView[clickable=false][visibleToUser=true]', //银行卡抽奖，action: 'clickCenter',
            //'WebView > View > View > TextView[text^="抽奖机会"] + TextView[clickable=true][visibleToUser=true]', //银行卡抽奖，action: 'clickCenter',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '转账提示，不再提示',
      desc: '261005，限1',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > Button[text="返回"] +n @CheckBox[checked=false][clickable=true][visibleToUser=true] + TextView[text="本月不再提示"] + Button + Button[text="继续转出"]',
            'View > Button[text="返回"] +n CheckBox[checked=true] +     TextView[text="本月不再提示"] + Button + Button[text="继续转出"]',
            'View > @CheckBox[checked=false] + TextView + Button + Button[clickable=true][visibleToUser=true][text="继续转出"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，有排除规则，关闭',
      desc: '270102，fastQuery=false，clickable=true，需要排除的放在这里，排除信用卡还款，排除活动页面',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          excludeMatches: [
            'View > TextView[text="立即转入"]', //270102，排除 余额宝，立即转入
            'View > View > Button[text="去还款"][clickable=true][visibleToUser=true]', //261224，排除 去还款
            'View > View > TextView[text="立即还"][visibleToUser=true]', //261224，排除 去还款
            'View > View > TextView[text="分期还"][visibleToUser=true]', //261224，排除 去还款
            'View > View > Button[text="关闭"] + Button[desc="1"] + Button[desc="2"]', //261224，排除 小数字键盘
            'TextView[text="转入金额"][visibleToUser=true]', //排除 输入金额界面，小数字键盘
            'Dialog >n View > Button[text="去完成" || text*="领取" || text="领奖励"]',
            'WebView[text="信用卡还款"][visibleToUser=true]',
            'FrameLayout > TextView[text="信用卡还款"][visibleToUser=true]', //261223，新布局，排除
            'TextView[text="信用卡还款"][visibleToUser=true]', //261223，新布局，排除
            'View > View > Button[text="关闭"][clickable=true][visibleToUser=true] + TextView[text="选择转出到账账户"][visibleToUser=true]', //攒着转出到余额宝时
          ],
          anyMatches: [
            'View > View > @Button[text="关闭"][clickable=true][visibleToUser=true] + Image',
            'View > View > @Image[text="关闭"][clickable=true][visibleToUser=true] + Image + TextView[text="提醒我来继续攒"]',
            'View > View > @Image[text="关闭"][clickable=false][visibleToUser=true] + Image + TextView[text="提醒我来继续攒"]',
            'View > View > @Image[text="关闭"][visibleToUser=true] + Image + View > TextView[text="提醒我来继续攒"]',
            'View > View > Button[text="关闭"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '任务列表，去领取 去浏览',
      desc: '261030，action:clickCenter',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          excludeMatches: [
            'TextView[text="数字人民币月享节" || text="月享节幸运大转盘"|| text="交行新客数币红包"][visibleToUser=true]',
            'View > View > TextView[text="信用卡积分当钱花"] + TextView[text="支付时直接抵现金"] + Button[text="去领取"][clickable=true][visibleToUser=true]', //还款页面排除
          ],
          anyMatches: [
            'View > View > Button[text="去领取"][clickable=true][visibleToUser=true]', //排除主要针对数币活动
            '@View[clickable=true][visibleToUser=true] > View > TextView[text="任务完成"] + TextView[text="返回会场" || text="返回领奖>"]', //'@View > View > TextView[text="任务完成"] + TextView[text="返回会场"]',
            '@View[clickable=false][visibleToUser=true] > View > TextView[text="任务完成"] + TextView[text="返回会场" || text="返回领奖>"]',
            '@View[clickable=true][visibleToUser=true] >n TextView[text="任务完成"] + TextView[text="返回会场" || text="返回领奖>"]',
            'View > Button[text="关闭"] +n View > View > View Button[clickable=true][visibleToUser=true][text="去领取" || text="去浏览"]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '弹窗，各种弹窗，关闭弹窗',
      desc: '270102，fastQuery=false',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            //zfb新版本：
            //
            //领取优惠
            'AlertDialog  > View > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > View > TextView[text="领取优惠"]', //261227，弹窗，领取优惠，关闭
            //
            //开心收下
            'AlertDialog > View > View > View > TextView[text="恭喜获得今日食材"] + View > Button[text*="开心收下"][clickable=true][visibleToUser=true]', ////261225，弹窗，恭喜获得今日食材，开心收下
            //
            //继续抽奖，点我领取
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得红包福利"] + View > View > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜获得红包福利，继续抽奖，点我领取
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得商家专属优惠"] + View > View > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜获得商家专属优惠，继续抽奖，点我领取
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView + View > View > Button[text="继续抽奖"] + @Button[text="点我领取"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜获得，继续抽奖，点我领取，改通用
            //注意转换
            //'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得商家专属优惠"] + View > View > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]'
            //Dialog[text="恭喜获得商家专属优惠"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得商家专属优惠"] + View > View > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]'
            //AlertDialog 换成 Dialog，加上text=
            //[desc=] 换成 [text=]
            //
            //继续抽奖，开心收下
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得红包福利"] + View > View > Button[text="继续抽奖"] + Button[text="开心收下"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜获得红包福利，继续抽奖，开心收下
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜抽中红包福利"] + View > View > Button[text="继续抽奖"] + Button[text="开心收下"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜抽中红包福利，继续抽奖，开心收下
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView + View > View > Button[text="继续抽奖"] + @Button[text="开心收下"][clickable=true][visibleToUser=true]', //261225，弹窗，恭喜，继续抽奖，开心收下，开心收下
            //
            //@继续抽奖，去完成
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > TextView[text="恭喜获得隐藏福利"] + View > View > @Button[text="继续抽奖"][clickable=true][visibleToUser=true] + Button[text="去完成"]', //261225,弹窗，恭喜获得隐藏福利，继续抽奖，去完成，继续抽奖
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > TextView + View > View > @Button[text="继续抽奖"][clickable=true][visibleToUser=true] + Button[text="去完成"]', //261225,弹窗，恭喜，继续抽奖，去完成，继续抽奖，改通用
            //下滑
            'AlertDialog > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > Button[text="下滑浏览页面"][clickable=true][visibleToUser=true]', //261228，弹窗，，下滑浏览页面
            //关闭
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="恭喜获得惊喜福利"]  + View > View > Button[text="免费兑"]', //261225,弹窗，恭喜获得惊喜福利，免费兑，X掉
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="恭喜获得惊喜福利"] + View > Button[desc="恭喜获得惊喜福利"]', //261225，弹窗，恭喜获得惊喜福利，关闭，新版本
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > TextView[text="恭喜获得大牌爆品"]', //261225，弹窗，恭喜获得大牌爆品，关闭，新版本
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="恭喜抽中惊喜福利"] + View > Button[desc="恭喜抽中惊喜福利"]', //261225，恭喜抽中惊喜福利
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="恭喜获得隐藏福利"] + View > Button[desc="恭喜获得隐藏福利"]', //261226，弹窗，恭喜获得隐藏福利，我知道了，X掉
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="去抽更多福利"] + View > Button[desc="去抽更多福利"]', //261228，弹窗，去抽更多福利，X掉
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > Button[desc="导流权益"]', //261228，弹窗，X掉
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="抽中1次AI砍价机会"]', //261231，弹窗，抽中1次AI砍价机会，X掉
            //----------------------------------------------------------------------------------
            //老版本的对话框
            //zfb新版本：
            //关闭
            'Dialog[text="恭喜获得隐藏福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] >  Button[text="恭喜获得隐藏福利"]', //261227，弹窗，恭喜获得隐藏福利
            'Dialog[text="恭喜获得隐藏福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] >  Button[text="去完成"]',
            'Dialog[text="恭喜免费升级扫码点单"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去了解"]',
            'Dialog[text="恭喜免费升级手机点单"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] >  Button[text="去了解"]',
            'Dialog[text="恭喜抽中惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="恭喜抽中惊喜福利"]',
            'Dialog[text="恭喜抽中惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="立即去"]',
            'Dialog[text="恭喜抽中惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去抽奖" || text="去瓜分"]',
            'Dialog[text="恭喜抽中惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去看看"]',
            'Dialog[text="恭喜获得惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去领取"]',
            'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去领取"][clickable=true][visibleToUser=true]',
            'Dialog > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去了解" || text="去开通"]',
            'Dialog > View > View > @Button[clickable=true][visibleToUser=true][text="关闭"] - View >n TextView[text="去抢购"]',
            'Dialog[text="兑换成功！"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View TextView[text^="兑换成功"]', //碰金币兑换成功
            'Dialog > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >  View > Button[text="导流权益"]', //261217，弹窗，
            //
            //开心收下
            'Dialog[text="恭喜获得暖冬福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="开心收下"][clickable=true][visibleToUser=true]', //261224，恭喜获得暖冬福利，开心收下
            'Dialog[text="恭喜获得今日食材"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] >  Button[text*="开心收下"]',
            'Dialog[text="恭喜获得合成奖励"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] >  Button[text="开心收下"]',
            //
            //点我领取
            'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //
            //放弃领取，点我领取
            'Dialog[text="恭喜获得商家专属优惠"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >  View > TextView[text="恭喜获得商家专属优惠"] + View > View > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]', //261227，弹窗，恭喜获得商家专属优惠，放弃领取，点我领取
            'Dialog[text="恭喜获得红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            'Dialog[text="恭喜获得优惠福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //
            //继续抽奖，点我领取
            'Dialog[text="恭喜获得红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            'Dialog[text="恭喜抽中红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            'Dialog[text="恭喜获得优惠福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + @Button[text="点我领取"][clickable=true][visibleToUser=true]',
            'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //
            //继续抽奖，开心收下
            'Dialog[text="恭喜抽中红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="开心收下"][clickable=true][visibleToUser=true]', //261227，弹窗，恭喜获得隐藏在，继续抽奖，开心收下，
            //
            //@继续抽奖，去完成
            'Dialog[text="恭喜获得隐藏福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > @Button[text="继续抽奖"][clickable=true][visibleToUser=true] + Button[text="去完成"]',
            'Dialog[text="恭喜获得隐藏福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > @Button[text="继续抽奖"][clickable=true][visibleToUser=true] + Button[text="去领取"]',
            'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="去领取"][clickable=true][visibleToUser=true]',

            //关闭，一个按钮
            'Dialog[text="支付补贴 今日有效"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261223，弹窗，X掉
            'Dialog[text="你有补贴即将过期"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261222，弹窗，将过期，X掉
            'Dialog[text="抽中1次AI砍价机会"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261222，弹窗，疯狂碰友节抽奖
            'Dialog[text="恭喜获得大牌爆品"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261220，弹窗，疯狂碰友节抽奖
            'Dialog[text="去抽更多福利"] > Button[text="关闭"][clickable=true][visibleToUser=true]', ////261220，弹窗，疯狂碰友节抽奖
            'Dialog[text="恭喜抽中AI免费体验"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261214，弹窗，恭喜抽中AI免费体验，X掉
            'Dialog[text="恭喜获得惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true]',
            'Dialog[text="任务领取奖励"] > Button[text="关闭奖励弹窗"][clickable=true][visibleToUser=true]', //261219，弹窗，恭喜获得金币，
            'Dialog[text="恭喜获得红包福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > View > View[childCount=1] > Button[text="继续赚红包"]', //261231，弹窗，恭喜获得红包福利，继续赚红包，X掉
            'View > View > @Image[text="关闭弹窗"][clickable=false][visibleToUser=true] + Image[text.length=0]',
            'View > View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] + Image[clickable=true][visibleToUser=true]',
            'View > View > @Button[desc="关闭"][clickable=true][visibleToUser=true] + View > View > TextView[text="立即更换"]', //270102，弹窗，立即更换，X掉
            'View > View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] + View >n TextView[text="立即更换"]', //261119，弹窗，立即更换，X掉
            //'View > @Image[text="关闭弹窗"] + View > View > TextView[text="立即更换"]',
            'View > @Image[text="关闭弹窗"][clickable=false][visibleToUser=true] + View > Button',
            'View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] +n View > TextView[text="仍要赎回"]',
            'View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] + View >n TextView[text="再买一笔"]',
            'View > @Image[text="关闭弹窗"][clickable=false][visibleToUser=true] + View > View > View > Image[text="original?hm_biz=mybank_fund"]',
            'View > View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] + View TextView[text="去买入"]',
            'View > View > TextView[text="恭喜获得任务奖励"] +n ImageButton[desc="关闭"][clickable=true][visibleToUser=true]', //261223，弹窗，疯狂碰友节，X掉
            'View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View > View > View >  Button[text="立即使用"]', //261231，弹窗，天降福利，立即使用，X掉，旧版
          ],
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，各种弹窗，有名字的按钮',
      desc: '261227，fastQuery=false，添加 返回会场，邀请你，去抢购，位置权限，不感兴趣，添加到桌面首页，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            //'View > View > TextView[text="确定用5000碰金币兑换吗"] +n TextView[text="我再想想"] + TextView[text="确认兑换"][clickable=true][visibleToUser=true]', //弹窗，碰金币兑换，确认兑换
            //'View > View > TextView[text="确定用2000碰金币兑换吗"] +n TextView[text="我再想想"] + TextView[text="确认兑换"][clickable=true][visibleToUser=true]',
            //'View > View > TextView[text="确定用1680碰金币兑换吗"] +n TextView[text="我再想想"] + TextView[text="确认兑换"][clickable=true][visibleToUser=true]',
            //'View > View > TextView[text*="碰金币兑换吗"] +n TextView[text="我再想想"] + TextView[text="确认兑换"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="支付宝"] + TextView[text="邀请你"] + TextView[clickable=false][visibleToUser=true][text="跳过"]',
            'View > View > TextView[text="支付宝"] + TextView[text="邀请你"] + TextView[text="跳过"][clickable=true][visibleToUser=true]',
            'RelativeLayout > TextView[id="com.alipay.mobile.antui:id/title_txt_1"][text="开启地理位置权限"] - @FrameLayout[desc="取消"][id="com.alipay.mobile.antui:id/btn_close"][clickable=true][visibleToUser=true] > TextView[desc="取消"]',
            'View > CheckBox[checked=true] + TextView + Button + Button[clickable=true][visibleToUser=true][text="继续转出"]',
            'TextView[text="拼多多 推荐你"] <n FrameLayout +n FrameLayout > TextView[text="不感兴趣"][clickable=false][visibleToUser=true]',
            '@Image[text="BE4E7D81-3958-4F2E-9956-E6071199885F@2x"][clickable=false][visibleToUser=true] < View + TextView[text="去手机桌面添加余额宝小组件"]',
            'View > TextView[text="添加会员小组件到桌面"] -n View > Image[text="BE4E7D81-3958-4F2E-9956-E6071199885F@2x"][clickable=false][visibleToUser=true]',
            'View > TextView[text^="添加" && text$="到桌面"] - View[clickable=false] > Image[clickable=false][visibleToUser=true]',
            'View > View > TextView[text*="到支付宝首页"] +n TextView[text="取消"][clickable=false][visibleToUser=true]',
            'View > View > TextView[text*="添加到首页"] +n TextView[text="取消"][clickable=false][visibleToUser=true]',
            'View > TextView[text="立即添加"] - @TextView[text="取消"][clickable=false][visibleToUser=false] - View > Image + TextView',
            //'@View[clickable=false][visibleToUser=true] > View > TextView[text="任务完成"] + TextView[text="返回会场" || text="返回领奖>"]',
            'View > @Button[text="关闭"][clickable=true][visibleToUser=true] + TextView[text^="该信用卡支持查询账单"]',
            'View > View > @Button[text="关闭"][clickable=true][visibleToUser=true] +n Button[text="去添加银行卡"]',
            'View > View > Button[text="领奖励"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text*="到支付宝首页"] +n Button[text="关闭"][clickable=true][visibleToUser=true]',
            'View > View >  @TextView[text="开心收下"][clickable=false][visibleToUser=true] + TextView[text="可在「卡包」查看"]', //261104，支付有礼，TextView[text="团购红包"] + View + TextView[text="无门槛"] + TextView[text="开心收下"]
            '@View[clickable=false][visibleToUser=true] > View > TextView[text*="任务完成"] + TextView[text*="返回领奖"]',
            'View > View > TextView +(3,5) @Button[text="继续退出"][clickable=true][visibleToUser=true] + Button[text="去设置"][clickable=true][visibleToUser=true]',
            //'Dialog > View > View > TextView[text="从余额宝-攒着转出"] +(5,7) TextView[text="确认转出"][clickable=true][visibleToUser=true]', //攒着转出到余额宝
            //'Dialog > View > View > View > TextView[text="恭喜获得碰金币"] +(4,7) TextView[text*="开心收下"][clickable=true][visibleToUser=true]', //碰金币
            //'Dialog > View > View > View > TextView[text="恭喜获得任务奖励"] +n TextView[text*="开心收下"][clickable=true][visibleToUser=true]',
            //'Dialog > View > View > View > TextView[text="恭喜获得今日食材"] +n TextView[text*="开心收下"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=1] > Button[text="去领取" || text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得隐藏福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > @Button[text="继续抽奖"][clickable=true][visibleToUser=true] + Button[text="去完成" || text="去领取"]',
            //'Dialog[text="恭喜获得优惠福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + @Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得优惠福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="放弃领取"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜抽中红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜抽中红包福利"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="开心收下"][clickable=true][visibleToUser=true]',//261227，弹窗，恭喜获得隐藏在，继续抽奖，开心收下，
            //'Dialog[text="恭喜获得遇财神支付红包"] > Button[text="关闭"][clickable=true][visibleToUser=true] - View >n View[childCount=2] > Button[text="继续抽奖"] + Button[text="去领取" || text="点我领取"][clickable=true][visibleToUser=true]',
            //'Dialog[text="恭喜获得惊喜福利"] > @Button[text="关闭"][clickable=true][visibleToUser=true]',
            'Dialog > View > View >n View[childCount=1] > Image[text="fmt"][clickable=false][visibleToUser=true]', //双11天降消费券
            '@Button[clickable=true][text="开心收下"] <<n View  + Button[clickable=true][visibleToUser=true][text="关闭"]',
            'View > TextView[text*="恭喜获得"] + View > View > Button[text="开心收下"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text=""][clickable=false][visibleToUser=true] + View > TextView[text="开心收下"][clickable=false][visibleToUser=true]', //261107，弹窗，余额宝体验金
            //'WebView > View > TextView[text="还款成功"] +(10,13) View > Button[text="完成"][clickable=true][visibleToUser=true]',//261121，还款，还款成功，完成
            //'WebView > View > TextView[text="银行处理中"] +(10,13) View > Button[text="完成"][clickable=true][visibleToUser=true]',//261121，还款，银行处理中，完成
            //'WebView > View > TextView[text="还款成功"] +n View > Button[text="完成"][clickable=true][visibleToUser=true]',//261121，还款，还款成功，完成
            //'WebView > View > TextView[text="银行处理中"] +n View > Button[text="完成"][clickable=true][visibleToUser=true]',//261121，还款，银行处理中，完成
          ],
        },
      ],
    },
    {
      key: 20,
      name: '弹窗，各种弹窗，X掉1',
      desc: '261221，fastQuery=false，clickable=false，添加 神券五六天，签到成功，开通碰一下，推送服务，查询账单，返回领奖，到桌面，银行卡抽奖，升级月利宝',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          excludeMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] + TextView[text="我的好运卡"] +5 TextView[text="好运兑换"]', //排除 对话框
          ],
          anyMatches: [
            'View > Image[clickable=false][visibleToUser=true] > TextView[text="继续领好运"][clickable=false][visibleToUser=true]', //261212，继续领好运
            'View > View > TextView[text="签到成功！"] +n TextView[text="去领取"] + TextView[text=""][clickable=false][visibleToUser=true]', //261207，弹窗，签到成功，X掉
            'WebView > View > View > TextView[text^="抽奖机会1"] + TextView[clickable=false][visibleToUser=true]',
            'View > View > TextView[text="余额宝体验金"] + TextView[text="开心收下"][clickable=false][visibleToUser=true]', //261118,弹窗，余额宝体验金，开心收下
            'View > View > View > @Image[clickable=false][visibleToUser=true] + TextView[text^="用碰一下"] +n TextView[text="去申请"]',
            'View > View > View > @Image[clickable=false][visibleToUser=true] + TextView +n TextView[text="去了解"]',
            'View > View > @TextView[text=""][clickable=false][visibleToUser=true] + View > TextView[text="立即翻倍"]', //261107，弹窗，立刻翻倍，
            'View > View > @TextView[text.length=1][clickable=false][visibleToUser=true] + * + Button[text="好的"]',
            'View > View > @TextView[clickable=false][visibleToUser=true] + TextView[text="请选择你的收货地址"] + TextView[text*="未获取定位" || text*="无法查看附近店铺及服务"]',
            'View > View > @TextView[text=""][clickable=false][visibleToUser=true] - View > View > TextView[text="已发放至「我的奖励」"]', //261130，弹窗，余额定攒钱节，X掉
            'View > View > @TextView[text=""][clickable=false][visibleToUser=true] + View > View > TextView[text="体验一笔金选定期+"]', //261130，弹窗，体验一笔金选定期
            'View > View > @Image[clickable=false][visibleToUser=true] + TextView[text="邀你开通商家经营码"] +n TextView[text="去开通"]',
            'View > View > TextView[text="开启系统通知权限"] + TextView + Image[text=""][clickable=false][visibleToUser=true]', //261109，弹窗，开启系统通知权限，不错过水电燃缴费等重要通知，X掉
            'View > View  > @TextView[text.length=1][clickable=false][visibleToUser=true][index=0] +n View > View > TextView[text="立即购买¥9.9"]', //9.9购收钱音箱
            'View > TextView[text="签到成功"] +n TextView[text="去完成"] + TextView[text.length=0][clickable=false][visibleToUser=true]',
            'View > TextView[text="开启推送服务"] + @View[clickable=false][visibleToUser=true] > TextView[text.length=1]',
            'View > @TextView[clickable=false][visibleToUser=true] - View > View > View >n TextView[text="已发放至「我的奖励」"]',
            'View > @TextView[clickable=false][visibleToUser=true] - View > TextView[text*="次抽奖机会！"] + TextView[text="天天来天天抽，抽抽必中"]',
            'View >  TextView[text="兑换成其他福利"] + TextView[clickable=false][visibleToUser=true]',
            'TextView[text="开心收下"] <<n View + View[childCount=1] > Image[childCount=0][text=""][clickable=false][visibleToUser=true]', //261221，弹窗，开心收下，X掉
            'TextView[text="立即攒下"] <n View + TextView[text.length=0][clickable=false][visibleToUser=true]',
            'TextView[text="确认要离开吗？"] < View - View > Image[clickable=false][visibleToUser=true]',
            'TextView[text="学知识领福利"] <n View + TextView[text="兑换成其他福利"] + TextView[clickable=false][visibleToUser=true]',
            '@View[clickable=false][visibleToUser=true] > Button[text="去看看"][clickable=true][visibleToUser=false]',
            '@TextView[clickable=false][visibleToUser=true] - View > Button[text="我知道了"]',
            '@Image[clickable=true][visibleToUser=true] < View + View Button[text="同意协议并分期"]',
            '@Image[clickable=false][visibleToUser=true] < View +n TextView[text^="添加" && text$="桌面小组件"] + View +  Button[text="立即添加"] + Button[text="再想想"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > View > TextView[text="确认要离开吗？"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > TextView[text^="确认要离开"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > TextView[text="开通信用卡借款享一站式服务"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > TextView[text="去开启"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > Button[text="去看看"]',
            '@Image < View + View > TextView[text="开通信用卡借款享一站式服务"]',
            '@Image[clickable=false][visibleToUser=true] < View + View > View >  TextView[text="转入余额宝(元)"]', //261130，弹窗，转入余额宝
          ],
        },
      ],
    },
    {
      key: 21,
      name: '弹窗，各种弹窗，X掉2',
      desc: '261220，fastQuery=false，clickable=true，添加 神券五六天，签到成功，开通碰一下，推送服务，查询账单，返回领奖，到桌面，银行卡抽奖，升级月利宝',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'WebView > View > View > Button[text="我知道了"][clickable=true][visibleToUser=true]', //261216，弹窗，数币节
            'View > View > Button[text="我知道了"][visibleToUser=true]', //261117，弹窗，数币节
            'View > View > TextView[text="签到成功！" ] +n  TextView[text=""][clickable=true][visibleToUser=true]', ////261208，弹窗，签到成功
            //'View > View > TextView[text="签到成功！" ] +n View + TextView[text=""][clickable=true][visibleToUser=true]',//261208，弹窗，签到成功
            'View > View > TextView[text="签到成功！"] +n TextView[text="去领取"] + TextView[text=""][clickable=true][visibleToUser=true]', //261210，签到成功，去领取，X掉
            'TextView[text="规则"] + View > TextView[text="今天的抽奖次数已用完，明天再来吧"] - View > Image[clickable=true][visibleToUser=true]', //261119，数币节，抽奖弹窗，测试用
            'View > View > View[text="红包区域"] > View[childCount=3] > @View[clickable=true][visibleToUser=true] > TextView[text^="开抢倒计时" && text$="结束"]',
            'View > View > @TextView[text.length=0][clickable=true][visibleToUser=true] -2 View > TextView[text="财运红包"] + View + TextView[text="已发放至「我的奖励」"]',
            'View > View > @TextView[text.length=0][clickable=true][visibleToUser=true] - View > TextView[text="银行卡支付红包"] + View + TextView[text="已发放至「我的奖励」"]',
            'View > View > @TextView[text.length=0][clickable=true][visibleToUser=true] - View > TextView[text="立即翻倍"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] +2 View > TextView[text="完成得金币，可兑换消费红包当钱花"]', //金币暴涨
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > TextView[text="立即攒下"]', //261220，弹窗，体验金领取成功，立即攒下，X掉
            'View > @TextView[text=""][clickable=true][visibleToUser=true] - View > View > View > View > View >   TextView[text^="奖励已发放至"]', //261210，弹窗，余额宝好福利，最高88银行卡支付红包，X掉
            'View > @TextView[clickable=true][visibleToUser=true] - View > View > View > View > View > TextView[text="已发放至「我的奖励」"]', //恭喜获得攒钱节专属福利，这个顺序必须低于上面的 获得财运红包
            'View > @TextView[clickable=true][visibleToUser=true] - View > View > TextView[text="已发放至「我的奖励」"]', //获得财运红包
            'View > @TextView[clickable=true][visibleToUser=true] - View > TextView[text*="次抽奖机会！"] + TextView[text="天天来天天抽，抽抽必中"]',
            'Image < @View[visibleToUser=true] + View Button[text="同意协议并分期"][clickable=true][visibleToUser=true]',
            '@TextView[text=""][clickable=true][visibleToUser=true] < View +2 TextView[text="已学习，去使用"]', //261201，弹窗，已学用，去使用，X掉
            '@TextView[text=""][clickable=true][visibleToUser=true] < View + Button[text="一键升级"]',
            '@TextView[clickable=true][visibleToUser=true] - View > TextView[text="查看可升级产品"]',
            '@TextView[clickable=true][visibleToUser=true] - View > TextView[text="体验金领取成功"] +n TextView[text="立即攒下"]',
            'Image < @View[clickable=true][visibleToUser=true] + TextView + TextView[text="预约单次还"] + TextView[text="预约月月还"]', //261107，弹窗，还款预约，
            'Image < @View[clickable=true][visibleToUser=true] + View > Button[text=" 同意协议并查看"][clickable=true][visibleToUser=true]', //261211，弹窗，分期，X掉
            '@ImageButton[clickable=true][visibleToUser=true] < View + View > View > View > TextView[text="立即转入"]', ////261227，弹窗，转入余额宝，X掉
            '@Image[text=""][clickable=true][visibleToUser=true] < View + View > View > TextView[text^="转入余额宝"] +n View > TextView[text="立即转入"]', //261109，弹窗，转入余额宝，X掉
            '@View[clickable=true][visibleToUser=true] > View > TextView[text="领好礼机会+1"] + TextView[text="去查看>"]', //261114，神券做任务
            'View > View > TextView[text="余额宝体验金"] + TextView[text="开心收下"][clickable=true][visibleToUser=true]', //261114，余额宝体验金，开心收下
            'Dialog > View > View > @Button[text="关闭"][clickable=true][visibleToUser=true] - View > TextView[text$="到桌面"]', //261114，弹窗，神券，签到，添加到桌面，X掉
            'WebView[text="网商银行"] > View > View > View > @Image[text=""][clickable=true][visibleToUser=true] + View > TextView[text=""][clickable=true][visibleToUser=true]', //261121，弹窗，福利金领取改版啦，X掉
            'View > View > @Image[text=""][clickable=true][visibleToUser=true] + Button[text="开通享收益升级"][clickable=true][visibleToUser=true]', //261121，弹窗，闲钱收益升级机会，X掉
            'View > View > @TextView[clickable=true][visibleToUser=true] + View + View > View > TextView[text="已发放至「我的奖励」"] + TextView', //261129，弹窗，攒钱节福利，X掉
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View >n TextView[text="立即完成"]', //261212，弹窗，恭喜获得，立即完成，X掉
            'View > View > @Button[desc="关闭弹窗"][clickable=true][visibleToUser=true] - View > Image[desc="学小知识领红包"]', //261228，弹窗，学知识领红包，开心收下，X掉
          ],
        },
      ],
    },
    {
      key: 22,
      name: '卡包管理 勾选 优酷飞猪话费',
      desc: '261013，新旧版本对于checkbox处理不同，添加 卡包管理 优酷飞猪话费',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View[childCount=0] < @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="优酷视频"]',
            'View[childCount=0] < @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="满200元可用"] +2 TextView[text="话费满减券"]',
            'View[childCount=0] < @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="飞猪旅行"]',
            'View > @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="优酷视频bak"]',
            'View > @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="满200元可用"] +2 TextView[text="话费满减券bak"]',
            'View > @CheckBox[checked=false][visibleToUser=true] + View > View > TextView[text="飞猪旅行bak"]',
          ],
        },
      ],
    },

    {
      key: 23,
      name: '本次没有中奖，知道了，关闭',
      desc: '261017，添加 卡包管理删除 入会领，下单 ，去看看',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'Button[clickable=true][text="知道了"] <n View <n View < View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            'Button[text="去完成"] <n View -n TextView[text*="下单"] <n View <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            'Button[clickable=true][text="入会领"] < View <n View <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            //规则 加入 15，fastQuery=true
            //'TextView[text*="确认删除" || text^="删除后无法恢复"] < ScrollView <n LinearLayout < LinearLayout + LinearLayout > @Button[text="取消"][id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true] + Button[text^="确认"][id="com.alipay.mobile.antui:id/btn_ensure"]',
            //'TextView[text*="优惠券删除无法恢复" && text*="确认删除？"] <<n LinearLayout + LinearLayout > Button[text="取消"][id="com.alipay.mobile.antui:id/btn_cancel"] + Button[text="确认"][id="com.alipay.mobile.antui:id/btn_ensure"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '农信日',
      desc: '251124',
      rules: [
        {
          anyMatches: [
            '[text="安徽农信" || text="武汉农商行"] <n * +4 TextView[text!="已抢完"]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        },
      ],
    },
    {
      key: 25,
      name: '迪士尼梦享券，500-60',
      desc: 'D，260925，区别在于可抢时childCount=4',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 500,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > View  > View[childCount=4] > TextView[text="60元"] +3  TextView[text.length=0][visibleToUser=true]',
            'View[childCount=4] > [text="60元"] + [text="乐园门票消费券"] + [text="满500可用"] + *',
          ],
        },
      ],
    },
    {
      key: 26,
      name: '迪士尼梦享券，1000-120',
      desc: '260925，区别在于可抢时childCount=4，新旧版本clickable不同',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 500,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > View  > View[childCount=4] > TextView[text="120元"] +3  TextView[text.length=0][clickable=false][visibleToUser=true]',
            'View > View  > View[childCount=4] > TextView[text="120元"] +3  TextView[text.length=0][clickable=true][visibleToUser=true]',
            'View[childCount=4] > [text="120元"] + [text="乐园门票消费券"] + [text="满1000可用"] + *',
          ],
        },
      ],
    },
    {
      key: 27,
      name: '迪士尼梦享券，2000-200',
      desc: 'D，260925，区别在于可抢时childCount=4',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 500,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > View  > View[childCount=4] > TextView[text="200元"] +3  TextView[text.length=0][visibleToUser=true]',
            'View[childCount=4] > [text="200元"] + [text="乐园门票消费券"] + [text="满2000可用"] + *',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '10点，18点旅享半价景点',
      desc: 'D，251215',
      rules: [
        {
          anyMatches: [
            '[id="ant-render-id-CPT_690b10f36cbe9081bc793593"][childCount=5] > [index=2]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
        },
      ],
    },
    {
      key: 29,
      name: '乐游券，要120或60改规则， || text="60"',
      desc: 'D，251219',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            '[text="乐园券"] +n [text="120" || text="120"] +n * > [text="领取"][clickable=true]',
            '[text="乐园券"] +n [text="120" || text="120"] +4 [text="领取"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 30,
      name: '逛一逛遂骰子次数，去完成',
      desc: '261111，添加  完成',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'TextView[text^="逛一逛"] +(2,3) View > Button[text="去完成"]', //逛一逛遂骰子次数，去完成
            //'View > View > TextView[text="还款成功"] +(10,13) View > Button[text="完成"][clickable=true][visibleToUser=true]', //261111，还款成功后
            //'View > View > TextView[text="还款成功"] +n View > Button[text="完成"][clickable=true][visibleToUser=true]',
            '@Button[text="点我领取"][clickable=true] <n View <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            '@Button[text="点我领取"][clickable=true] <n View <n View <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 31,
      name: '下滑浏览页面，继续浏览',
      desc: '261231',
      rules: [
        {
          resetMatch: 'match',
          action: 'swipe',
          swipeArg: {
            start: {
              x: 538,
              y: 2025,
            },
            end: {
              x: 538,
              y: 1000,
            },
            duration: 800, //滑动时长
          },
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          anyMatches: [
            'View > TextView[text^="下滑浏览" && text$="s 可得食材"]', //261231
            'View > TextView[text^="继续浏览" && text$="s 可得食材"]',
            'View > TextView[text*="浏览" && text$="s 可得食材"]', //261231，改通用
          ],
        },
      ],
    },
    {
      key: 32,
      name: '还款和余额宝操作后，送体验金和各种券，快点击，立即领取，去使用',
      desc: '261219',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          matches: [
            'View > View + TextView + TextView[text="招商银行信用卡优惠已送达"] + Button[text="快点击"][clickable=true][visibleToUser=true]', //261216，招商银行信用卡优惠已送达，快点击
            'View > View + TextView[text$="好运卡奖励"] + TextView + Button[text="点击领"][clickable=true][visibleToUser=true]', //261214，好运卡奖励，点击领
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="元财运红包"] + Button[text="立即领取"][clickable=true][visibleToUser=true]', //261201，余额宝转入成功后，送的财运红包，立即领取
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="元财运红包"] + Button[text="去使用"][clickable=true][visibleToUser=true]', //261201，余额宝转入成功后，送的财运红包，立即领取后，去使用
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="余额宝体验金"] + Button[text="立即领取"][clickable=true][visibleToUser=true]', //261130，余额宝转入成功后，送的体验金，立即领取
            'WebView > View > TextView[text="申请提交成功"] +n TextView + TextView[text*="余额宝体验金"] + Button[text="去使用"][clickable=true][visibleToUser=true]', //261130，余额宝转入成功后，送的体验金，立即领取后，去使用
          ],
        },
      ],
    },
    {
      key: 33,
      name: '返回',
      desc: '261216，fastquery=false',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 700,
          forcedTime: 3000,
          action: 'back',
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
          ],
          //excludeMatches: [],
          anyMatches: [
            'View > View > ListView[text="选择组"] + @View[text=""][clickable=true][visibleToUser=true] > TextView[text*="抢完啦"]', //261216，数币节抢完
            'View > View > ListView[text="选择组"] + @View[text=""][clickable=true][visibleToUser=true] > TextView[text="抢完啦，看看每日立减活动吧"]', //261216，数币节抢完
          ],
        },
      ],
    },
    {
      key: 34,
      name: '小程序弹窗，获取你的位置信息，拒绝',
      desc: '260905,fastQuery=true,clickable=true',
      rules: [
        {
          action: 'clickCenter',
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: [
            'TextView[id="com.alipay.mobile.antui:id/permission_description"][text*="位置信息"] <2 LinearLayout < FrameLayout < FrameLayout + LinearLayout > Button[id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 35,
      name: '小程序，任务完成，返回领奖',
      desc: '261130，fastQuery=false,clickable=true，添加 0.1，返回，',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          anyMatches: [
            '@View[clickable=true][visibleToUser=true] > View > TextView[text="任务完成"] + TextView[text="返回会场"]',
            'TextView[text="0.1"] - TextView[text="¥"] < View +n @TextView[text="先囤后送"][clickable=true][visibleToUser=true] + TextView[text="过期自动退"]',
            'TextView[text="暂不离开"] < View + View >  TextView[text="直接退出"][clickable=false][visibleToUser=true]',
            'View > View > @Image[text="关闭弹窗"][clickable=true][visibleToUser=true] + View TextView[text="去买入"]',
            'TextView[text="刷新"][clickable=true][visibleToUser=true]',
            '@View[clickable=true][visibleToUser=true] >n TextView[text="任务完成"] + TextView[text="返回领奖>"]',
            'View > View > Button[text="立即重试"][clickable=true][visibleToUser=true]', //261130，立即重试
          ],
          resetMatch: 'match',
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
        },
      ],
    },
    {
      key: 36,
      name: '小程序，各种弹窗，有名字的按钮',
      desc: '261231，fastquery=false,clickable=false,添加 排除误点去使用，明天不断签提醒，签到提醒，做任务领幸运星，领取奖励，排除红包卡券误点，闪购，超级吃货卡体验版，闪购签到，闪购小程序，添加到首页，添加 生活缴费',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          actionCd: 800,
          forcedTime: 3000,
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: [
            'View > View[childCount=4] > @Image[clickable=false][visibleToUser=true] + Image + TextView[text="开通自动缴费"] + TextView[text="暂不开通"]',
            'TextView[text="做任务领幸运星"] +2 View > View > View > TextView[text="领取奖励"][clickable=false][visibleToUser=true]',
            'TextView[text="刷新"][visibleToUser=true]',
            'View > TextView[text*="添加到首页"] +n @TextView[text="取消"][clickable=false][visibleToUser=true] + TextView[text="添加到首页"]',
            '[text^="完成"] <<n View + View > TextView[text="领取奖励"][clickable=false][visibleToUser=true]',
            'View > @TextView[text="领取签到奖励"][clickable=false][visibleToUser=true] + View[childCount=2] > Image + TextView[text.length>0]',
            '@TextView[text="领取签到奖励"][clickable=false][visibleToUser=true] < View +  View > Image + TextView[text.length>0]',
            '@TextView[text="签到领幸运星"][clickable=false][visibleToUser=true] < View + View > Image + TextView[text^="+"][text.length>=3]', //nova7 布局有变
            '@TextView[text="领今日份领幸运星"][clickable=false][visibleToUser=true] < View + View > Image + TextView[text^="+"][text.length>=3]', //K40，布局有变
            'View > TextView[text="领幸运星兑免单"] + @TextView[clickable=false][visibleToUser=true] +  View >n Button[text="重新获取定位"][clickable=true][visibleToUser=true]',
            'WebView > View > TextView[text="重新加载"][clickable=false][visibleToUser=true]', //261130，重新加载
            '@View[clickable=false][visibleToUser=true] > View > View > TextView[text="继续领幸运星"] << View + View > TextView[text^="+"][text.length>=3]', //261231，布局有变，领幸运星
          ],
        },
      ],
    },
    {
      key: 37,
      name: '小程序，各种弹窗，X掉1',
      desc: '261229，fastquery=false,clickable=false,添加 排除误点去使用，明天不断签提醒，签到提醒，做任务领幸运星，领取奖励，排除红包卡券误点，闪购，超级吃货卡体验版，闪购签到，闪购小程序，添加到首页，添加 生活缴费',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 1000,
          actionCd: 800,
          forcedTime: 3000,
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: [
            'View  > View > @TextView[text=""][clickable=false] +  Image + TextView[text="取消"] + TextView[text="立即添加"]', //261228，弹窗，添加到首页，X掉
            '@TextView[visibleToUser=true] <n View + TextView[text="取消"] + TextView[text="立即添加"]', //261228，弹窗，添加到首页，X掉
            //'View > View > TextView[text="1张"] + TextView[text="券码信息"] + TextView[text$="复制"]', //261221，弹窗，复制券码
            'TextView[text="立即使用"] <<n View + View[childCount=1] > View[childCount=1] > TextView[text=""][clickable=false][visibleToUser=true]', //261219，弹窗，闪购，立即使用，X掉
            'TextView[id="mgj7nt7dyk5e6"] <<n View + View[childCount=1] > View[childCount=1] > TextView[text=""][clickable=false][visibleToUser=true]', //261219，弹窗，闪购，立即使用改成 id了
            'View > View > View + @View[clickable=false][visibleToUser=true] > TextView[text="登录后可抢红包"]', //261118,弹窗，爆红包可使用，X掉
            'TextView[text="开心收下"] <<n View + View > View > Image[clickable=false][visibleToUser=true]',
            '@Image[clickable=false][visibleToUser=true] < View - View > View > TextView[text="开心收下"]',
            'View > @TextView - View >5 TextView[text="开心收下"]',
            'TextView[text="去使用"] <<n View + View[childCount=1] > View[childCount=1] > TextView[text=""][clickable=false][visibleToUser=true]', //261231，弹窗，去使用，X掉
            'TextView[text="去使用"] <<n View + View + View[childCount=1] > View[childCount=1] > TextView[text=""][clickable=false][visibleToUser=true]', //261222，弹窗，闪购，送券和红包，新布局
            'View > View > TextView[text="立即添加"] - TextView[text="取消"] - View > TextView[text=""][clickable=false][visibleToUser=true]', //261216，弹窗，立即添加 到支付宝首页，X掉
            '@TextView[clickable=false][visibleToUser=true] - Image < View + TextView[text="取消"] + TextView[text="立即添加"]',
            '@TextView[clickable=false][visibleToUser=true] <2 View + TextView[text="取消"] + TextView[text="立即添加"]', //这两条有冲突
            '@Image[clickable=false][visibleToUser=false] <n View + TextView[text="取消"] + TextView[text="立即添加"]', //这两条有冲突
            //'@TextView <n * + [text="取消"] + [text="立即添加"]',
            '@TextView - View > View > TextView[text="提醒我不断签"]',
            '@TextView[clickable=false][visibleToUser=true] - View > TextView[text^="开启消息提醒"] + View > TextView[text="立即开启"]',
            '@TextView[clickable=false][visibleToUser=true] - View > View > TextView[text="购物爆红包"] + TextView[text="今天23:59到期"]',
            '@TextView[clickable=false][visibleToUser=true] - View > View > View > View > View > TextView[text="去使用"]', //6步
            '@TextView[clickable=false][visibleToUser=true] - View > View > View > View > View > TextView[text="首购特惠"]',
            '@TextView[clickable=false][visibleToUser=true] - View > View > View >n TextView[text="去使用"] - View', //6步
            '@TextView[clickable=false][visibleToUser=true] - View >n  TextView[text="下次再来" || text="继续攒星"]',
            '@TextView[clickable=false][visibleToUser=true] < View  + TextView + View > View > View > View > TextView[text="去使用"]',
            'View[childCount=3] > View[childCount=3] > @TextView[clickable=false][visibleToUser=true] -2 View  >n TextView[text="去使用"]', //新版去使用，下方多了一个窗口
            'View > View > @TextView[id="p-2021006118622831-ors_14"][clickable=false][visibleToUser=true] - View >n TextView[text="去使用"]', //261109，弹窗，购物爆红包，X掉
            'View > View > @TextView[id="p-2021006118622831-ors_36"][clickable=false][visibleToUser=true] - View >n TextView[text="去使用"]', //261113，弹窗，购物爆红包，X掉
            'View > View > @TextView[id^="p-2021006118622831-ors"][clickable=false][visibleToUser=true] - View >n TextView[text="去使用"]', //261117，改通用，弹窗，购物爆红包，X掉
            //'View > View > @TextView[id="p-2021006118622831-ors_36"][clickable=false][visibleToUser=true] - View > View > TextView[text="去使用"]',//261113，弹窗，购物爆红包，X掉
            //'TextView[text="去使用"] < View < View + TextView[id="p-2021006118622831-ors_36"][clickable=false][visibleToUser=true]',
            'Image[id="meb24ise8obdb"] < View[id^="meb23wkfgkptj"] < View + View > View > Image[clickable=false][visibleToUser=true]',
            'TextView[text="回免单首页看看"][clickable=false][visibleToUser=true] < View + TextView[clickable=false][visibleToUser=true]',
            'View > @TextView[text=""][clickable=false][visibleToUser=true] - View > View > TextView[text="立即抽免单"][clickable=false][visibleToUser=true]', //261229，弹窗，立即抽免单，X掉
            'TextView[text="立即抽免单"][clickable=false][visibleToUser=true] < View < View + TextView[text.length=0][clickable=false][visibleToUser=true]',
            'View > View > @TextView[clickable=false][visibleToUser=true] -  View > View > TextView[text="提醒我不断签"]',
            'View > View > @TextView[clickable=false][visibleToUser=true] - View >n  TextView[text="回免单首页看看"]',
            'View > View > @TextView[clickable=false][visibleToUser=true] - View[childCount=3] >n TextView[text="立即使用"]',
            'View > View > View + TextView[text="去签到"][clickable=false][visibleToUser=true]',
            'View[childCount=2] > @TextView[clickable=false][visibleToUser=true] - View TextView[text="开心收下"]',
            'View[childCount=2] > @TextView[clickable=false][visibleToUser=true][text.length=0] -  View >n TextView[text="元升级"][visibleToUser=true]',
            'View > @Image[clickable=false][visibleToUser=true] +2 TextView[text="去处理"] + TextView[text="暂不处理"]',
            'View[childCount=2] > @TextView[clickable=false][visibleToUser=true] - View TextView[text="开心收下"]',
            'TextView[text="开心收下"] <<n View + TextView[text.length=0][clickable=false][visibleToUser=true]',
            'View > @TextView[clickable=false][visibleToUser=true] - View >5 TextView[text="去使用"]', //5层
          ],
        },
      ],
    },
    {
      key: 38,
      name: '小程序，历史搜索，闪购免单',
      desc: '261008，fastquery=false，clickable=false ，延时10秒 ',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10000,
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: [
            'View > View > TextView[text="历史搜索"] +n View >n  TextView[text="闪购免单"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 39,
      name: '小程序，开启地理位置权限1',
      desc: '260929，增加IDS，[id="com.alipay.mobile.antui:id/title_txt_2"][text="开启位置权限并允许支付宝获取你的地理位置"]',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchDelay: 1000,
          forcedTime: 3000,
          activityIds: [
            'com.alipay.mobile.beehive.cityselect.ui.CeilingHomeCitySelectActivity',
            'com.eg.android.AlipayGphone.AlipayLogin',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
            'com.alipay.mobile.beehive.cityselect.ui.SelectCityActivity_',
          ],
          anyMatches: [
            'TextView[text*="开启位置权限" || text="开启地理位置权限"] -n @FrameLayout[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"][clickable=true][visibleToUser=true] <<n ScrollView + FrameLayout > LinearLayout > Button[text="确定"][id="com.alipay.mobile.antui:id/buttomButtonView"][clickable=true][visibleToUser=true]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1" || id="com.alipay.mobile.antui:id/title_txt_2"][text*="地理位置" || text="支付宝本地服务"]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1"][text*="地理位置" || text="支付宝本地服务"]',
          ],
        },
      ],
    },
    {
      key: 40,
      name: '小程序，云游上海75',
      desc: 'D，251219,[clickable=true] [text="75元"] + [text="游览券"] + [text="满150减75元"] + TextView',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: '[text="75元"] + [text="游览券"] +2 TextView',
        },
      ],
    },
    {
      key: 41,
      name: '小程序，云游上海50',
      desc: 'D，251219,[clickable=true] [text="50元"] + [text="游览券"] + [text="满100减50元"] + TextView',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App01',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App02',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App03',
            'com.alipay.mobile.nebulax.xriver.activity.XRiverActivity$App04',
          ],
          anyMatches: '[text="50元"] + [text="游览券"] +2 TextView',
        },
      ],
    },
    {
      key: 42,
      name: '关闭，开通信用卡积分抵扣',
      desc: '260322',
      rules: [
        {
          anyMatches: [
            '@[text="关闭"] + [text="开通信用卡积分抵扣"] +n [text="同意协议并开通"]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
        },
      ],
    },
    {
      key: 43,
      name: '红包雨，我知道了，X掉',
      desc: '261225',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 700,
          forcedTime: 3000,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
          anyMatches: [
            'AlertDialog > View > View > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="提醒我"]', //261228，弹窗，提醒我，X掉
            'AlertDialog > View > View > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > Button[text="我知道了"]', //261223，弹窗，未中奖，我知道了，关闭
            'Dialog > View > View > @Button[text="关闭"][clickable=true][visibleToUser=true] - View > Button[text="我知道了"]', //261218，弹窗，未中奖，我知道了，关闭
            'AlertDialog > View  > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="立即领取"] - View > TextView[text="继续领"][clickable=true][visibleToUser=true]', ////261225，弹窗，继续领，开心收下，X掉
            'AlertDialog > View  > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > View > TextView[text="开心收下"][clickable=true][visibleToUser=true]', //261225，弹窗，签到，开心收下，X掉
            'Dialog > View  > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > TextView[text="立即领取"] - View > TextView[text="继续领"][clickable=true][visibleToUser=true]', ////261225，弹窗，继续领，开心收下，X掉，适应老版本
            'Dialog > View  > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > View > TextView[text="开心收下"][clickable=true][visibleToUser=true]', //261225，弹窗，签到，开心收下，X掉，适应老版本
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > View  > View  > Button[text="开心收下"]', //261223，弹窗，开心收下，X掉
            'AlertDialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View >n Button[text="开心收下"]', //261223，弹窗，开心收下，X掉，改通用
            'Dialog > @Button[desc="关闭"][clickable=true][visibleToUser=true] - View >n Button[text="开心收下"]', //261223，弹窗，开心收下，X掉，改通用，适应老版本
            //'AlertDialog > View  > View > Button[desc="关闭"][clickable=true][visibleToUser=true] - View > View > TextView[text="继续领"][clickable=true][visibleToUser=true]',//261225，弹窗，继续领，开心收下，X掉
            'Button[clickable=true][text="我知道了"] <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '神券抽奖，立即领取',
      desc: '261224，添加 继续领，明日再来，关闭',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
          anyMatches: [
            '@TextView[clickable=false][text="立即领取"] <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            'Dialog > View > View > Button[text="关闭"] - View > View > TextView[clickable=false][visibleToUser=true][text="继续领"]',
            'Dialog > View > View > Button[text="关闭"][clickable=true][visibleToUser=true] - View > Button[text="我知道了"]', //261224，弹窗，未中奖，我知道了，关闭
            'Dialog > View > View > Button[text="关闭"][clickable=true][visibleToUser=true]',
            'TextView[text="去下单"] <n View + Button[clickable=true][visibleToUser=true][text="关闭"]',
            'Dialog > View > View > Button[text="关闭"] - View > View > TextView[text="继续领"]',
            //'Dialog > View > View > @Button[clickable=true][visibleToUser=true] - View > View > TextView[text="继续领"]',
            'View > View > TextView[text^="已连签" && text$="天"] +n TextView[text="提醒我领积分"] + Image[clickable=false][visibleToUser=true][index=parent.childCount.minus(1)]',
            'Dialog > View > View > @Button[text="关闭"][clickable=true][visibleToUser=true] - View > View >  TextView[text="剩余0次"]', //261114，神券签到抽奖
            'Dialog > View > View > View > TextView[text="同意并加入会员"] -3 View > @View[clickable=true][visibleToUser=true] > Image[text="original"]', //261123，弹窗，入会，X掉
          ],
        },
      ],
    },
    {
      key: 45,
      name: '红包雨，摇一摇 狂点',
      desc: '261023',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
          anyMatches: [
            '@Button[desc="狂点" || desc="摇一摇"][clickable=true][visibleToUser=true] < View - View > TextView[text="剩余时间"] + View[text$="s" && text!="0s"] + TextView', //261223，zfb升级后新布局
            '@Button[text="摇一摇" || text="狂点"][clickable=true][visibleToUser=true] < View -n Button[text="关闭摇红包"] + View > TextView[text="剩余时间"] + View[text$="s" && text!="0s"] + TextView', //6步，3款
            'Button[text="关闭摇红包"] +n View > Button[text="摇一摇" || text="狂点"][clickable=true][visibleToUser=true]', //2步，2款
            'Button[text="关闭摇红包"] + View > TextView - View[text$="s" && text!="0s"] - TextView[text="剩余时间"] < View  +n View > Button[text="摇一摇" || text="狂点"][clickable=true][visibleToUser=true]', //8步，4款
            'Button[text="关闭摇红包"] + View > TextView[text="剩余时间"] + View[text$="s" && text!="0s"] + TextView <<3 View +n View > Button[text="摇一摇" || text="狂点"][clickable=true][visibleToUser=true]', //8步，5款
          ],
          //matches:'Button[text="关闭摇红包"] +n View > Button[text="摇一摇" || text="狂点"][clickable=true][visibleToUser=true]',//2步，2款
        },
      ],
    },
    {
      key: 46,
      name: '滑块验证',
      desc: '261112',
      rules: [
        {
          action: 'swipe',
          resetMatch: 'match',
          swipeArg: {
            start: {
              x: 'left+18',
              y: 'bottom-160',
            },
            end: {
              x: 'right',
              y: 'bottom-160',
            },
            duration: 1000,
          },
          anyMatches: [
            'TextView[text="为保障您的正常访问请进行验证"] + TextView[id="captcha-container"]',
          ],
          activityIds:
            'com.alipay.mobile.nebulax.xriver.activity.XRiverTransActivity$Main',
        },
      ],
    },
    {
      key: 47,
      name: '支付有礼，返回会场 or 开心收下',
      desc: '261113，添加 返回会场',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.alipay.android.phone.xriver.bundlex.CSGAPushActivity',
          anyMatches: [
            '@View[clickable=true][visibleToUser=true] > View > TextView[text="任务完成"] + TextView[text="返回会场" || text="返回领奖>"]', //'@View > View > TextView[text="任务完成"] + TextView[text="返回会场"]',
            'ViewGroup[childCount=5] > ViewGroup > *[desc="你有团购神券待使用"] <<2 ViewGroup +3 ViewGroup[clickable=false][visibleToUser=true] > View[clickable=false][visibleToUser=true]', //弹窗，你有团购神券待使用，X掉，弹窗优先，然后再是返回
            'ViewGroup > ViewGroup > *[desc="立即使用"] + @ViewGroup[clickable=false][visibleToUser=true] > View', //261105，弹窗，神券，立即使用，X掉
            'ViewGroup[childCount=5] > @ViewGroup[index=parent.childCount.minus(1)] -3 ViewGroup > *[desc="恭喜你获得团购神券"]', //261113，弹窗，恭喜你获得团购神券，X掉
            '@View + ViewGroup *[desc="开心收下"]',
          ],
        },
      ],
    },
    {
      key: 48,
      name: '弹窗，地理地置权益，，取消',
      desc: '261014，fastQuery=true,添加 地理位置权限',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.alipay.android.phone.xriver.bundlex.CSGAPushActivity',
          anyMatches: [
            'TextView[text.length=1] < @FrameLayout[desc="取消"][clickable=true][visibleToUser=true] + TextView[text="开启地理位置权限"] + TextView[text^="开启位置权限"]',
          ],
        },
      ],
    },
    {
      key: 49,
      name: '通知管理，不用',
      desc: '260304',
      rules: [
        {
          anyMatches: [
            '[id="com.alipay.mobile.rome.pushservice:id/dialog_title"][text="选择通知接收范围"] +n * > [id="com.alipay.mobile.rome.pushservice:id/dialog_cancel_btn"][text="暂时不用"]',
            '@[id="com.alipay.mobile.rome.pushservice:id/dialog_cancel_btn"][text="暂时不用"] + [id="com.alipay.mobile.rome.pushservice:id/dialog_confirm_btn"][text="立即开启"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.alipay.mobile.rome.pushservice.integration.PushOpenGuideActivity',
        },
      ],
    },
    {
      key: 50,
      name: '碰一碰，入会并支付',
      desc: '261110',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 4000,
          anyMatches: [
            '@Button[text="入会并支付"][vid="main_bt"][clickable=true][visibleToUser=true] - ImageView < RelativeLayout + RelativeLayout > Button[text="直接支付"][vid="second_bt"][clickable=true][visibleToUser=true]', //261110，弹窗，入会并支付
            '@Button[text="入会并支付"][clickable=true][visibleToUser=true] <n RelativeLayout + RelativeLayout > Button[text="直接支付"][vid="second_bt"][clickable=true][visibleToUser=true]', //261110，弹窗，
            //'[vid="main_bt"][text="入会并支付"]'，
          ],
          activityIds: [
            'com.alipay.mobile.nfc.ui.NFCLandingActivity',
            'com.alipay.mobile.quinox.SchemeLauncherActivity',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '添加到首页，取消',
      desc: '261020',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.alipay.android.phone.home.market.AddToHomeActivity',
          anyMatches: [
            'RelativeLayout > FrameLayout > TextView[text*="到首页"] + ImageView[id="com.alipay.android.phone.openplatform.app:id/add_home_private_close"]',
            'TextView[text*="添加到首页"] < RelativeLayout < FrameLayout < FrameLayout + LinearLayout > Button[id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true][text="取消"]',
            'TextView[text="编辑首页服务"] < LinearLayout < FrameLayout + LinearLayout > @Button[text="取消"][clickable=true][visibleToUser=true] + Button[text="完成"][clickable=true][visibleToUser=true]',
            'TextView[text="编辑首页服务"] <<n FrameLayout + LinearLayout > @Button[text="取消"][id="com.alipay.mobile.antui:id/btn_cancel"][clickable=true][visibleToUser=true] + Button[text="完成"][id="com.alipay.mobile.antui:id/btn_ensure"]',
          ],
        },
      ],
    },
    {
      key: 52,
      name: '弹窗，团购申请发送消息，取消 或 不再询问',
      desc: '261206,添加 暂不订阅,fastquery=true,clickable=true',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds:
            'com.alipay.android.phone.mbox.biz.legacy.sbs.v2.MBoxSubscribeHostActivity',
          anyMatches: [
            'TextView[text="申请"] - TextView[text="神券团购"] <<n TableLayout + ImageView + TextView[text="发送以下消息"] + LinearLayout + LinearLayout > @Button[text="取消"][id="com.alipay.android.phone.product_msgboxbase:id/negativeBtn"][visibleToUser=true][clickable=true] + Button[text="好的"][id="com.alipay.android.phone.product_msgboxbase:id/positiveBtn"]', //261206，弹窗，神券团购 申请 发送以下消息，取消
            'LinearLayout > TextView[text="发送以下消息"] +n LinearLayout > @Button[text="取消"][id="com.alipay.android.phone.product_msgboxbase:id/negativeBtn"][clickable=true][visibleToUser=true] + Button[text="好的"][id="com.alipay.android.phone.product_msgboxbase:id/positiveBtn"]',
            'LinearLayout > TextView[id="com.alipay.android.phone.product_msgboxbase:id/pluginTitle"][text="发送以下消息"] +n FrameLayout > TextView[id="com.alipay.android.phone.product_msgboxbase:id/rejectTxtBtn"][clickable=true][visibleToUser=true]',
            'LinearLayout > TextView +n LinearLayout > @Button[text="暂不订阅"][id="com.alipay.android.phone.product_msgboxbase:id/negativeBtn"][clickable=true][visibleToUser=true] + Button[text="好的"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 53,
      name: '弹窗，开启地理位置权限，X掉',
      desc: '260915',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.alipay.mobile.beehive.poiselect.ui.PoiSelectActivity_',
          anyMatches: [
            'TextView[text*="开启位置权限" || text="开启地理位置权限"] -n @FrameLayout[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"][clickable=true][visibleToUser=true] <<n ScrollView + FrameLayout > LinearLayout > Button[text="确定"][id="com.alipay.mobile.antui:id/buttomButtonView"][clickable=true][visibleToUser=true]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1" || id="com.alipay.mobile.antui:id/title_txt_2"][text*="地理位置" || text="支付宝本地服务"]',
            '@[id="com.alipay.mobile.antui:id/btn_close"][desc="取消"] + [id="com.alipay.mobile.antui:id/title_txt_1"][text*="地理位置" || text="支付宝本地服务"]',
          ],
        },
      ],
    },
    {
      key: 54,
      name: '弹窗，淘票票群聊，X掉',
      desc: '261004',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          activityIds: 'com.alipay.mobile.chatapp.ui.GroupChatMsgActivity_',
          matches:
            'FrameLayout > RelativeLayout > FrameLayout[id="com.alipay.mobile.chatapp:id/titleContainer"] + ImageView[id="com.alipay.mobile.chatapp:id/closeView"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 55,
      name: '扣款顺序设置',
      desc: '261225，增加IDS',
      rules: [
        {
          actionCd: 15000,
          resetMatch: 'match',
          fastQuery: true,
          activityIds: [
            'com.flybird.app.FBAppWindowActivity',
            'com.flybird.app.FBAppWindowRotateActivity',
          ],
          matches:
            '@FrameLayout[clickable=true][visibleToUser=true] > TextView[text="扣款顺序设置"]',
        },
      ],
    },
    {
      key: 56,
      name: '支付成功，碰一碰，完成',
      desc: 'D，禁用，261115',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.alipay.android.phone.businesscommon.ucdp.nfc.activity.NResPageActivity',
          anyMatches: [
            'TextView[text="支付成功"][id="com.alipay.mobile.ucdp:id/summary_title_view"] <<n ScrollView + LinearLayout > TextView[text="完成"][id="com.alipay.mobile.ucdp:id/bottom_button"][clickable=true][visibleToUser=true]', //261112，碰一碰支付，
          ],
        },
      ],
    },
    {
      key: 57,
      name: '弹窗，点击进行指纹解锁',
      desc: '261224',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.alipay.mobile.security.gesture.ui.GestureActivity_',
          excludeMatches: [
            'RelativeLayout > RelativeLayout + TextView[text="请验证指纹"]', //261224，排除 弹窗，请验证指纹
          ],
          matches:
            '@LinearLayout[id="com.alipay.mobile.gesturebiz:id/pattern_finger_print_layout"][clickable=true][visibleToUser=true] > ImageView + TextView[text="点击进行指纹解锁"][id="com.alipay.mobile.gesturebiz:id/pattern_finger_print_text"]',
        },
      ],
    },
    {
      key: 58,
      name: '弹窗，开启重要消息通知，X掉',
      desc: '261229',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.alipay.android.phone.msgboxapp.ui.activity.MBoxPortraitTabPageActivity',
          matches:
            'TextView[text.length=1] < @FrameLayout[clickable=true][visibleToUser=true] + LinearLayout > Button[text="去开启"][id="com.alipay.android.phone.messageboxapp:id/button"]',
        },
      ],
    },
  ],
});
