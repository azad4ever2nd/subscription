import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.tpshop.znwgywy.sgapp',
  name: '海鸥极速版',
  groups: [
    {
      key: 1,
      name: 'welcome，立刻出发',
      desc: '260705',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'LinearLayout > Button[clickable=true][visibleToUser=true][text="立刻出发！"]',
        },
      ],
    },
    {
      key: 2,
      name: '弹窗，请关闭 获取运动方向权限 和 快应用权限，确定',
      desc: '261209，排除新版本，添加 付费版弹窗',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'tool.seagull.v.ui.MainActivity',
          excludeMatches: [
            'TextView[text="有新版本,请通过官网 https://seagulltool.web.app/ 或 https://dn.hbapp.xyz/sg-turbo.apk 升级"]', //261124，排除 新版本
            'TextView[text="有新版本,建议通过官网更新一下"]', //261209，弹窗，有新版本，建议通过官网更新一下
            'TextView[text*="有新版本"]',
          ],
          anyMatches: [
            '[text^="请关闭 获取运动方向权限 和 快应用权限" || text*="付费订阅"] <<n * + * [id="android:id/button1"][text="确定"]',
            'ScrollView > LinearLayout > Button[text="确定"][id="android:id/button1"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '签到弹窗，确认',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'TextView[id="android:id/message"][text*="广告签到"] <<n FrameLayout + ScrollView > LinearLayout >  Button[text="取消"][id="android:id/button2"] + Button[text="确认"][id="android:id/button1"][clickable=true][visibleToUser=true]',
            '[text*="广告签到"] <<n * + * [id="android:id/button2"] + [id="android:id/button1"]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，签到后广告，X掉',
      desc: '260925',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'TextView[vid="checkin_button"][text^="已签"] + FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout[childCount=1] > View[clickable=false]',
            'TextView[text^="已签"][vid="checkin_button"] + FrameLayout >n  RelativeLayout[childCount=2] > ImageView + ImageView[clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，签到页面广告弹窗1，未签到，X掉',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'TextView[text="签到"] + FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > LinearLayout +2 ImageView - FrameLayout[childCount=1] > View',
            'ImageView[vid="vpnSwitchButton"] +n ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout[childCount=1] > View',
            'TextView[text="签到"][vid="checkin_button"] + FrameLayout >n RelativeLayout[childCount=2] > ImageView + ImageView[clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，签到页面广告弹窗2，X掉',
      desc: 'D,整合进5，260706，不管连接与否，匹配弹窗',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'ImageView[vid="vpnSwitchButton"] +n ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout[childCount=1] > View',
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，签到完成后广告弹窗，X掉',
      desc: '260806',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'TextView[vid="checkin_button"][text^="已签"] + FrameLayout[vid="banner_container"] > FrameLayout > FrameLayout > FrameLayout > LinearLayout[childCount=3] > FrameLayout[childCount=3] > @FrameLayout[clickable=false][visibleToUser=true] > ImageView',
        },
      ],
    },
    {
      key: 8,
      name: '连接弹窗1',
      desc: '260621',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'FrameLayout > TextView[id="com.zj.zk.allmodules:id/wm_pop_pic_close"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，连接前广告弹窗',
      desc: '261002',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'ImageView[vid="vpnSwitchButton"][desc="连接"] + FrameLayout + ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout[childCount=1] > View',
            'ImageView[vid="vpnSwitchButton"][desc="连接"] +n ScrollView >n  FrameLayout[childCount=1][index=parent.childCount.minus(1)] > ImageView[clickable=false][visibleToUser=true]',
            'FrameLayout >  FrameLayout > FrameLayout > TextView[id="com.zj.zk.allmodules:id/wm_pop_pic_close"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '服务器列表广告1',
      desc: '260922',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'FrameLayout[vid="server_list_banner_ad"] >n LinearLayout + ImageView + FrameLayout > View[parent.childCount=1][clickable=false][visibleToUser=true]',
            'FrameLayout[vid="server_list_banner_ad"] >n RelativeLayout > ImageView[parent.childCount=2][clickable=true][visibleToUser=true][index=parent.childCount.minus(1)]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '服务器列表广告2',
      desc: 'D,整合进10，260625',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'FrameLayout[vid="server_list_banner_ad"] > RelativeLayout > FrameLayout > RelativeLayout > RelativeLayout > ImageView[clickable=true]',
        },
      ],
    },
    {
      key: 12,
      name: '服务器列表广告3',
      desc: 'D,整合进10，260702',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'FrameLayout[vid="server_list_banner_ad"] FrameLayout > ImageView - FrameLayout[childCount=1] > View',
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，连接后广告弹窗',
      desc: '260615',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'ImageView[vid="vpnSwitchButton"][desc="停止"] +2 ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > LinearLayout > FrameLayout[childCount=3] > FrameLayout[index=2] > ImageView',
            'ImageView[vid="vpnSwitchButton"][desc="停止"] +n ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > ImageView + FrameLayout[childCount=1] > View',
            'RelativeLayout > RelativeLayout > TextView[text="X"][clickable=true]',
            'FrameLayout > LinearLayout +2 ImageView - FrameLayout > View[clickable=false][visibleToUser=true]',
            'ScrollView[vid="banner_scroll"] > FrameLayout >5 ImageView - FrameLayout > View',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，连接后广告弹窗2',
      desc: 'D,整合进13，260621',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'RelativeLayout > RelativeLayout > TextView[text="X"][clickable=true]',
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，连接后广告弹窗3',
      desc: 'D,整合进13，20260628',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'ImageView[vid="vpnSwitchButton"][desc="停止"] +2 ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > LinearLayout > FrameLayout[childCount=3] > FrameLayout[index=2] > ImageView',
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，连接后广告弹窗4',
      desc: 'D,整合进13，260703',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'ImageView[vid="vpnSwitchButton"][desc="停止"] +n ScrollView > FrameLayout > FrameLayout > FrameLayout > FrameLayout > FrameLayout > ImageView + FrameLayout[childCount=1] > View',
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，连接后广告弹窗5',
      desc: 'D,整合进13，260719，有提示 摇动或点击跳转至详情页或第三方应用',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'FrameLayout > LinearLayout +2 ImageView - FrameLayout > View[clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 18,
      name: '看广告签到获取金币，确认',
      desc: '260704',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches:
            'TextView[text="签到"] < LinearLayout < LinearLayout +2 ScrollView > LinearLayout > Button[id="android:id/button1"][clickable=true][visibleToUser=true][text="确认"]',
        },
      ],
    },
    {
      key: 19,
      name: '连接后下方广告',
      desc: '260910',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'tool.seagull.v.ui.MainActivity',
          anyMatches: [
            'FrameLayout[vid="banner_container"] LinearLayout > FrameLayout > FrameLayout[childCount=1] > View[clickable=false][visibleToUser=true]',
            'ScrollView[vid="banner_scroll"] >n RelativeLayout[childCount=2] > ImageView + ImageView[clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 20,
      name: '弹窗，连接后广告窗2',
      desc: '260616',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.sigmob.sdk.base.common.PortraitTransparentAdActivity',
          anyMatches: [
            'View > View > View > TextView[id="close_btn"]',
            '[id="close_btn"][text="跳过"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '弹窗，连接后广告窗3，跳过',
      desc: 'D，整合到20，260511',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.sigmob.sdk.base.common.PortraitTransparentAdActivity',
          anyMatches: '[id="close_btn"][text="跳过"]',
        },
      ],
    },

    {
      key: 22,
      name: '反馈，close_btn',
      desc: '261201',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.sigmob.sdk.base.common.PortraitTransparentAdActivity',
          anyMatches: [
            'View > View[id="ad_area"] > TextView[text="反馈"] + TextView[text=""][clickable=true][visibleToUser=true]', //261201，弹窗，反馈，X掉
            '[text="反馈"] + [id="close_btn"]',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '点击广告拿奖励',
      desc: '260531',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.qq.e.ads.PortraitADActivity',
          anyMatches: [
            '[text="点击广告，即可获得奖励"] <<n * + * [text="点击广告拿奖励"]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '恭喜获得奖励1',
      desc: '261206,fastQuery=true',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          activityIds: 'com.qq.e.ads.PortraitADActivity',
          anyMatches: [
            'ImageView < @FrameLayout[clickable=false][visibleToUser=true] < FrameLayout + ImageView + FrameLayout > FrameLayout > TextView[text="恭喜获得奖励"]', //261206，恭喜获得奖励
            'ImageView <<n @FrameLayout[clickable=false][visibleToUser=true] - LinearLayout TextView[text="恭喜获得奖励"]', //261109，获得奖励，X掉
            '@ImageView[clickable=false][visibleToUser=true] <<3 FrameLayout +3 FrameLayout > FrameLayout > TextView[text="恭喜获得奖励"]',
          ],
        },
      ],
    },

    {
      key: 25,
      name: '恭喜获得奖励2',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.qq.e.ads.PortraitADActivity',
          anyMatches: [
            'ImageView < @FrameLayout[clickable=false][visibleToUser=true] <2 FrameLayout < FrameLayout +2 FrameLayout > FrameLayout > TextView[text="恭喜获得奖励"]',
            '[text="恭喜获得奖励"] < FrameLayout < FrameLayout < FrameLayout + FrameLayout > FrameLayout > FrameLayout ImageView',
            'ImageView - FrameLayout > LinearLayout > TextView[text="恭喜获得奖励"] + @FrameLayout[clickable=false][visibleToUser=true] > FrameLayout[clickable=false] > ImageView[clickable=false]',
            '[text="恭喜获得奖励！"] < * + *[clickable=true]',
          ],
        },
      ],
    },
    {
      key: 26,
      name: '签到点击广告后，X掉',
      desc: '260507',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.qq.e.ads.PortraitADActivity',
          anyMatches: '[text="恭喜获得奖励"] < * +n *[childCount=1] > *',
        },
      ],
    },
    {
      key: 27,
      name: '弹窗，打开App体验15秒，即可获得奖励，点击打开或下载第三方应用',
      desc: '',
      rules: [
        {
          fastQuery: true,
          actionCd: 15000, //延长冷却时间，避免长期打开
          resetMatch: 'match',
          activityIds: 'com.qq.e.ads.PortraitADActivity',
          matches: [
            'TextView[text="点击打开或下载第三方应用"] < @FrameLayout[clickable=false][visibleToUser=true] <<n FrameLayout + ImageView + FrameLayout > FrameLayout > TextView[text="打开App体验15秒，即可获得奖励"]',
            //'FrameLayout > FrameLayout > FrameLayout > TextView[text="点击打开或下载第三方应用"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '弹窗，连接后新版浮动广告，关闭',
      desc: '260908',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.windmill.sdk.widget.InterstitialView_4012001',
          matches:
            'RelativeLayout[vid="tobid_interstitial_ad_detail"] LinearLayout[clickable=true][visibleToUser=true] > TextView[text="关闭"]',
        },
      ],
    },
    {
      key: 29,
      name: '弹窗，连接后新版浮动广告2，关闭',
      desc: '260513',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.windmill.sdk.widget.InterstitialView_4012003',
          anyMatches: [
            '@*[clickable=true] > [vid="tobid_interstitial_skip_text"][text="关闭"]',
            '@[vid="tobid_interstitial_skip_ll"][clickable=true] > [text="关闭"]',
            '@*[clickable=true] > [text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 30,
      name: '奖励已下发，跳过',
      desc: '260510',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.sigmob.sdk.base.common.PortraitAdActivity',
          anyMatches: ['[text="奖励已下发"] + [text="跳过"]'],
        },
      ],
    },
    {
      key: 31,
      name: '弹窗，连接后广告弹窗6',
      desc: '260930',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.zj.adlib.base.activity.PortraitTransparentAdActivity',
          matches:
            'RelativeLayout > View[vid="zjad_interstitial_feedback_view"] + @LinearLayout[vid="zjad_interstitial_close_ll"][clickable=true][visibleToUser=true] > TextView[text="关闭"]',
        },
      ],
    },
  ],
});
