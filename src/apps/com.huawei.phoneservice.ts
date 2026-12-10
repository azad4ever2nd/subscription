import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.huawei.phoneservice',
  name: '我的华为',
  groups: [
    {
      key: 1,
      name: '弹窗，隐私变更，同意',
      desc: '261210，增加IDS',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 500,
          fastQuery: true,
          forcedTime: 3000,
          activityIds: [
            'com.huawei.myhw.ui.HwHomeActivity',
            'com.huawei.myhuawei.ui.HwSplashActivity',
          ],
          anyMatches: [
            'TextView[id="android:id/alertTitle"][text="用户协议变更通知"] < LinearLayout < LinearLayout +n LinearLayout > LinearLayout > Button[text="同意"][id="android:id/button1"][clickable=true][visibleToUser=true]', //261210，弹窗，用户协议变更通知，同意
            'TextView[id="android:id/alertTitle"][text="隐私声明变更通知"] < LinearLayout < LinearLayout +n LinearLayout > LinearLayout > Button[text="同意"][id="android:id/button1"][clickable=true][visibleToUser=true]',
            //'TextView[id="android:id/alertTitle"] < LinearLayout < LinearLayout +n LinearLayout > LinearLayout > Button[text="同意"][id="android:id/button1"][clickable=true][visibleToUser=true]',//261210，弹窗，改通用，同意
          ],
        },
      ],
    },
    {
      key: 2,
      name: '弹窗',
      desc: '251227',
      rules: [
        {
          matches: [
            '[vid="auto_dialog_image_view"] + [vid="auto_dialog_close_view"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.huawei.myhw.ui.HwHomeActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '更新，以后再说',
      desc: '260319',
      rules: [
        {
          matches: [
            '[vid="information"] <<n * + * [id="android:id/button2"][text="以后再说"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: ['com.huawei.myhw.ui.HwHomeActivity'],
        },
      ],
    },
    {
      key: 4,
      name: '开启活动通知，否',
      desc: '260523',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.huawei.myhw.ui.HwHomeActivity',
          matches:
            '[vid="recommend_pushwindow_title"][text="开启活动通知"] +n * > [vid="recommend_pushwindow_left_button"][text="否"]',
        },
      ],
    },
    {
      key: 5,
      name: '知道了',
      desc: '260701，领奖后弹窗',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.huawei.myhw.ui.HwHomeActivity',
          excludeMatches:
            'TextView[text="活动报名"] < View +n @CheckBox[text.length=1][clickable=true][visibleToUser=true][checked=false] + View > TextView[text="我已阅读并同意"] + TextView[text="《隐私协议》"]',
          anyMatches: [
            'ViewGroup > TextView[vid="tv_title"][text="恭喜您获得经验值"] +2 LinearLayout > Button[vid="bt_negative"][clickable=true][visibleToUser=true][text="知道了"]',
            '[text="恭喜您获得经验值"] +2 * > [vid="bt_negative"][text="知道了"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '我的任务，去完成',
      desc: '260701，增加IDS ',
      rules: [
        {
          resetMatch: 'match',
          actionDelay: 2000,
          activityIds: [
            'com.huawei.myhw.ui.HwHomeActivity',
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          ],
          excludeMatches:
            'TextView[text="活动报名"] < View +n @CheckBox[text.length=1][clickable=true][visibleToUser=true][checked=false] + View > TextView[text="我已阅读并同意"] + TextView[text="《隐私协议》"]', //排除报名窗口
          anyMatches: [
            '[text^="浏览服务频道" || text^="新品发布会" || text^="浏览新品商" ||  text^="精选好物" || text="参与精彩活动" || text$="玩机攻略" || text^="浏览爱车" || text^="逛同城" || text$="看热门" || text^="到店体验华为"] < * + [text="去完成"]',
            'ViewGroup > TextView[text*="会员日福利" || text^="发帖赢" || text^="到店瓜分" || text^="浏览服务频道" || text^="新品发布会" || text^="浏览新品商" || text^="精选好物" || text="参与精彩活动" || text$="玩机攻略" || text^="浏览爱车" || text^="逛同城" || text$="看热门" || text^="到店体验华为"] +2 TextView[text="去完成"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '领奖励',
      desc: '260810，领奖励顺序变动，添加更多',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: false,
          actionCd: 300,
          activityIds: [
            'com.huawei.myhw.ui.HwHomeActivity',
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          ],
          excludeMatches:
            'TextView[text="活动报名"] < View +n @CheckBox[text.length=1][clickable=true][visibleToUser=true][checked=false] + View > TextView[text="我已阅读并同意"] + TextView[text="《隐私协议》"]', //排除报名窗口
          anyMatches: [
            'View > TextView[text="领奖励"][clickable=true]',
            'ViewGroup > TextView[clickable=true][vid="tv_tasks_type"][text="领奖励"]',
            '[vid="tv_tasks_title"][text="我的任务"] + [vid="tv_tasks_more"][text="更多"]',
            'ViewGroup > TextView[vid="tv_tasks_type"][text="领奖励"]',
            'ListView > View > TextView[clickable=true][text="领奖励"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '任务领奖后弹窗，我知道了',
      desc: '260905，我知道了，按钮id动态，原@* > [id="cxui-button-175" || id="cxui-button-235"] > [text="我知道了"]',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          excludeMatches:
            'TextView[text="活动报名"] < View +n @CheckBox[text.length=1][clickable=true][visibleToUser=true][checked=false] + View > TextView[text="我已阅读并同意"] + TextView[text="《隐私协议》"]',
          anyMatches: [
            'View > View > TextView[text="报名成功"] + View > View > TextView[text="我知道了"][clickable=true]',
            '[text="恭喜您获得经验值奖励"] +n * [text="我知道了"]',
            '[text^="恭喜您获取经验值"] +2 @* >3 [text="我知道了"]',
            '[text^="签到成功"] + [text="我知道了"]',
          ],
          activityIds: [
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '开启精确位置信息 权限，取消',
      desc: '260402',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          matches:
            '[vid="textView"][text*="精确位置"] < * + * [id="android:id/button2"][text="取消"]',
        },
      ],
    },
    {
      key: 10,
      name: '精确位置信息，取消',
      desc: '260701',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
            'com.huawei.arkui.impl.ui.ArkShopActivity',
          ],
          matches:
            'TextView[vid="textView"][text*="精确位置信息"] < LinearLayout + LinearLayout > LinearLayout > Button[id="android:id/button2"][text="取消"]',
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，抽奖很遗憾，X掉',
      desc: '261115，添加 中奖',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          anyMatches: [
            'View[id="popup_absolute"] > @TextView[text.length=1][clickable=true][visibleToUser=true] + View > View > TextView[text*="积分"] + View > TextView[text="查看活动规则"]', //261115，签到抽奖，中奖积分，X掉
            'View[id="popup_absolute"] > @TextView[text.length=1][clickable=true][visibleToUser=true] + View TextView[text="与奖品擦肩而过"] + View > TextView[text="查看活动规则"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，活动报名，勾选',
      desc: '261103',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.huawei.module.commonwebview.ui.CommonWebviewActivity',
          matches:
            'TextView[text="活动报名"] < View +n @CheckBox[text.length=1][clickable=true][visibleToUser=true][checked=false] + View > TextView[text="我已阅读并同意"] + TextView[text="《隐私协议》"]',
        },
      ],
    },
    {
      key: 13,
      name: '清除消息中心未读，确定',
      desc: '260205',
      rules: [
        {
          matches: [
            '[id="android:id/message"][text^="确定清除"] <<n * + * [id="android:id/button1"][text="确定"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.huawei.module.mynotice.impl.revision.MessageActivity',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '购物页面，返回',
      desc: '261102，新布局',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          activityIds: 'com.huawei.arkui.impl.ui.ArkUICarActivity',
          anyMatches: [
            '@Button[desc="返回"][clickable=true][visibleToUser=true] < View + ViewGroup ViewGroup > TextView[text="推荐"] + TextView[text="资讯"] + TextView[text="购车"]',
            '@Button[desc="返回"][clickable=true][visibleToUser=true] < View + ViewGroup > View[desc="我的爱车"] > Button[text=""]',
          ],
        },
      ],
    },
  ],
});
